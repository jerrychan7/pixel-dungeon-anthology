// 从右往左时各部件应当和从左往右时左右对称。这里量位置，两边的比法也在这里。新写的。

import { describeElement } from './checks';

// 叠在不翻的图片上的部件，和画在固定位置上的装饰：不对称是应当的。
const KEPT = [
  '.pd-signs',
  '.pd-torch',
  '.pd-torches',
  '.pd-light',
  '.pd-star',
  '.pd-surface',
  '.pd-amulet-star',
  '.pd-blood',
  '.pd-level-stars',
  '.pd-compass',
  '.pd-archs',
];

// 看不见的，和只在某一个方向才有的元素（隔离名字的 bdi、居中文字拆出的词）。
const SKIPPED = [...KEPT, '.pd-visually-hidden', '.pd-log-probe', 'bdi', '.pd-word', 'svg'];

// 这条样式在对称检查时加到页面上，让页面底部的提示不折行。提示用系统字体。测试语言两个方向的
// 字符相同，但有些系统字体下从右往左排出来比从左往右宽 1 个多像素（首尾的标点和字母分开排），
// 提示的宽度刚好卡在一行边上时只有一边折成两行，标题页让出的高度随之差一行。别的界面文字用游戏
// 自带的字体，不随操作系统变。
export const UNWRAPPED_NOTICES = '.save-warning { white-space: nowrap; }';

export interface Box {
  readonly name: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  /** snap-text.ts 在这个元素和它外面各层右边补的宽度加在一起。 */
  readonly overhang: number;
}

function padding(element: Element | null): number {
  if (!(element instanceof HTMLElement)) {
    return 0;
  }
  return (Number.parseFloat(element.style.paddingRight) || 0) + padding(element.parentElement);
}

/**
 * 页面上每个占一块地方的元素的位置。行内的元素（包括行内块）不量：它们在一行里的次序按文字的
 * 方向排，不是整个左右翻过来。
 */
export function boxes(root: Element = document.body): Box[] {
  return [...root.querySelectorAll('*')]
    .filter((element) => element.closest(SKIPPED.join(',')) === null)
    .filter((element) => {
      const { display, visibility } = getComputedStyle(element);
      return !display.startsWith('inline') && visibility !== 'hidden';
    })
    .map((element) => {
      const { x, y, width, height } = element.getBoundingClientRect();
      const name = describeElement(element).replace(/「.*/su, '');
      const overhang = padding(element);
      return { name, x, y, width, height, overhang };
    })
    .filter(({ width, height }) => width > 0 && height > 0);
}

// 量位置时允许差的页面像素。snap-text.ts 在文字元素右边补过宽度，两个方向都补在右边，它自己
// 和里面的元素在横向上再放宽那么多；上下位置和高度不放宽。
const SLACK = 1;

const show = ({ x, y, width, height }: Box): string =>
  [x, y, width, height].map((v) => +v.toFixed(1)).join(',');

function matches(want: Box, got: Box): boolean {
  const near = (a: number, b: number, extra = got.overhang): boolean =>
    Math.abs(a - b) <= SLACK + extra;
  return (
    near(want.y, got.y, 0) &&
    near(want.height, got.height, 0) &&
    near(want.x, got.x) &&
    near(want.width, got.width)
  );
}

/** 宽 screen 的屏幕上，rtl 里的每一项应当是 ltr 里同一项左右翻过来。返回对不上的。 */
export function unmirrored(ltr: readonly Box[], rtl: readonly Box[], screen: number): string[] {
  if (ltr.length !== rtl.length) {
    return [`两个方向的元素个数不同：${ltr.length} 和 ${rtl.length}`];
  }
  return ltr.flatMap((left, index) => {
    const right = rtl[index];
    if (right === undefined || right.name !== left.name) {
      return [`第 ${index} 个元素对不上：${left.name} 和 ${right?.name}`];
    }
    const want = { ...left, x: screen - left.x - left.width };
    return matches(want, right) ? [] : [`${left.name} 应当在 ${show(want)}，实际在 ${show(right)}`];
  });
}
