// 标签页用键盘切换时下一个是哪一个。新写的，照网页上标签页通行的按键。

import type { Direction } from '@shared/languages';

/** 从右往左时标签从右排起，左右两个方向键对调。不是这几个键时返回 null。 */
export function nextTab(
  current: number,
  count: number,
  key: string,
  direction: Direction = 'ltr',
): number | null {
  if (count === 0) {
    return null;
  }
  const mirrored: Readonly<Record<string, string>> = {
    ArrowLeft: 'ArrowRight',
    ArrowRight: 'ArrowLeft',
  };
  switch (direction === 'rtl' ? (mirrored[key] ?? key) : key) {
    case 'ArrowRight':
      return (current + 1) % count;
    case 'ArrowLeft':
      return (current - 1 + count) % count;
    case 'Home':
      return 0;
    case 'End':
      return count - 1;
    default:
      return null;
  }
}
