// 页面里的图从哪张大图上切、切哪一块。

import type { AtlasRect } from '@shared/atlas';
import type { SpriteRef } from './types';

/**
 * 页面里的图都从这张大图上切：它就是游戏下载的那一张，拼着全部原版图片，坐标表见
 * [atlas.ts](/src/shared/atlas.ts)。path 是大图从站点根算的路径，其余几项和坐标表里的一样。
 */
export interface SpriteAtlas {
  readonly path: string;
  readonly width: number;
  readonly height: number;
  /** 键是原图的文件名。 */
  readonly images: Readonly<Record<string, AtlasRect>>;
}

/** 图块在大图里左上角的横、纵坐标。大图里没有这张原图、或者图块超出原图时抛错。 */
export function spriteCorner(atlas: SpriteAtlas, ref: SpriteRef): [x: number, y: number] {
  const rect = atlas.images[ref.sheet];
  if (rect === undefined) {
    throw new Error(`大图里没有 ${ref.sheet}。`);
  }
  const [left, top, width, height] = rect;
  // 超出原图的部分在大图里是别的图。
  if (ref.x < 0 || ref.y < 0 || ref.x + ref.width > width || ref.y + ref.height > height) {
    throw new Error(`图块 ${JSON.stringify(ref)} 超出了原图的 ${width}×${height}。`);
  }
  return [left + ref.x, top + ref.y];
}

/** 图块能放大几倍。两倍是默认值，页面里不写；别的写成类名 x1、x3、x4。 */
export const SPRITE_SCALES = [1, 2, 3, 4] as const;
export type SpriteScale = (typeof SPRITE_SCALES)[number];
