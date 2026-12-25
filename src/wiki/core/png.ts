// 读原版图片的大小，算图块的位置，给每种图块起名。名字是页面里的类名（见 components/Sprite.tsx），
// 尽量用代码里现成的：物品是 ItemSpriteSheet 的常量，怪物和角色是 spriteId，徽章是代码名，状态是
// BuffIcon，界面图标是 Icons 的键，地形是区域加 Terrain 的常量，头像是职业名。

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Assets } from '@content/Assets';
import { Badge } from '@content/Badge';
import { BuffIcon } from '@content/BuffIcon';
import { type IconName, Icons } from '@content/Icons';
import { TOOLBAR_SPRITES } from '@content/interface-values';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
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

// 代码里的名字改成类名里用的写法：SHORT_SWORD → short-sword，FetidRat → fetid-rat。
const dashed = (name: string): string =>
  name
    .replaceAll(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replaceAll(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .replaceAll('_', '-')
    .toLowerCase();

// 值 → 名字。一个值有两个名字时抛错，除非其中一个在 table 外面已经去掉了。
function namesByValue(entries: readonly (readonly [string, unknown])[]): Map<number, string> {
  const found = new Map<number, string>();
  for (const [name, value] of entries) {
    if (typeof value !== 'number') continue;
    const other = found.get(value);
    if (other !== undefined) {
      throw new Error(`${other} 和 ${name} 都是 ${value}，不知道用哪个名字。`);
    }
    found.set(value, name);
  }
  return found;
}

// SPARK_ 开头的是强化、附魔时飘出来的小星星，和两件物品占同一个编号，不是哪件物品的图。
const ITEM_NAMES = namesByValue(
  Object.entries(ItemSpriteSheet).filter(([name]) => !name.startsWith('SPARK_')),
);
// Terrain 上除了地形的编号还有地形的性质（一位一个的标志），和编号会撞值。
const TERRAIN_FLAGS = new Set(
  'PASSABLE LOS_BLOCKING FLAMABLE SECRET SOLID AVOID LIQUID PIT UNSTITCHABLE'.split(' '),
);
const TERRAIN_NAMES = namesByValue(
  Object.entries(Terrain).filter(([name]) => !TERRAIN_FLAGS.has(name)),
);
const BUFF_NAMES = namesByValue(
  Object.entries(BuffIcon).filter(([, icon]) => icon !== BuffIcon.NONE),
);

/** 按名字取不到时抛错：不退回编号，否则类名看不出画的是什么。 */
function nameOf(names: ReadonlyMap<number, string>, value: number, what: string): string {
  const name = names.get(value);
  if (name === undefined) {
    throw new Error(`${what}里没有编号 ${value} 的名字。`);
  }
  return dashed(name);
}

/** 给原版图片上的一块起名。零散的图块（工具栏、状态栏、横幅）在用它的地方起。 */
export function named(name: string, rect: Omit<SpriteRef, 'name'>): SpriteRef {
  return { ...rect, name };
}

const ITEM_SIZE = 16;

// 按固定大小排成格子的图里的第几格。
function gridSprite(name: string, sheet: string, size: number, index: number): SpriteRef {
  const columns = Math.floor(sheetSize(sheet).width / size);
  return {
    name,
    sheet,
    x: (index % columns) * size,
    y: Math.floor(index / columns) * size,
    width: size,
    height: size,
  };
}

/** 物品图，image 是 Item.image() 的值。 */
export function itemSprite(image: number): SpriteRef {
  const name = `item-${nameOf(ITEM_NAMES, image, 'ItemSpriteSheet ')}`;
  return gridSprite(name, Assets.ITEMS, ITEM_SIZE, image);
}

// 地形图 tiles0.png 到 tiles4.png 各是哪个区域。
const REGION_NAMES = ['sewers', 'prison', 'caves', 'city', 'halls'];

// 水面按四周的地形分成 WATER_TILES 起的 16 格，只有第一格和最后一格有自己的常量。中间各格的编号减去
// WATER_TILES 以后，上 1、右 2、下 4、左 8 相加，表示哪几边不画岸（那一边是水，或是墙、门这类带
// UNSTITCHABLE 标志的地形）。名字按这个顺序写出这几边，例如右和下是 water-right-down。
const WATER_SIDES = ['up', 'right', 'down', 'left'];

function terrainName(terrain: number): string {
  if (terrain <= Terrain.WATER_TILES || terrain >= Terrain.WATER) {
    return nameOf(TERRAIN_NAMES, terrain, 'Terrain ');
  }
  const bits = terrain - Terrain.WATER_TILES;
  return ['water', ...WATER_SIDES.filter((_, i) => bits & (1 << i))].join('-');
}

/** 某个区域（0 到 4）地形图里的一格。 */
export function terrainSprite(terrain: number, region = 0): SpriteRef {
  const where = REGION_NAMES[region];
  if (where === undefined) {
    throw new Error(`没有第 ${region} 个区域。`);
  }
  const name = `terrain-${where}-${terrainName(terrain)}`;
  return gridSprite(name, `tiles${region}.png`, ITEM_SIZE, terrain);
}

// 穿布甲的英雄的图。女猎手的图叫 ranger.png。
const HERO_SHEETS: Readonly<Record<HeroClass, string>> = {
  WARRIOR: 'warrior.png',
  MAGE: 'mage.png',
  ROGUE: 'rogue.png',
  HUNTRESS: 'ranger.png',
};

/** 穿布甲的英雄在地牢里站着的第一帧。 */
export function standingHero(heroClass: HeroClass = HeroClass.WARRIOR): SpriteRef {
  const name = `hero-${dashed(heroClass)}`;
  return { name, sheet: HERO_SHEETS[heroClass], x: 0, y: 15, width: 12, height: 15 };
}

/** 炼金釜。地形图里那一格盛水的地方是透明的，下面垫着水面。 */
export function alchemyPot(): SpriteRef {
  return {
    ...terrainSprite(Terrain.ALCHEMY),
    under: {
      name: 'water-sewers',
      sheet: 'water0.png',
      x: 0,
      y: 0,
      width: ITEM_SIZE,
      height: ITEM_SIZE,
    },
  };
}

/** 徽章图。 */
export function badgeSprite(badge: Badge): SpriteRef {
  return gridSprite(`badge-${dashed(badge)}`, Assets.BADGES, ITEM_SIZE, Badge.image(badge));
}

/** 状态栏上的小状态图标，icon 是 BuffIcon 的值。 */
export function buffSprite(icon: number): SpriteRef {
  return gridSprite(`buff-${nameOf(BUFF_NAMES, icon, 'BuffIcon ')}`, Assets.BUFFS_SMALL, 7, icon);
}

/** 大一号的状态图标，icon 是 BuffIcon 的值。 */
export function largeBuffSprite(icon: number): SpriteRef {
  const name = `buff-large-${nameOf(BUFF_NAMES, icon, 'BuffIcon ')}`;
  return gridSprite(name, Assets.BUFFS_LARGE, ITEM_SIZE, icon);
}

/** 界面图标。 */
export function iconSprite(icon: IconName): SpriteRef {
  return named(`icon-${dashed(icon)}`, Icons[icon]);
}

/** 工具栏上的一个按钮。 */
export function toolSprite(tool: keyof typeof TOOLBAR_SPRITES): SpriteRef {
  return named(`tool-${tool}`, TOOLBAR_SPRITES[tool]);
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
    name: `mob-${dashed(spriteId.replace(/Sprite$/, ''))}`,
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
    name: `avatar-${dashed(heroClass)}`,
    sheet: 'avatars.png',
    x: HeroClass.values.indexOf(heroClass) * AVATAR_WIDTH,
    y: 0,
    width: AVATAR_WIDTH,
    height: AVATAR_HEIGHT,
  };
}
