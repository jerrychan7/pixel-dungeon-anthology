// 读原版图片的大小，算图块的位置。

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Terrain } from '@logic/levels/Terrain';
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

/** 第一个区域的地形图里的第几格。 */
export function tileSprite(index: number): SpriteRef {
  return itemSprite(index, 'tiles0.png');
}

/** 穿布甲的英雄在地牢里站着的第一帧。sheet 是那个职业的图。 */
export function standingHero(sheet = 'warrior.png'): SpriteRef {
  return { sheet, x: 0, y: 15, width: 12, height: 15 };
}

/** 炼金釜。地形图里那一格盛水的地方是透明的，下面垫着水面。 */
export function alchemyPot(): SpriteRef {
  return {
    ...tileSprite(Terrain.ALCHEMY),
    under: { sheet: 'water0.png', x: 0, y: 0, width: ITEM_SIZE, height: ITEM_SIZE },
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

// 头像的大小和次序照开局界面（src/ui/pages/StartScene.tsx 的 AVATAR_WIDTH、AVATAR_HEIGHT，那里没有
// 导出）：avatars.png 里横排，次序是 HeroClass.values。
const AVATAR_WIDTH = 24;
const AVATAR_HEIGHT = 28;

/** 职业的头像，和开局界面上的一样。 */
export function heroSprite(heroClass: HeroClass): SpriteRef {
  return {
    sheet: 'avatars.png',
    x: HeroClass.values.indexOf(heroClass) * AVATAR_WIDTH,
    y: 0,
    width: AVATAR_WIDTH,
    height: AVATAR_HEIGHT,
  };
}
