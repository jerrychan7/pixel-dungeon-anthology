import { chooseFontSheet } from '@shared/bitmap-font';
import { expect, test } from 'vitest';
import { applyUiFonts, uiFont, uiFont1x } from './bitmap-font-css';

function written(zoom: number, density: number, code: string): Map<string, string> {
  const set = new Map<string, string>();
  applyUiFonts({ style: { setProperty: (n, v) => set.set(n, v) } }, zoom, density, code);
  return set;
}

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
  applyUiFonts({ style: { setProperty: (name, value) => set.push([name, value]) } }, 2, 1, 'en');
  expect(set.map(([name]) => name)).toEqual([
    '--font-6',
    '--font-7',
    '--font-8',
    '--font-9',
    '--font-names',
    '--font-1x',
  ]);
  expect(set.at(-1)).toEqual(['--font-1x', '14px/16px pd-font1x, system-ui, sans-serif']);
  expect(set[0]).toEqual(['--font-6', '12px/14px pd-font2x, system-ui, sans-serif']);
});

test('要用像素字体的语言换掉正文字号，角上的数字照旧用原版字体', () => {
  const zh = written(3, 1, 'zh-Hans');
  // 字号 6 倍数 3 原版选 font25x×1，一行 17 像素：12 像素字一倍，行高照原版。
  expect(zh.get('--font-6')).toBe('12px/17px pd-pixel-12, system-ui, sans-serif');
  expect(zh.get('--font-1x')).toBe(written(3, 1, 'en').get('--font-1x'));
  // 倍数 1 时原版一行 8 像素：俄语没有 8 像素的字，用 10 像素，行高按字号加 1；越南语加 4。
  expect(written(1, 1, 'ru').get('--font-6')).toBe('10px/11px pd-pixel-10, system-ui, sans-serif');
  expect(written(1, 1, 'vi').get('--font-6')).toBe('10px/14px pd-pixel-10, system-ui, sans-serif');
  // 倍数 4 时俄语放两倍，行高和原版的 22 一样。
  expect(written(4, 1, 'ru').get('--font-6')).toBe('20px/22px pd-pixel-10, system-ui, sans-serif');
  expect(written(1, 1, 'zh').get('--font-6')).toBe('8px/10px pd-pixel-8, system-ui, sans-serif');
});

test.each(['en', 'test', 'ar'])('%s 只用原版字体', (code) => {
  expect(written(3, 2, code).get('--font-9')).toMatch(/pd-font/);
});

test('阿拉伯语行高加到字号的 1.5 倍，角上的数字不变', () => {
  const [en, ar] = ['en', 'ar'].map((code) => written(3, 2, code));
  const sizes = (font: string | undefined) =>
    /^([\d.]+)px\/([\d.]+)px/
      .exec(font ?? '')
      ?.slice(1)
      .map(Number) ?? [];
  for (const name of ['--font-6', '--font-7', '--font-8', '--font-9']) {
    const [size = 0, line = 0] = sizes(ar?.get(name));
    expect(size).toBe(sizes(en?.get(name))[0]);
    expect(line).toBeGreaterThanOrEqual(size * 1.5);
  }
  expect(ar?.get('--font-1x')).toBe(en?.get('--font-1x'));
});

test('希伯来语只有 9 像素的字，按原版那张图一行的高度放整数倍，角上的数字不变', () => {
  // 倍数 1 时原版一行 8 像素，9 像素的字放一倍，行高按字号加 1。
  expect(written(1, 1, 'he').get('--font-6')).toBe('9px/10px pd-pixel-9, system-ui, sans-serif');
  // 倍数 3、字号 6：原版一行 17 像素，9 像素放两倍是 18，放不下，用一倍，行高照原版。
  expect(written(3, 1, 'he').get('--font-6')).toBe('9px/17px pd-pixel-9, system-ui, sans-serif');
  // 倍数 3、字号 9：一行 22 像素，放两倍。
  expect(written(3, 1, 'he').get('--font-9')).toBe('18px/22px pd-pixel-9, system-ui, sans-serif');
  expect(written(3, 1, 'he').get('--font-1x')).toBe(written(3, 1, 'en').get('--font-1x'));
});

test('语言名字的字号只看界面倍数，行高照按钮文字的', () => {
  const size = (code: string) => written(2, 1, code).get('--font-names')?.split('/')[0];
  expect(size('en')).toBe(size('ar'));
  expect(size('en')).toBe(size('he'));
  expect(written(4, 1, 'en').get('--font-names')).toBe(
    '30px/36px pd-names-10, system-ui, sans-serif',
  );
});
