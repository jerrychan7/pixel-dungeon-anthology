// 对应 [BannerSprites.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BannerSprites.java#BannerSprites,Type,PIXEL_DUNGEON,BOSS_SLAIN,GAME_OVER,SELECT_YOUR_HERO,PIXEL_DUNGEON_SIGNS,get)。
// 原版返回切好的图，这里只给坐标。

import { Assets } from './Assets';
import type { SheetRect } from './sheets';

// 参数照原版 uvRect：左、上、右、下。
function rect(left: number, top: number, right: number, bottom: number): SheetRect {
  return { sheet: Assets.BANNERS, x: left, y: top, width: right - left, height: bottom - top };
}

export const BannerSprites = {
  PIXEL_DUNGEON: rect(0, 0, 128, 70),
  BOSS_SLAIN: rect(0, 70, 128, 105),
  GAME_OVER: rect(0, 105, 128, 140),
  SELECT_YOUR_HERO: rect(0, 140, 128, 161),
  PIXEL_DUNGEON_SIGNS: rect(0, 161, 128, 218),
} as const;

export type BannerName = keyof typeof BannerSprites;
