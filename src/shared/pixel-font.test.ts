import { expect, test } from 'vitest';
import { chooseFontSheet, FONT_SHEETS } from './bitmap-font';
import { choosePixelFont, pixelLanguage, type PixelSize } from './pixel-font';

// 列是原版五张图放大一倍和两倍；每一格是「像素字号×倍数」。
const picks = (sizes: readonly PixelSize[]): string[] =>
  [1, 2].map((times) =>
    Object.values(FONT_SHEETS)
      .map((sheet) => {
        const choice = choosePixelFont({ sheet, times }, sizes);
        return `${choice.size}×${choice.times}`;
      })
      .join(' '),
  );

test('按原版那张图一行的高度选像素字号和倍数', () => {
  expect(picks([8, 10, 12])).toEqual(['8×1 12×1 12×1 12×1 10×2', '12×1 12×2 12×2 10×3 12×3']);
  expect(picks([10, 12])).toEqual(['10×1 12×1 12×1 12×1 10×2', '12×1 12×2 12×2 10×3 12×3']);
});

test('只有 9 像素一种字号时放不超过那张图一行高的整数倍，最矮的一档放一倍', () => {
  expect(picks([9])).toEqual(['9×1 9×1 9×1 9×1 9×2', '9×1 9×2 9×3 9×3 9×4']);
});

test('每个界面倍数和字号都有结果，倍数是整数', () => {
  for (let zoom = 1; zoom <= 12; zoom += 1) {
    for (const size of [6, 7, 8, 9]) {
      const { times } = choosePixelFont(chooseFontSheet(size * zoom), [8, 10, 12]);
      expect(Number.isInteger(times) && times >= 1).toBe(true);
    }
  }
});

test('语言代码对到字体', () => {
  expect(pixelLanguage('zh')?.id).toBe('zh-Hans');
  expect(pixelLanguage('zh-Hant')?.variant).toBe('zh_hant');
  expect(pixelLanguage('de')?.variant).toBe('latin');
  expect(pixelLanguage('he')).toEqual({ id: 'he', variant: 'hebrew', sizes: [9] });
  expect(['en', 'test', 'ar', 'xx'].map(pixelLanguage)).toEqual(Array(4).fill(null));
});
