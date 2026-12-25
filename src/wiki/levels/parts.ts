// 楼层页和房间页都用的几个函数。

import type { JSX } from '@solidjs/web';
import { joined, marksOf } from '../components/List';
import { ltr, percentText } from '../components/numbers';
import { floorSpans } from '../core/floor-spans';
import { usePage } from '../core/page-context';

/** 统计抽样得到的概率只写整数，误差有几个百分点。 */
function aboutText(p: number): string {
  if (p > 0 && p < 0.005) {
    return `<${percentText('1')}`;
  }
  if (p < 1 && p >= 0.995) {
    return `>${percentText('99')}`;
  }
  return percentText(String(Math.round(p * 100)));
}

export const about = (p: number): JSX.Element => ltr(aboutText(p));

/**
 * 一串楼层，连续的写成一个范围。每个范围各自从左往右排：整串套在一层里时，窄屏上这一串折不了行。
 */
export function floorList(depths: readonly number[]): JSX.Element {
  return joined(floorSpans(depths).map(ltr), marksOf(usePage().language).comma);
}
