// 标题页上的 look 和 act，以及 new、continue 的执行。页面用假的，规则用真的。

import { beforeEach, expect, test } from 'vitest';
import { Dungeon } from '@logic/Dungeon';
import { GameInput } from '@logic/GameInput';
import { createAgent, formatAct, formatLook } from './index';
import { startFakeGame, type FakeGame } from './testing/fake-game';
import type { Agent, Port, Screen } from './types';

let game: FakeGame;
let agent: Agent;
let port: Port;
let screen: Screen;
let games: number;
let opened: string[];
let refusal: string | null;
/** 换局以后还要走几帧才进到地牢 */
let loading: number;
let onStep: () => void;

beforeEach(() => {
  game = startFakeGame({ seed: 1 });
  screen = 'title';
  games = 0;
  opened = [];
  refusal = null;
  loading = 0;
  onStep = () => {};
  let frames = 0;
  const begin = (what: string, run: () => Promise<string | null>): Promise<string | null> => {
    if (refusal !== null) {
      return Promise.resolve(refusal);
    }
    opened.push(what);
    screen = 'loading';
    frames = loading;
    return run();
  };
  port = {
    ...game.port,
    start: (heroClass, replace) =>
      begin(`new ${heroClass} ${replace}`, () => game.port.start(heroClass, replace)),
    resume: (heroClass) => begin(`continue ${heroClass}`, () => game.port.resume(heroClass)),
    screen: () => screen,
    game: () => games,
    step: async () => {
      onStep();
      if (screen === 'loading') {
        if (frames > 0) {
          frames -= 1;
          return;
        }
        screen = 'dungeon';
        games += 1;
      }
      await game.port.step();
    },
  };
  agent = createAgent(port, { rev: 1 });
  game.connect(agent);
});

function menuRev(): number {
  const seen = agent.look({ view: 'map' });
  if (seen.view !== 'menu') {
    throw new Error(`看到的是 ${seen.view}`);
  }
  return seen.rev;
}

test('标题页上 look 返回页面和各职业的存档', () => {
  GameInput.save();
  const text = formatLook(agent.look());
  expect(text).toContain('at title page');
  expect(text).toContain('warrior depth 1 level 1');
  expect(text).toContain('mage no save');
  expect(text).toContain('huntress locked');
});

test('标题页上 act 只收 new 和 continue', async () => {
  const result = await agent.act({ rev: menuRev(), do: ['wait'] });
  expect(result.rejected).toBe('invalid');
  expect(result.status).toBeNull();
  expect(formatAct(result)).toContain('use new or continue');
  expect(opened).toEqual([]);
});

test('开局以后返回新一局的状态和地图，后面的命令接着做', async () => {
  loading = 5;
  const result = await agent.act({ rev: menuRev(), do: ['new mage', 'wait 2'] });
  expect(result.rejected).toBeUndefined();
  expect(result.stop).toBeNull();
  expect(result.status?.depth).toBe(1);
  expect(result.turns).toBe(2);
  expect(result.commands?.map((one) => one.outcome)).toEqual(['done', 'done']);
  expect(result.map).toBeDefined();
  expect(Dungeon.hero.heroClass).toBe('MAGE');
  expect(opened).toEqual(['new MAGE false']);
});

test('换局以后记忆、问题和物品编号清空', async () => {
  screen = 'dungeon';
  const before = agent.look({ view: 'bag' });
  agent.ask({ id: 99, kind: 'cell', prompt: 'x' });
  games += 1;
  const after = agent.look({ view: 'status' });
  if (after.view !== 'status' || before.view !== 'bag') {
    throw new Error('看不到');
  }
  expect(after.question).toBeNull();
  await agent.act({ rev: after.status.rev, do: ['new rogue'] });
  const bag = agent.look({ view: 'bag' });
  if (bag.view !== 'bag') {
    throw new Error('看不到背包');
  }
  expect(Math.min(...bag.items.map((item) => item.id))).toBe(1);
});

test('被拒绝时带上原因，什么都不换', async () => {
  refusal = 'mage has a saved game (depth 3, level 4)';
  const result = await agent.act({ rev: menuRev(), do: ['new mage'] });
  expect(result.rejected).toBe('invalid');
  expect(result.message).toBe(refusal);
  expect(opened).toEqual([]);
});

test('new 不在第一条时整批不执行', async () => {
  screen = 'dungeon';
  const seen = agent.look();
  if (seen.view !== 'status') {
    throw new Error('看不到');
  }
  const result = await agent.act({ rev: seen.status.rev, do: ['wait', 'new mage'] });
  expect(result.rejected).toBe('invalid');
  expect(result.message).toContain('first command');
});

test('有问题没回答时不离开地牢', async () => {
  screen = 'dungeon';
  agent.ask({ id: 99, kind: 'cell', prompt: 'x' });
  const seen = agent.look();
  if (seen.view !== 'status') {
    throw new Error('看不到');
  }
  const result = await agent.act({ rev: seen.status.rev, do: ['new mage'] });
  expect(result.rejected).toBe('invalid');
  expect(opened).toEqual([]);
});

test.each(['paused', 'human', 'hidden'] as const)('进地牢途中 %s 就停下', async (why) => {
  loading = 10;
  let steps = 0;
  onStep = () => {
    steps += 1;
    if (steps === 3) {
      if (why === 'hidden') {
        game.outside.hidden = true;
      } else {
        game.outside.interrupted = why;
      }
    }
  };
  const result = await agent.act({ rev: menuRev(), do: ['new mage', 'wait'] });
  expect(result.stop).toEqual({ reason: why, command: 0 });
  expect(result.status).toBeNull();
  expect(result.menu?.page).toBe('loading');
  expect((await agent.act({ rev: result.menu?.rev, do: ['wait'] })).rejected).toBe('busy');
});

test('排行榜一类的页上回 needs player', async () => {
  screen = 'other';
  const result = await agent.act({ rev: 1, do: ['new mage'] });
  expect(result.message).toBe('needs player');
});

test('载入时打不开回原因', async () => {
  loading = 10;
  onStep = () => {
    screen = 'other';
  };
  const result = await agent.act({ rev: menuRev(), do: ['continue warrior'] });
  expect(result.rejected).toBe('invalid');
  expect(result.message).toContain('could not be opened');
});
