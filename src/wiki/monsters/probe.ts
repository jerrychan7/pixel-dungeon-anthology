// 取数的场面：造一只怪放到英雄右边。

import { Actor } from '@logic/actors/Actor';
import type { Mob } from '@logic/actors/mobs/Mob';
import { classOfId } from '@logic/class-ids';
import { Dungeon } from '@logic/Dungeon';
import { cellAt } from '../core/measure';
import { openScene, place, type Scene, type SceneOptions } from '../core/scene';

export interface Placed {
  readonly scene: Scene;
  readonly mob: Mob;
}

export function newMob(id: string): Mob {
  const cl = classOfId(id);
  const made: unknown = cl === null ? null : Reflect.construct(cl, []);
  if (!(made instanceof Actor) || !made.isChar() || !made.isMob()) {
    throw new TypeError(`${id} 不是怪物。`);
  }
  return made;
}

/** 开一个场面，把怪放在英雄右边 distance 格处。setUp 做数值随层数定的怪还要做的事。 */
export function placed(id: string, options: SceneOptions = {}, distance = 1): Placed {
  const scene = openScene(options);
  const mob = newMob(id);
  setUp(mob);
  return { scene, mob: place(mob, cellAt(scene, distance)) };
}

// 幽灵和宝箱怪造出来以后要按层数调 adjustStats（Wraith.spawnAt、Mimic.spawnAt）。
export function setUp(mob: Mob): void {
  const adjust: unknown = Reflect.get(mob, 'adjustStats');
  if (typeof adjust === 'function') {
    Reflect.apply(adjust, mob, [Dungeon.depth]);
    mob.HP = mob.HT;
  }
  // 没发现英雄时闪避值是 0。
  mob.enemySeen = true;
}

export function numberOf(object: object, field: string): number {
  const value: unknown = Reflect.get(object, field);
  if (typeof value !== 'number') {
    throw new TypeError(`${object.constructor.name} 没有数值字段 ${field}。`);
  }
  return value;
}

export const round = (value: number): number => Math.round(value * 100_000) / 100_000;
