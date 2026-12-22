// 把图片里的一块小图换成 CSS。长度都是 --px 的倍数，--px 见 scale.ts。

import { SHEET_SIZES, type SheetRect } from '@content/sheets';

const px = (n: number): string => (n === 0 ? '0px' : `calc(var(--px) * ${n})`);

export function spriteStyle(rect: SheetRect, url: string): Record<string, string> {
  const size = SHEET_SIZES[rect.sheet];
  if (size === undefined) {
    throw new Error(`spriteStyle：不知道 ${rect.sheet} 有多大。`);
  }
  return {
    width: px(rect.width),
    height: px(rect.height),
    'background-image': `url("${url}")`,
    'background-position': `${px(-rect.x)} ${px(-rect.y)}`,
    'background-size': `${px(size[0])} ${px(size[1])}`,
  };
}
