// 标签页用键盘切换时下一个是哪一个。新写的，照网页上标签页通行的按键。

/** 不是这几个键时返回 null。 */
export function nextTab(current: number, count: number, key: string): number | null {
  if (count === 0) {
    return null;
  }
  switch (key) {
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
