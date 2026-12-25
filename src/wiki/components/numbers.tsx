// 数值的写法。从右往左的页面里数值也从左往右排，所以都套一层 <bdi dir="ltr">。
// 除了 Turns 都是函数，不是组件：常常直接填进词条的占位符，写成 { n: range(1, 3) }。

import type { JSX } from '@solidjs/web';
import { language } from '@shared/i18n';
import { common } from '../core/draft';
import { draftText } from '../core/draft-format';
import { plainText } from '../core/markup';
import { usePage } from '../core/page-context';
import type { Range } from '../core/types';

/** 从右往左的页面里也从左往右排：数值、+1、12/20。 */
export function ltr(value: string | number): JSX.Element {
  return <bdi dir="ltr">{value}</bdi>;
}

// 最多保留 digits 位小数，去掉多余的零。
function trim(value: number, digits: number): string {
  return String(Number(value.toFixed(digits)));
}

/** 一个数或者一个范围。两端相同时只写一个数。 */
export function range(min: number, max: number): JSX.Element {
  return ltr(min === max ? trim(min, 2) : `${trim(min, 2)}–${trim(max, 2)}`);
}

/** 取数结果里的一个范围，两端相同时只写一个数。 */
export function span({ min, max }: Range): JSX.Element {
  return range(min, max);
}

/**
 * 强化等级这类带正负号的数：+3、0、-1。minus 是负号的写法：升级页和鉴定页用比连字符长的 −（U+2212）。
 */
export function signed(value: number, minus: '-' | '\u2212' = '-'): JSX.Element {
  return ltr(value > 0 ? `+${value}` : String(value).replace('-', minus));
}

/** 只写整数百分比，给抽样得到的、有几个百分点误差的概率用。 */
export function wholePercent(p: number): JSX.Element {
  return percent(Math.round(p * 100) / 100);
}

/** 两个概率写成一段，写出来一样时只写一个。write 是一个概率怎样写，默认是 percent。 */
export function percentRange(
  min: number,
  max: number,
  write: (p: number) => JSX.Element = percent,
): JSX.Element {
  const [low, high] = [write(min), write(max)];
  if (plainText(low) === plainText(high)) {
    return low;
  }
  const both = [low, '–', high];
  // 从右往左的页面里两端各是一段从左往右的文字，整个范围不套一层时高的一端会排到前面。
  const code = language();
  return code === 'he' || code === 'ar' ? (
    <bdi dir="ltr" class="wraps">
      {both}
    </bdi>
  ) : (
    both
  );
}

/** 倍数，最多两位小数：×1.5。 */
export function times(value: number): JSX.Element {
  return ltr(`×${trim(value, 2)}`);
}

const isRange = (value: unknown): value is Range =>
  typeof value === 'object' && value !== null && 'min' in value && 'max' in value;

/** “3 回合”。n 是一个数时不套从左往右的标记，要套时给 ltr(3)；是范围时自动套。恰好一回合时英文用单数。 */
export function Turns(props: { n: JSX.Element | Range }) {
  const { n } = props;
  return usePage().common('turns', { n: isRange(n) ? span(n) : n });
}

/** 数后面或前面加百分号，位置按这一页的语言。 */
export function percentText(n: string): string {
  // 不从页面上取语言：percent 在页面外面也能调用。查漏用的 test 语言照英文写。
  const code = language();
  return draftText(common['marks.percent'], code === 'test' ? 'en' : code).replace('{n}', n);
}

/** 0 到 1 之间的概率写成百分数。不是零但舍入成零的写 <0.1%。 */
export function percent(p: number): JSX.Element {
  if (p > 0 && p < 0.0005) {
    return ltr(`<${percentText('0.1')}`);
  }
  return ltr(percentText(trim(p * 100, 1)));
}
