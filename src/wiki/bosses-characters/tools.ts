// 首领和角色两部分取数都用到的小工具。

import type { Char } from '@logic/actors/Char';
import { idOfClass } from '@logic/class-ids';
import { Dungeon } from '@logic/Dungeon';
import type { Item } from '@logic/items/Item';
import type { RandomSource } from '@logic/outside';
import { seededRandom, withRandom } from '../core/random';

/** 规则代码里私有的字段。没有这个字段时抛错，改名不会悄悄取到空值。 */
export function field(target: object, name: string): unknown {
  if (!Reflect.has(target, name)) {
    throw new TypeError(`${target.constructor.name} 没有字段 ${name}。`);
  }
  const value: unknown = Reflect.get(target, name);
  return value;
}

export function numberField(target: object, name: string): number {
  const value = field(target, name);
  if (typeof value !== 'number') {
    throw new TypeError(`${target.constructor.name}.${name} 不是数。`);
  }
  return value;
}

export function itemId(item: Item): string {
  return idOfClass(item.constructor);
}

export function has(ch: Char, buff: string): boolean {
  return [...ch.buffs()].some((one) => idOfClass(one.constructor) === buff);
}

export const round = (value: number): number => Math.round(value * 10_000) / 10_000;

class FirstDraw extends Error {
  constructor(
    readonly method: string,
    readonly args: readonly unknown[],
  ) {
    super('第一次取随机数');
  }
}

/**
 * 任务角色的 spawn 第一步是按层数掷一次 Int(n)，掷到 0 才出现。这里只执行到第一次取随机数，
 * 返回这一层出现的概率 1 / n。后面造奖励的代码分支太多，走不完。
 */
function chanceOfFirstDraw(prepare: () => () => void): number {
  const run = prepare();
  const stop: RandomSource = new Proxy(seededRandom(1), {
    get:
      (_target, method) =>
      (...args: unknown[]) => {
        throw new FirstDraw(String(method), args);
      },
  });
  try {
    withRandom(stop, run);
  } catch (error) {
    if (error instanceof FirstDraw) {
      const [n] = error.args;
      if (error.method === 'Int' && error.args.length === 1 && typeof n === 'number') {
        return 1 / n;
      }
    }
    throw error;
  }
  throw new Error('spawn 没有取随机数。');
}

/** 按层数依次试，得到一局里任务角色第一次出现在各层的概率。 */
export function floorChances(
  depths: readonly number[],
  prepare: (depth: number) => () => void,
): { readonly depth: number; readonly chance: number }[] {
  let notYet = 1;
  return depths.map((depth) => {
    const here = chanceOfFirstDraw(() => {
      const run = prepare(depth);
      Dungeon.depth = depth;
      return run;
    });
    const chance = notYet * here;
    notYet -= chance;
    return { depth, chance: round(chance) };
  });
}
