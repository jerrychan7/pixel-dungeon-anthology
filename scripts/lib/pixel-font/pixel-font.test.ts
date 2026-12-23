import { fileURLToPath } from 'node:url';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { present } from '../../../src/shared/at.ts';
import { pixelLanguage } from '../../../src/shared/pixel-font.ts';
import { buildPixelFont } from './build.ts';
import { baseChars, charsOf } from './charset.ts';
import { checkPixelFonts } from './check.ts';
import { readCmap, type SourceFont, woff2Tables } from './source.ts';

const root = fileURLToPath(new URL('../../..', import.meta.url));

test('提交的像素字体装得下现在的全部词条', async () => {
  expect(await checkPixelFonts(root)).toEqual([]);
});

// 一个字是一个点，只有 codes 里的字有。
function source(codes: string): SourceFont {
  return {
    unit: 100,
    ascent: 9,
    descent: 3,
    has: (code) => codes.includes(String.fromCodePoint(code)),
    glyph: () => ({ advance: 8, pixels: [[0, 0]] }),
  };
}

test('缺字先借后面的源字体，都没有的报出来', () => {
  const result = buildPixelFont('甲乙丙', [source('甲'), source('甲乙')], 8);
  expect(result.borrowed).toEqual(['乙']);
  expect(result.missing).toEqual(['丙']);
  const cmap = readCmap(present(woff2Tables(result.woff2).get('cmap'), 'cmap'));
  expect([...cmap.keys()]).toEqual([0x4e59, 0x7532]);
});

test('几千个字也生成得出来', () => {
  const chars = Array.from({ length: 6000 }, (_, i) => String.fromCodePoint(0x4e00 + i)).join('');
  // 一个字 36 个像素，排成棋盘格，轮廓的点数和真的汉字一个量级。
  const dense: SourceFont = {
    ...source(chars),
    has: () => true,
    glyph: () => ({
      advance: 8,
      pixels: Array.from({ length: 36 }, (_, i) => [i % 6, (i / 6) | 0] as const).filter(
        ([x, y]) => (x + y) % 2 === 0,
      ),
    }),
  };
  expect(buildPixelFont(chars, [dense], 8).missing).toEqual([]);
});

test('一个像素的字外面围一圈描边', () => {
  const tables = woff2Tables(buildPixelFont('甲', [source('甲')], 8).woff2);
  const head = present(tables.get('head'), 'head');
  // 整个字体的外框：左下角 (0, -100)，右上角 (300, 200)。
  expect([36, 38, 40, 42].map((at) => head.readInt16BE(at))).toEqual([0, -100, 300, 200]);
  const hmtx = present(tables.get('hmtx'), 'hmtx');
  expect(hmtx.readUInt16BE(4)).toBe(800);
});

test('要放的字：原样和大写，零宽字符不算', () => {
  expect([...charsOf(['ab​', '治'])]).toEqual(['a', 'A', 'b', 'B', '治']);
  const ru = baseChars(present(pixelLanguage('ru'), 'ru'));
  expect(ru.ifPresent).toContain('Ж');
  const zh = baseChars(present(pixelLanguage('zh'), 'zh')).ifPresent;
  expect(zh).not.toContain('Ж');
  // 语言列表里别的语言的名字。
  expect(zh).toContain('한');
});

// 三个字号的发布包里带的全部许可文件，和每个文件里一定有的一句。
const LICENSE_FILES = [
  ['OFL.txt', 'SIL OPEN FONT LICENSE Version 1.1'],
  ['ark-pixel/OFL.txt', 'SIL OPEN FONT LICENSE Version 1.1'],
  ['boutique-bitmap-7x7/OFL.txt', 'SIL OPEN FONT LICENSE Version 1.1'],
  ['boutique-bitmap-9x9/OFL.txt', "Reserved Font Name 'Fusion Pixel'"],
  ['cubic-11/OFL.txt', 'SIL OPEN FONT LICENSE Version 1.1'],
  ['galmuri/LICENSE.txt', 'SIL OPEN FONT LICENSE Version 1.1'],
  ['misaki/misaki.txt', 'Unlimited permission is granted'],
  ['miseki-bitmap/LICENSE.txt', 'SIL OPEN FONT LICENSE Version 1.1'],
] as const;

test('提交的字体带着全部上游许可', () => {
  const directory = join(root, 'public/licenses/fusion-pixel');
  const present = readdirSync(directory, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('.txt'))
    .map((file) => file.replaceAll('\\', '/'));
  expect(present.toSorted()).toEqual(LICENSE_FILES.map(([file]) => file).toSorted());
  for (const [file, sentence] of LICENSE_FILES) {
    expect(readFileSync(join(directory, file), 'utf8'), file).toContain(sentence);
  }
});
