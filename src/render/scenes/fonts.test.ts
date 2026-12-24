// 覆盖：[PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#create:103-134,font1x,font15x,font2x,font25x,font3x,font,scale,chooseFont:150-206)。

import { Assets } from '@content/Assets';
import { beforeAll, expect, test } from 'vitest';
import { Font } from '../noosa/Font';
import { GlyphFont } from '../noosa/GlyphFont';
import { Bitmap } from '../textures/Bitmap';
import { SmartTexture } from '../textures/SmartTexture';
import { TextureCache } from '../textures/TextureCache';
import {
  chooseFont,
  createFonts,
  type RasterizerOf,
  resetGlyphFonts,
  useCanvasFonts,
} from './fonts';

// 每个字一列，中间隔一列。高度和真的字体图一样。
function bitmap(height: number): Bitmap {
  const width = Font.LATIN_FULL.length * 2 + 1;
  const data = Array.from({ length: width * height }, (_, i) =>
    (i % width) % 2 === 1 ? [255, 255, 255, 255] : [0, 0, 0, 0],
  ).flat();
  return new Bitmap({ width, height, data });
}

const bitmaps = new Map([
  [Assets.FONTS1X, bitmap(8)],
  [Assets.FONTS15X, bitmap(16)],
  [Assets.FONTS2X, bitmap(16)],
  [Assets.FONTS25X, bitmap(32)],
  [Assets.FONTS3X, bitmap(32)],
] as [string, Bitmap][]);

function bitmapOf(name: string): Bitmap {
  const found = bitmaps.get(name);
  if (found === undefined) {
    throw new Error(name);
  }
  return found;
}

beforeAll(() => {
  // 要在造字体之前试，造好以后就一直都有。
  expect(() => chooseFont(9, 1)).toThrow('createFonts');
  for (const [name, { width, height }] of bitmaps) {
    TextureCache.add(name, new SmartTexture(width, height, { kind: 'image', name }));
  }
  createFonts(bitmapOf);
});

// 选中的是哪张字体图，放大几倍。
function choose(size: number, zoom: number): [string, number] {
  const { font, scale } = chooseFont(size, zoom);
  const { source } = font.texture;
  return [source.kind === 'image' ? source.name : '', scale];
}

test('五种字体的行高、基线、字距', () => {
  const metrics = [9, 10, 12, 14, 19].map((size) => {
    const { font } = chooseFont(size, 1);
    return [font.lineHeight, font.baseLine, font.tracking];
  });
  expect(metrics).toEqual([
    [8, 6, -1],
    [12, 9, -1],
    [14, 11, -1],
    [17, 13, -1],
    [22, 17, -2],
  ]);
  expect(chooseFont(9, 1).font.get('~')).not.toBeNull();
});

test('再次创建时什么也不做', () => {
  const { font } = chooseFont(9, 1);
  createFonts(() => {
    throw new Error('不应当再读图。');
  });
  expect(chooseFont(9, 1).font).toBe(font);
});

test('按字号乘倍数分档，边界算在大的一档', () => {
  expect(choose(9.9, 1)).toEqual([Assets.FONTS1X, 1]);
  expect(choose(10, 1)).toEqual([Assets.FONTS15X, 1]);
  expect(choose(11.9, 1)).toEqual([Assets.FONTS15X, 1]);
  expect(choose(12, 1)).toEqual([Assets.FONTS2X, 1]);
  expect(choose(13.9, 1)).toEqual([Assets.FONTS2X, 1]);
  expect(choose(14, 1)).toEqual([Assets.FONTS25X, 1]);
  expect(choose(18.9, 1)).toEqual([Assets.FONTS25X, 1]);
  expect(choose(19, 1)).toEqual([Assets.FONTS3X, 1]);
});

test('最大一档差一点就到两倍时，改用小一号的字体', () => {
  expect(choose(28.4, 1)).toEqual([Assets.FONTS3X, 1]);
  expect(choose(28.5, 1)).toEqual([Assets.FONTS25X, 2]);
  expect(choose(37.9, 1)).toEqual([Assets.FONTS25X, 2]);
  expect(choose(38, 1)).toEqual([Assets.FONTS3X, 2]);
  expect(choose(60, 1)).toEqual([Assets.FONTS3X, 3]);
});

test('放大的倍数截断成整数，再除以镜头倍数', () => {
  expect(choose(9, 5)).toEqual([Assets.FONTS3X, 2 / 5]);
  expect(choose(9, 4)).toEqual([Assets.FONTS25X, 2 / 4]);
  expect(choose(9, 2)).toEqual([Assets.FONTS25X, 1 / 2]);
  expect(choose(9, 1.5)).toEqual([Assets.FONTS2X, 1 / 1.5]);
  expect(choose(9, 1.2)).toEqual([Assets.FONTS15X, 1 / 1.2]);
});

test('最小一档至少放大一倍', () => {
  expect(choose(8, 0.5)).toEqual([Assets.FONTS1X, 2]);
});

const blank: RasterizerOf = () => () => ({ width: 1, data: new Uint8ClampedArray(100) });

test('希伯来语、阿拉伯语整段画像素字体，阿拉伯语上下左右多留几行几列', () => {
  const asked: [number, number][] = [];
  const cells: [number, number][] = [];
  const record: RasterizerOf = (size, side) => {
    asked.push([size, side]);
    return (text, height, baseLine) => {
      cells.push([height, baseLine]);
      return blank(size, side)(text, height, baseLine);
    };
  };
  useCanvasFonts('he', record);
  // 一行 22 像素：9 像素字放两倍。
  const hebrew = chooseFont(9, 3);
  expect(hebrew.scale).toBe(2 / 3);
  expect(hebrew.font.pieces('שלום 5')).toEqual(['שלום 5']);
  hebrew.font.get('שלום');
  useCanvasFonts('ar', record);
  const arabic = chooseFont(9, 3);
  expect(arabic.font.pieces('علاج 5')).toEqual(['علاج 5']);
  arabic.font.get('علاج');
  expect(asked).toEqual([
    [9, 0],
    [10, 3],
  ]);
  expect(cells).toEqual([
    [16, 12],
    [31, 19],
  ]);
  useCanvasFonts('en', blank);
});

test('一种语言在画布上只用一种字体，英文用原版', () => {
  const original = chooseFont(9, 3).font;
  useCanvasFonts('zh-Hans', blank);
  // 字号 9 镜头 3 倍原版选 font3x×1，一行 22 像素：10 像素字放两倍。
  const chosen = chooseFont(9, 3);
  expect(chosen.scale).toBe(2 / 3);
  expect(chosen.font).not.toBe(original);
  expect(chosen.font.pieces('-5')).toEqual(['-', '5']);
  expect(chooseFont(9, 3).font).toBe(chosen.font);
  resetGlyphFonts();
  expect(chooseFont(9, 3).font).not.toBe(chosen.font);
  useCanvasFonts('ar', blank);
  expect(chooseFont(9, 3).font.pieces('-5')).toEqual(['-5']);
  useCanvasFonts('en', blank);
  expect(chooseFont(9, 3).font).toBe(original);
});

test('换到希伯来语再换走，画布上换回那种语言自己的字体', () => {
  useCanvasFonts('zh-Hans', blank);
  const chinese = chooseFont(9, 2).font;
  useCanvasFonts('he', blank);
  const hebrew = chooseFont(9, 2).font;
  expect(hebrew).toBeInstanceOf(GlyphFont);
  expect(hebrew.pieces('אב 12')).toEqual(['אב 12']);
  useCanvasFonts('zh-Hans', blank);
  const again = chooseFont(9, 2).font;
  expect(again).not.toBe(hebrew);
  expect(again).not.toBe(chinese);
  expect(again.pieces('中文')).toEqual(['中', '文']);
  useCanvasFonts('en', blank);
  expect(chooseFont(9, 2).font).not.toBeInstanceOf(GlyphFont);
});
