// 常用的取数办法：只记目标受到的那一份、走完整的施放流程、按层数和强化等级重复。

import type { Char } from '@logic/actors/Char';
import type { Item } from '@logic/items/Item';
import type { Wand } from '@logic/items/wands/Wand';
import { Mob } from '@logic/actors/mobs/Mob';
import { idOfClass } from '@logic/class-ids';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { answerQuestion } from '@logic/questions';
import { place, type Scene, settle } from './scene';

/** 挨打的靶子：打不死，记下每一次受到的伤害。不会躲闪，没有护甲、抗性和免疫。 */
export class Target extends Mob {
  /** 每次 damage 传进来的数和来源的类名。 */
  readonly hits: { readonly amount: number; readonly source: string }[] = [];

  constructor() {
    super();
    this.name = 'target';
    this.spriteId = 'RatSprite';
    this.HP = this.HT = 1_000_000;
    this.EXP = 0;
  }

  override damage(amount: number, source: object): void {
    this.hits.push({ amount, source: source.constructor.name });
    super.damage(amount, source);
  }

  /** 受到的伤害之和。 */
  taken(): number {
    return this.hits.reduce((sum, hit) => sum + hit.amount, 0);
  }
}

/** 相对英雄偏移 (dx, dy) 的格子，dx 往右，dy 往下。 */
export function cellAt(scene: Scene, dx: number, dy = 0): number {
  return scene.center + dx + dy * LevelGrid.WIDTH;
}

/** 在英雄右边 distance 格处放一个靶子。 */
export function putTarget(scene: Scene, distance = 2): Target {
  return place(new Target(), cellAt(scene, distance));
}

/** 角色身上现在的状态：类编号和还剩几回合。停用的状态（剩余时间没有意义）回合数是 null。 */
export function buffsOn(ch: Char): { readonly id: string; readonly turns: number | null }[] {
  return [...ch.buffs()].map((buff) => {
    const turns = buff.cooldown();
    return {
      id: idOfClass(buff.constructor),
      turns: turns > 1e9 ? null : Math.round(turns * 1000) / 1000,
    };
  });
}

/** 强化到 level 级：对同一个对象反复 upgrade()。 */
export function upgradeTo<T extends Item>(item: T, level: number): T {
  for (let i = 0; i < level; i += 1) {
    item.upgrade();
  }
  return item;
}

/**
 * 走完整的施放流程：鉴定、放进背包（开始充能）、选施放、回答目标格子、交还飞弹的等待。
 * 有些法杖的效果在 fx 里或者要先算弹道，只调 onZap 取不到。
 */
export function castWand(scene: Scene, wand: Wand, cell: number): void {
  wand.identify();
  const { backpack } = scene.hero.belongings;
  if (!backpack.items.includes(wand)) {
    wand.collect(backpack);
  }
  scene.questions.length = 0;
  wand.execute(scene.hero, 'ZAP');
  const question = scene.questions.at(-1);
  if (question === undefined) {
    throw new Error('castWand：没有请玩家选格子。');
  }
  scene.events.length = 0;
  answerQuestion(question.id, { cell });
  settle(scene);
}

/** 强化等级 0 到 10。 */
export const UPGRADE_LEVELS: readonly number[] = Array.from({ length: 11 }, (_, i) => i);

/** 第 1 到 26 层。 */
export const DEPTHS: readonly number[] = Array.from({ length: 26 }, (_, i) => i + 1);

/** 按层数或强化等级重复取数。at 是层数或等级。 */
export function over<T>(
  values: readonly number[],
  take: (at: number) => T,
): { readonly at: number; readonly value: T }[] {
  return values.map((at) => ({ at, value: take(at) }));
}

/** over 的结果里数值是不是变过。 */
export function varies<T>(series: readonly { readonly value: T }[]): boolean {
  return new Set(series.map(({ value }) => JSON.stringify(value))).size > 1;
}
