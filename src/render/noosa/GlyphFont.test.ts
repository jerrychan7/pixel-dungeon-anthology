import { beforeAll, expect, test } from 'vitest';
import { present } from '@shared/at';
import { ATLAS_SIZE, GlyphFont } from './GlyphFont';

// 每个字宽 3：左列白，中列黑，右列半透明得很淡。
const rasterize = (_char: string, height: number) => ({
  width: 3,
  data: Uint8ClampedArray.from(
    Array.from({ length: height }, () => [
      250, 250, 250, 200, 9, 9, 9, 255, 255, 255, 255, 40,
    ]).flat(),
  ),
});

let font: GlyphFont;
beforeAll(() => {
  font = new GlyphFont(8, rasterize);
});

test('第一次用到的字画进贴图，颜色归到白、黑、透明', () => {
  const rect = present(font.get('治'), '治');
  expect([font.width(rect), font.height(rect)]).toEqual([3, 15]);
  expect([font.baseLine, font.tracking]).toEqual([11, -1]);
  const { source } = font.texture;
  expect(source.kind === 'pixels' && Array.from(source.data.slice(0, 12))).toEqual([
    255, 255, 255, 255, 0, 0, 0, 255, 0, 0, 0, 0,
  ]);
});

test('画过的字不再画，下一个字排在右边', () => {
  const version = () => (font.texture.source.kind === 'pixels' ? font.texture.source.version : -1);
  const before = version();
  expect(font.get('治')).toBe(font.get('治'));
  expect(version()).toBe(before);
  expect(present(font.get('疗'), '疗').left * ATLAS_SIZE).toBe(3);
  expect(version()).toBe(before + 1);
});

test('整段画的字体一段文字是一块；快放满时说出来', () => {
  const whole = new GlyphFont(10, rasterize, true);
  expect(whole.pieces('שלום')).toEqual(['שלום']);
  // 整段画时隔离符交给浏览器，逐字贴图时去掉。
  expect(whole.pieces('\u2068a\u2069+1')).toEqual(['\u2068a\u2069+1']);
  expect(font.pieces('\u2068a\u2069b')).toEqual(['a', 'b']);
  expect(whole.tracking).toBe(0);
  expect(font.pieces('ab')).toEqual(['a', 'b']);
  const wide = new GlyphFont(
    12,
    (_char, height) => ({ width: 600, data: new Uint8ClampedArray(600 * height * 4) }),
    true,
  );
  expect(wide.width(present(wide.get('a'), 'a'))).toBe(ATLAS_SIZE);
  for (let i = 0; i < 30 && !wide.nearlyFull; i += 1) wide.get(String(i));
  expect(wide.nearlyFull).toBe(true);
});
