// run 工具接到沙箱上的那一层，在真的浏览器里测。全新编写，期望值来自 types.ts 里 RunResult 的说明。

import { createAgent } from '@agent/index';
import { startFakeGame } from '@agent/testing/fake-game';
import type { ActResult, Status } from '@agent/types';
import { GameQueries } from '@logic/GameQueries';
import { expect, test } from 'vitest';

import { agentRunApi, type RunApi, runScript } from './run';

const status: Status = {
  rev: 3,
  depth: 2,
  pos: [1, 1],
  hp: 20,
  maxHp: 20,
  str: 10,
  level: 1,
  xp: 0,
  maxXp: 10,
  gold: 0,
  keys: { iron: 0, golden: 0, skeleton: 0 },
  buffs: [],
};

const snapshot = {
  enemies: [],
  items: [],
  places: [],
  gas: [],
  exits: [],
  moreExits: 0,
  question: null,
};

function acting(steps: number): ActResult {
  return {
    ...snapshot,
    status,
    stop: null,
    steps,
    turns: steps,
    hpChange: 0,
    log: [],
    changed: { items: false, places: false },
  };
}

function fake(): { api: RunApi; acted: (readonly string[])[] } {
  const acted: (readonly string[])[] = [];
  const api: RunApi = {
    look: () => ({ view: 'status', status, ...snapshot }),
    act: (commands) => {
      acted.push(commands);
      return Promise.resolve(acting(commands.length));
    },
    wiki: () =>
      Promise.resolve({
        status: 'text',
        address: 'potions',
        hits: [],
        part: 1,
        text: 'potion',
        more: null,
      }),
  };
  return { api, acted };
}

const signal = () => new AbortController().signal;

test('返回值、console、命令条数和结束时的状态', async () => {
  const { api, acted } = fake();
  const code =
    "const r = await act(['explore', 'rest']); console.log((await wiki()).text);\n" +
    'return { steps: r.steps, depth: (await look()).status.depth };';
  expect(await runScript(api, { code }, signal())).toEqual({
    value: { steps: 2, depth: 2 },
    console: ['potion'],
    error: null,
    commands: 2,
    status,
  });
  expect(acted).toEqual([['explore', 'rest']]);
});

test('出错时给信息和行号', async () => {
  const { api, acted } = fake();
  const result = await runScript(api, { code: 'const a = 1;\nawait act("go");' }, signal());
  expect(result.error).toEqual({
    message: 'Error: act: commands must be an array of 1..8 strings',
    line: 2,
  });
  expect(acted).toEqual([]);
});

test('code 不是字符串时不执行', async () => {
  const { api } = fake();
  for (const args of [undefined, null, {}, { code: 1 }]) {
    const result = await runScript(api, args, signal());
    expect(result.error?.message).toBe('code must be a string');
    expect(result.status).toEqual(status);
  }
});

test('拿不到状态时是 null', async () => {
  const api: RunApi = {
    ...fake().api,
    look: () => {
      throw new Error('no hero');
    },
  };
  expect(await runScript(api, { code: 'return 1' }, signal())).toMatchObject({
    value: 1,
    status: null,
  });
});

test('commands 是 act 实际开始执行的条数', async () => {
  const api: RunApi = {
    ...fake().api,
    act: () => Promise.resolve({ ...acting(1), stop: { reason: 'new' as const, command: 1 } }),
  };
  expect(await runScript(api, { code: "await act(['a', 'b', 'c', 'd'])" }, signal())).toMatchObject(
    { commands: 2 },
  );
  const refusing: RunApi = {
    ...api,
    act: () => Promise.resolve({ ...acting(0), rejected: 'stale' as const }),
  };
  expect(await runScript(refusing, { code: "await act(['a'])" }, signal())).toMatchObject({
    commands: 0,
  });
});

test('接真实的 Agent：rev 自动接续，中止后英雄不再行动', async () => {
  const game = startFakeGame({ seed: 1 });
  const controller = new AbortController();
  let frames = 0;
  // 假的一局同步推进，这里每帧让出一次，中止才有机会发生。
  const agent = createAgent(
    {
      ...game.port,
      step: async () => {
        await game.port.step();
        frames += 1;
        if (frames === 40) {
          controller.abort();
        }
        await new Promise((resolve) => setTimeout(resolve, 0));
      },
    },
    { rev: 7 },
  );
  game.connect(agent);
  const api = agentRunApi(agent, () =>
    Promise.resolve({ status: 'text', address: null, hits: [], part: 1, text: '', more: null }),
  );
  const code = "await act(['wait 1 until none']); await act(['wait 100 until none']);";
  const result = await runScript(api, { code }, controller.signal);
  expect(result.error?.message).toBe('aborted');
  expect(result.commands).toBe(2);
  const turns = GameQueries.known().turns;
  const stoppedAt = frames;
  expect(turns).toBeGreaterThan(1);
  expect(turns).toBeLessThan(100);
  await new Promise((resolve) => setTimeout(resolve, 300));
  expect(frames).toBe(stoppedAt);
  expect(GameQueries.known().turns).toBe(turns);
  agent.dispose();
});
