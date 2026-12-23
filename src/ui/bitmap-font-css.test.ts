import { chooseFontSheet } from '@shared/bitmap-font';
import { expect, test } from 'vitest';
import { applyUiFonts, uiFont, uiFont1x } from './bitmap-font-css';

// 行是界面倍数 1 到 6，列是字号 5 到 9；「字体×放大倍数」。这张表是拆分前的 chooseFont 给出的结果。
test('每个倍数和字号选中的字体', () => {
  const table = [1, 2, 3, 4, 5, 6].map((zoom) =>
    [5, 6, 7, 8, 9]
      .map((size) => {
        const { sheet, times } = chooseFontSheet(size * zoom);
        return `${sheet.name.slice(4)}×${times}`;
      })
      .join(' '),
  );
  expect(table).toEqual([
    '1x×1 1x×1 1x×1 1x×1 1x×1',
    '15x×1 2x×1 25x×1 25x×1 25x×1',
    '25x×1 25x×1 3x×1 3x×1 3x×1',
    '3x×1 3x×1 3x×1 25x×2 25x×2',
    '3x×1 25x×2 25x×2 3x×2 3x×2',
    '25x×2 25x×2 3x×2 3x×2 3x×2',
  ]);
});

test('换算成 CSS 像素：图上像素数乘放大倍数除以屏幕密度', () => {
  expect(uiFont(6, 4, 2)).toEqual({ name: 'font3x', times: 1, fontSize: 9.5, lineHeight: 11 });
  // 倍数先取整，和 uiPixel 一致。
  expect(uiFont(6, 3.6, 2)).toEqual(uiFont(6, 4, 2));
  expect(uiFont(6, 0, 1)).toEqual(uiFont(6, 1, 1));
});

test('直接用 font1x 的地方按界面倍数放大', () => {
  expect(uiFont1x(3, 2)).toEqual({ name: 'font1x', times: 3, fontSize: 10.5, lineHeight: 12 });
  expect(uiFont1x(3.4, 1)).toEqual(uiFont1x(3, 1));
  expect(uiFont1x(0, 1)).toEqual(uiFont1x(1, 1));
});

test('写成 font 简写的 CSS 变量', () => {
  const set: [string, string][] = [];
  applyUiFonts({ style: { setProperty: (name, value) => set.push([name, value]) } }, 2, 1);
  expect(set.map(([name]) => name)).toEqual([
    '--font-6',
    '--font-7',
    '--font-8',
    '--font-9',
    '--font-1x',
  ]);
  expect(set.at(-1)).toEqual(['--font-1x', '14px/16px pd-font1x, system-ui, sans-serif']);
  expect(set[0]).toEqual(['--font-6', '12px/14px pd-font2x, system-ui, sans-serif']);
});
