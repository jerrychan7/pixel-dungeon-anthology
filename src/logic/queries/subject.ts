// 一个窗口讲的是什么，界面据此决定 wiki 链接指到哪里。原版没有内置 wiki。新写的。
//
// 给出的值只许说出玩家已经从窗口里看得出来的事。玩家还认不出种类的药剂、卷轴、法杖和戒指只给这一类的名字，
// 不给类的编号；诅咒、等级、附魔不影响给什么；箱子、坟墓、遗骨（宝箱怪看起来是箱子）和还没发现的陷阱、
// 暗门什么也不给。判断认不认得用的是 name() 用的同一个 isKnown()。

import type { Mob } from '@logic/actors/mobs/Mob';
import type { Item } from '@logic/items/Item';
import type { Plant } from '@logic/plants/Plant';
import { idOfClass } from '@logic/class-ids';
import { Potion } from '@logic/items/potions/Potion';
import { Ring } from '@logic/items/rings/Ring';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { Wand } from '@logic/items/wands/Wand';
import { Terrain } from '@logic/levels/Terrain';

export function itemSubject(item: Item): string {
  if (item instanceof Potion && !item.isKnown()) {
    return 'potions';
  }
  if (item instanceof Scroll && !item.isKnown()) {
    return 'scrolls';
  }
  if (item instanceof Wand && !item.isKnown()) {
    return 'wands';
  }
  if (item instanceof Ring && !item.isKnown()) {
    return 'rings';
  }
  return idOfClass(item.constructor);
}

// 宝箱怪打开以前是箱子形状的物品堆，走不到这里。绵羊只来自羊群法杖，施放时已经认出了那根法杖。
export const mobSubject = (mob: Mob): string => idOfClass(mob.constructor);

export const plantSubject = (plant: Plant): string => idOfClass(plant.constructor);

// 有 wiki 条目的地形。没发现的陷阱（SECRET_…）和暗门的编号不在里面。
const TERRAIN_NAMES: ReadonlyMap<number, string> = new Map(
  (
    [
      'TOXIC_TRAP',
      'FIRE_TRAP',
      'PARALYTIC_TRAP',
      'POISON_TRAP',
      'ALARM_TRAP',
      'LIGHTNING_TRAP',
      'GRIPPING_TRAP',
      'SUMMONING_TRAP',
      'CHASM',
      'HIGH_GRASS',
      'WELL',
      'ALCHEMY',
    ] as const
  ).map((name) => [Terrain[name], name]),
);

export function terrainSubject(tile: number): string | null {
  const name = TERRAIN_NAMES.get(tile);
  return name === undefined ? null : `terrain.${name}`;
}
