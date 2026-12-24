// 某一层能捡到某种东西的概率。各页都用这一个函数，读法见
// [关卡统计怎样读](/docs/operations/writing-wiki.md#关卡统计怎样读)。

import type { FoundOnFloor } from './types';

/**
 * 不靠商店能在这一层捡到它的概率，0 到 1。有 rule 时就是 rule；没有时用抽样比例扣掉商店出售的
 * 那部分，抽样有误差，取到整数百分比。同一局里地上有、商店也卖时会一起扣掉，所以可能偏小。
 */
export function pickupChance({ chance, shopChance, rule }: FoundOnFloor): number {
  return rule ?? Math.max(0, Math.round((chance - shopChance) * 100)) / 100;
}
