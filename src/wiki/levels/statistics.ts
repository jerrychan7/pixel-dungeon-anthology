// 关卡统计的结果。整局生成很多次太慢，由 scripts/wiki/levels.ts 算好写进 statistics.txt，
// 生成页面时只读；还没有这个文件时页面上没有「在哪里能捡到」。
//
// 名词：一局指从第 1 层连着往下生成到第 26 层；比例都是 0 到 1。

import type { RoomType } from '@logic/levels/RoomType';
import { readStored } from '../core/stored';
import type { EntryId, FoundOnFloor, Range } from '../core/types';

/** 某种东西在某一层出现的局数比例。 */
export interface OnFloor {
  readonly depth: number;
  readonly chance: number;
}

/** 一种特殊房间。share 一类的比例是按这种房间的全部实例算的。 */
export interface RoomStatistics {
  readonly room: RoomType;
  /** 一个房间里的物品堆数、怪物和角色数。 */
  readonly piles: Range;
  readonly creatures: Range;
  /** 这一层出现这种房间的局数比例，没出现过的层不列。 */
  readonly floors: readonly OnFloor[];
  /** 一局里至少出现一次的比例。 */
  readonly perRun: number;
  /** 房间里某种物品至少有一个的比例。 */
  readonly items: readonly { readonly item: EntryId; readonly share: number }[];
  /** 房间里至少有一件某一页上的东西的比例，page 是那一页的名字。 */
  readonly kinds: readonly { readonly kind: string; readonly share: number }[];
  /** 房间里的物品堆是哪种容器（HeapType）。 */
  readonly heaps: readonly { readonly heap: string; readonly share: number }[];
  /** 生成时放在房间里的怪物和角色。 */
  readonly mobs: readonly { readonly mob: EntryId; readonly share: number }[];
  /** 这种房间的门是哪种地形（Terrain 里的名字）。 */
  readonly doors: readonly { readonly door: string; readonly share: number }[];
  /** 这种房间所在的那一层另外能捡到某件开门或过关用品的比例。 */
  readonly openers: readonly { readonly item: EntryId; readonly share: number }[];
}

export interface TrapStatistics {
  readonly trap: string;
  readonly depth: number;
  /** 这一层至少有一个的比例。 */
  readonly chance: number;
  /** 一局里这一层平均有几个。 */
  readonly average: number;
}

export interface ShopStatistics {
  readonly depth: number;
  readonly item: EntryId;
  readonly chance: number;
  readonly price: Range;
  /** 一堆的数量。 */
  readonly quantity: Range;
}

/** 一个区域（几层连在一起）里一局一共生成几个。 */
export interface RegionTotal {
  readonly item: EntryId;
  /** 区域的最后一层：5、10、15、20、25。 */
  readonly region: number;
  readonly min: number;
  readonly max: number;
  readonly average: number;
}

/** 任务角色那里一局定下的东西。chance 是整局数里的比例。 */
export interface QuestStatistics {
  /**
   * ghostWeapon、ghostArmor 是幽灵准备的奖励，带 Level 的是它的强化等级，带 Enchanted、Inscribed
   * 的是有没有附魔、刻印；wandmakerType 是老杖匠要的东西。
   */
  readonly quest: string;
  readonly value: string;
  readonly chance: number;
}

export interface Statistics {
  readonly runs: number;
  readonly floors: readonly FoundOnFloor[];
  readonly rooms: readonly RoomStatistics[];
  readonly traps: readonly TrapStatistics[];
  readonly shops: readonly ShopStatistics[];
  readonly totals: readonly RegionTotal[];
  /** 层的特点（LevelFeeling）。 */
  readonly feelings: readonly (OnFloor & { readonly feeling: string })[];
  /** 生成时放下的角色。 */
  readonly npcs: readonly (OnFloor & { readonly mob: EntryId })[];
  readonly quests: readonly QuestStatistics[];
}

export const NO_STATISTICS: Statistics = {
  runs: 0,
  floors: [],
  rooms: [],
  traps: [],
  shops: [],
  totals: [],
  feelings: [],
  npcs: [],
  quests: [],
};

function isStatistics(value: unknown): value is Statistics {
  return (
    typeof value === 'object' &&
    value !== null &&
    Object.keys(NO_STATISTICS).every((key) => key in value)
  );
}

export function storedStatistics(): Statistics {
  return readStored(new URL('./statistics.txt', import.meta.url), NO_STATISTICS, isStatistics);
}
