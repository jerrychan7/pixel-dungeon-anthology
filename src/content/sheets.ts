// 界面从哪几张图里切小图，每张图多大，一块小图在图里的哪个位置。坐标以图片像素计。
// 新写的，不对应单个 Java 文件。

import { Assets } from './Assets';

export interface SheetRect {
  readonly sheet: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

// 图片的宽和高。CSS 放大背景图时要写整张图放大以后的尺寸。
export const SHEET_SIZES: Readonly<Record<string, readonly [width: number, height: number]>> = {
  [Assets.ICONS]: [128, 64],
  [Assets.CHROME]: [128, 64],
  [Assets.BANNERS]: [128, 256],
  [Assets.BADGES]: [128, 128],
  [Assets.ITEMS]: [128, 256],
  [Assets.BUFFS_SMALL]: [128, 16],
  [Assets.AVATARS]: [128, 32],
};

// 一张图按固定大小排成格子，从左到右、从上到下编号。
export function gridRect(sheet: string, size: number, index: number): SheetRect {
  const columns = Math.floor((SHEET_SIZES[sheet]?.[0] ?? 0) / size);
  if (columns === 0 || index < 0) {
    throw new Error(`gridRect：${sheet} 里没有第 ${index} 格。`);
  }
  return {
    sheet,
    x: (index % columns) * size,
    y: Math.floor(index / columns) * size,
    width: size,
    height: size,
  };
}
