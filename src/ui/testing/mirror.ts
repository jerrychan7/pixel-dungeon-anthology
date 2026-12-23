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

export interface Box {
  readonly name: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  /** 自己的文字（含里面的 bdi）有隔离符。这个引擎给隔离符算了宽度（浏览器里不占地方），这样的元素不比。 */
  readonly padded: boolean;
}

function hasIsolates(element: Element): boolean {
  return [...element.childNodes].some(
    (node) =>
      (node.nodeType === Node.TEXT_NODE || node.nodeName === 'BDI') &&
      /[\u2066-\u2069]/u.test(node.textContent ?? ''),
  );
}

/**
 * 页面上每个占一块地方的元素的位置。行内的元素（包括行内块）不量：它们在一行里的次序按文字的
 * 方向排，这个引擎不做这件事。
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
      return { name, x, y, width, height, padded: hasIsolates(element) };
    })
    .filter(({ width, height }) => width > 0 && height > 0);
}

// snap-text.ts 在文字元素右边补上最后一个字伸出去的一截（原版位图字体放大几倍就是几个屏幕像素，
// 最多约 4 个页面像素），两个方向都补在右边，所以位置可以差这么多。
const SLACK = 4;

const show = ({ x, y, width, height }: Box): string =>
  [x, y, width, height].map((v) => +v.toFixed(1)).join(',');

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
    const off = (['x', 'y', 'width', 'height'] as const).some(
      (key) => Math.abs(want[key] - right[key]) > SLACK,
    );
    return off && !right.padded ? [`${left.name} 应当在 ${show(want)}，实际在 ${show(right)}`] : [];
  });
}
