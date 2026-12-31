// 用固定策略在多个种子上自动玩第一层：见敌就打、血少休息、发现楼梯就下、否则探索。
// 查两件事：不会卡死；到第 2 层的局，调用次数和返回的字符数不超过方案第 1 节的上限。

import { expect, test } from 'vitest';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import { createAgent, formatAct, formatLook } from './index';
import { startFakeGame } from './testing/fake-game';
import type { ActResult, LookResult } from './types';

const SEEDS = Array.from({ length: 24 }, (_, index) => index + 1);
const CLASSES: readonly HeroClass[] = ['WARRIOR', 'MAGE', 'ROGUE', 'HUNTRESS'];
const MAX_CALLS = 45;
const MAX_CHARS = 6000;
/** 到了这么多次还没下楼、也没停下来，算卡死 */
const HARD_LIMIT = 120;

interface Outcome {
  readonly seed: number;
  /** down：到了第 2 层。no stairs：探完了没见到下楼口（search walls 还没做） */
  readonly end: 'down' | 'dead' | 'no stairs' | 'stuck';
  readonly calls: number;
  readonly chars: number;
  readonly trail: readonly string[];
}

type Last = ActResult | (LookResult & { view: 'status' });

/** 打不到、走不过去、探完了之类的原因，下一步换别的做 */
function fight(last: Last, reason: string | undefined): string | null {
  const [enemy] = last.enemies;
  return enemy === undefined || reason === 'no path' || reason === 'no effect'
    ? null
    : `attack ${enemy.id} until none`;
}

function walk(last: Last, reason: string | undefined): string | null {
  const { status, places } = last;
  if (status !== null && status.hp < status.maxHp * 0.6 && reason !== 'no effect') {
    return 'rest';
  }
  const down = places.find((place) => place.kind === 'stairsDown');
  if (down !== undefined && reason !== 'no path') {
    return `go ${down.pos.join(' ')}`;
  }
  return reason === 'explored' ? null : 'explore';
}

/** 按上一次返回决定下一条命令；null 表示没有别的可做了 */
function decide(last: Last): string | null {
  const { question } = last;
  if (question !== null) {
    return question.kind === 'dialog' && !question.closable ? 'choose 1' : 'choose 0';
  }
  const reason = 'stop' in last ? last.stop?.reason : undefined;
  // 岔路时照说明里写的第一个方向走
  const way = 'message' in last ? /@(\d+),(\d+)/.exec(last.message ?? '') : null;
  if (reason === 'fork' && way !== null) {
    return `explore ${way[1]} ${way[2]}`;
  }
  return fight(last, reason) ?? walk(last, reason);
}

/** 这一局到头了没有 */
function endOf({ status, stop }: ActResult): Outcome['end'] | null {
  if (status === null) {
    return 'stuck';
  }
  if (status.depth === 2) {
    return 'down';
  }
  return status.hp <= 0 || stop?.reason === 'dead' ? 'dead' : null;
}

/** 位置、生命、回合、停下原因都不再变化的次数 */
function stall(): (result: ActResult, command: string) => number {
  let same = 0;
  let previous = '';
  return ({ status, turns, stop }, command) => {
    const now = JSON.stringify([status?.pos, status?.hp, turns, stop?.reason, command]);
    same = now === previous ? same + 1 : 0;
    previous = now;
    return same;
  };
}

async function play(seed: number): Promise<Outcome> {
  const game = startFakeGame({ seed, heroClass: CLASSES[seed % CLASSES.length] });
  const agent = createAgent(game.port, { rev: 1 });
  game.connect(agent);
  const first = agent.look();
  if (first.view !== 'status') {
    throw new Error(JSON.stringify(first));
  }
  let calls = 1;
  let chars = formatLook(first).length;
  let last: Last = first;
  let end: Outcome['end'] | null = null;
  const trail: string[] = [];
  const stalled = stall();
  while (end === null && calls < HARD_LIMIT) {
    const command = decide(last);
    if (command === null) {
      end = 'no stairs';
      break;
    }
    const result: ActResult = await agent.act({ rev: last.status?.rev, do: [command] });
    calls += 1;
    chars += formatAct(result).length;
    const { status, stop, rejected, message = '' } = result;
    trail.push(
      `${command} -> ${stop?.reason ?? rejected ?? 'done'} ${status?.pos.join(',')} ${message}`,
    );
    expect(message, trail.join('\n')).not.toContain('internal error');
    end = endOf(result) ?? (stalled(result, command) >= 5 ? 'stuck' : null);
    last = result;
  }
  agent.dispose();
  return { seed, end: end ?? 'stuck', calls, chars, trail };
}

test('固定策略玩第一层：不卡死，次数和字符数在上限以内', async () => {
  const outcomes: Outcome[] = [];
  for (const seed of SEEDS) {
    outcomes.push(await play(seed));
  }
  const table = outcomes
    .map(({ seed, end, calls, chars }) => `${seed} ${end} ${calls} 次 ${chars} 字符`)
    .join('\n');
  process.stderr.write(`${table}\n`);

  const stuck = outcomes.filter((one) => one.end === 'stuck');
  expect(
    stuck.map((one) => `seed ${one.seed}\n${one.trail.slice(-15).join('\n')}`),
    table,
  ).toEqual([]);
  const down = outcomes.filter((one) => one.end === 'down');
  expect(down.length, table).toBeGreaterThanOrEqual(12);
  const average = (pick: (one: Outcome) => number): number =>
    down.reduce((sum, one) => sum + pick(one), 0) / down.length;
  expect(
    average((one) => one.calls),
    table,
  ).toBeLessThanOrEqual(MAX_CALLS);
  expect(
    average((one) => one.chars),
    table,
  ).toBeLessThanOrEqual(MAX_CHARS);
}, 180_000);
