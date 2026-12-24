// 气体和火由什么造成。状态页的来源只写“火”“麻痹气体”时，读者不知道怎样会碰上，这里按草稿句子
// 列出造成它的药剂、种子、法杖、怪物和陷阱，context.ts 的 textFrom 把链接接在句子后面。
// 依据是规则代码里对 Blob.seed 的调用，makers.test.ts 核对每一处都在这里或写明不列的原因。

import { SewerLevel } from '@logic/levels/SewerLevel';
import { Terrain } from '@logic/levels/Terrain';
import type { EntryId } from './types';

/** 一个条目，或者楼层页上一种陷阱的那一节。 */
export type Maker = EntryId | { readonly anchor: string; name(): string };

const trap = (anchor: string, terrain: number): Maker => ({
  anchor,
  name: () => new SewerLevel().tileName(terrain),
});

export const MAKERS: Readonly<Record<string, readonly Maker[]>> = {
  'levels:from.fire': [
    'items.potions.PotionOfLiquidFlame',
    'items.wands.WandOfFirebolt',
    'items.weapon.missiles.IncendiaryDart',
    'plants.Firebloom.Seed',
    'actors.mobs.Yog.BurningFist',
    trap('trap-fire', Terrain.FIRE_TRAP),
  ],
  'levels:from.paralyticGas': [
    'items.potions.PotionOfParalyticGas',
    'actors.mobs.FetidRat',
    trap('trap-paralytic', Terrain.PARALYTIC_TRAP),
  ],
  'levels:from.confusionGas': ['plants.Dreamweed.Seed'],
};
