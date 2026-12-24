// 取数用的几个小函数，collect.ts、plants.ts 和 quests.ts 都用。
import { Buff } from '@logic/actors/buffs/Buff';
import { Poison } from '@logic/actors/buffs/Poison';
import { idOfClass } from '@logic/class-ids';
import type { Item } from '@logic/items/Item';
import { type BuffOn, buffsOn } from '../core/measure';
import { openScene, type Scene } from '../core/scene';

export const BIG = 1_000_000;

export function classId(value: object): string {
  return idOfClass(value.constructor);
}

/** 放进背包里的一件（或几件）。 */
export function carried<T extends Item>(scene: Scene, item: T, quantity = 1): T {
  item.setQuantity(quantity);
  item.collect(scene.hero.belongings.backpack);
  return item;
}

/** 生命上限和当前生命按给的值设好的英雄。 */
export function healthy(scene: Scene, max: number, now = max): void {
  scene.hero.HT = max;
  scene.hero.HP = now;
}

export function one(ch: Parameters<typeof buffsOn>[0], id: string): BuffOn {
  const found = buffsOn(ch).find((buff) => buff.id === id);
  if (found === undefined) {
    throw new Error(`身上没有 ${id}。`);
  }
  return found;
}

/** 挂上 turns 回合的中毒，一直走到解除，一共受到多少伤害。 */
export function poisonTotal(turns: number): number {
  const scene = openScene();
  healthy(scene, BIG);
  const poison = Buff.affect(scene.hero, Poison);
  poison.set(turns);
  while (scene.hero.buff(Poison) !== null) {
    poison.act();
  }
  return BIG - scene.hero.HP;
}

export function need<T>(value: T | undefined): T {
  if (value === undefined) {
    throw new Error('状态来源要用的数值没有取到。');
  }
  return value;
}
