// 读原版图片的大小，算图块的位置。

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseFrames, SPRITE_SPECS } from '@render/sprites/mob-specs';
import type { SpriteRef } from './types';

/** 原版图片所在的目录。 */
export const ASSETS = fileURLToPath(
  new URL('../../../assets/original/pixel-dungeon/', import.meta.url),
);

/** PNG 文件头里的宽和高。 */
export function sheetSize(sheet: string): { width: number; height: number } {
  const bytes = readFileSync(ASSETS + sheet);
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

const ITEM_SIZE = 16;

/** 物品图，image 是 Item.image() 的值。 */
export function itemSprite(image: number, sheet = 'items.png'): SpriteRef {
  const columns = sheetSize(sheet).width / ITEM_SIZE;
  return {
    sheet,
    x: (image % columns) * ITEM_SIZE,
    y: Math.floor(image / columns) * ITEM_SIZE,
    width: ITEM_SIZE,
    height: ITEM_SIZE,
  };
}

/** 徽章图，image 是 Badge.image() 的值。 */
export function badgeSprite(image: number): SpriteRef {
  return itemSprite(image, 'badges.png');
}

/** 怪物和角色待机动画的第一帧，spriteId 是对象的 spriteId。 */
export function mobSprite(spriteId: string): SpriteRef {
  const found = Object.entries(SPRITE_SPECS).find(([name]) => name === spriteId)?.[1];
  if (found === undefined) {
    throw new Error(`mob-specs.ts 里没有 ${spriteId}。`);
  }
  const sheet = sheetSize(found.sheet);
  const height = found.height ?? sheet.height;
  const columns = Math.floor(sheet.width / found.width);
  const frame = parseFrames(found.idle[2])[0] ?? 0;
  return {
    sheet: found.sheet,
    x: (frame % columns) * found.width,
    y: Math.floor(frame / columns) * height,
    width: found.width,
    height,
  };
}
