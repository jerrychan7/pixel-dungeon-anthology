// 楼层页和房间页都用的几个函数。

import type { JSX } from '@solidjs/web';
import { ltr } from '../components/numbers';

/** 统计抽样得到的概率只写整数，误差有几个百分点。 */
function aboutText(p: number): string {
  if (p > 0 && p < 0.005) {
    return '<1%';
  }
  if (p < 1 && p >= 0.995) {
    return '>99%';
  }
  return `${Math.round(p * 100)}%`;
}

export const about = (p: number): JSX.Element => ltr(aboutText(p));
