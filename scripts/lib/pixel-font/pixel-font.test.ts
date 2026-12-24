import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { present } from '../../../src/shared/at.ts';
import { pixelLanguage } from '../../../src/shared/pixel-font.ts';
import { buildPixelFont } from './build.ts';
import { baseChars, charsOf } from './charset.ts';
import { openSourceFont, readCmap, type SourceFont, woff2Tables } from './source.ts';
import { PIXEL_LANGUAGES, pixelFontGenerators, plannedSubsets } from './generator.ts';
import { buildSubset, missingProblems } from './subsets.ts';
import { vendorFont } from './vendor.ts';

const root = fileURLToPath(new URL('../../..', import.meta.url));

test('源字体装得下现在的全部词条', async () => {
  const subsets = (await Promise.all(PIXEL_LANGUAGES.map((one) => plannedSubsets(one)))).flat();
  expect(subsets.length).toBeGreaterThan(0);
  expect(missingProblems(subsets)).toEqual([]);
});

test('版本库里的源字体和许可记录里的校验值一致', () => {
  const record = readFileSync(join(root, 'docs/licenses.md'), 'utf8');
  const directory = join(root, 'assets/fusion-pixel');
  const files = readdirSync(directory, { recursive: true, encoding: 'utf8' }).filter((file) =>
    file.endsWith('.woff2'),
  );
  expect(files).toHaveLength(12);
  for (const file of files) {
    const hash = createHash('sha256').update(readFileSync(join(directory, file)));
    expect(record, file).toContain(hash.digest('hex'));
  }
});

test('Pixelated Elegance 的文件和许可记录里的校验值一致，发布的许可是同一份', () => {
  const record = readFileSync(join(root, 'docs/licenses.md'), 'utf8');
  const read = (path: string): Buffer => readFileSync(join(root, path));
  for (const file of ['Pixelated Elegance.ttf', 'License.txt']) {
    const hash = createHash('sha256').update(read(`assets/pixelated-elegance/${file}`));
    expect(record, file).toContain(hash.digest('hex'));
  }
  expect(read('public/licenses/pixelated-elegance/License.txt')).toEqual(
    read('assets/pixelated-elegance/License.txt'),
  );
});

test('Arabixel Adventure 的文件和许可记录里的校验值一致，发布的许可写着作者和改动', () => {
  const record = readFileSync(join(root, 'docs/licenses.md'), 'utf8');
  for (const file of ['Arabixel Adventure.ttf', 'LICENSE.txt']) {
    const hash = createHash('sha256').update(readFileSync(join(root, 'assets/arabixel', file)));
    expect(record, file).toContain(hash.digest('hex'));
  }
  const published = readFileSync(join(root, 'public/licenses/arabixel/LICENSE.txt'), 'utf8');
  expect(published).toContain('ArabianDev');
  expect(published).toContain('CC BY 4.0');
});

test('TTF 的字形读成点阵：一个像素不是整数个字体单位时步进和高度取整', () => {
  const file = readFileSync(join(root, 'assets/pixelated-elegance/Pixelated Elegance.ttf'));
  const font = openSourceFont(file, 9);
  expect([font.ascent, font.descent]).toEqual([7, 1]);
  // ו（U+05D5）：宽 3、高 6 像素。
  const vav = font.glyph(0x5d5);
  expect(vav.advance).toBe(4);
  expect(vav.pixels.map(([x, y]) => `${x},${y}`).toSorted()).toEqual(
    ['0,5', '1,0', '1,1', '1,2', '1,3', '1,4', '1,5', '2,0'].toSorted(),
  );
  expect(font.glyph(0x20).pixels).toEqual([]);
});

test('希伯来语：27 个字母都有，连接号是补的，隔离符不算缺字', async () => {
  const [subset] = await plannedSubsets(present(pixelLanguage('he'), 'he'));
  const { file, chars, borrowed, missing } = present(subset, '9 像素');
  expect(file).toBe('fonts/he-9.woff2');
  expect(missing).toEqual([]);
  const letters = Array.from({ length: 27 }, (_, i) => String.fromCodePoint(0x5d0 + i));
  expect(letters.filter((c) => !chars.has(c))).toEqual([]);
  expect(Array.from('\u05be中A0…é').filter((c) => !chars.has(c))).toEqual([]);
  expect(borrowed).toEqual([]);
  expect([...charsOf(['\u2066a\u2069'])]).toEqual(['a', 'A']);
  expect(vendorFont(root, 'hebrew', 9).glyph(0x5be)).toEqual({
    advance: 4,
    pixels: [
      [0, 5],
      [1, 5],
      [2, 5],
    ],
  });
});

test('希伯来语字体里希伯来文取 Pixelated Elegance，数字、符号和拉丁字母取缝合像素字体', async () => {
  const [subset] = await plannedSubsets(present(pixelLanguage('he'), 'he'));
  const built = openSourceFont(buildSubset(root, present(subset, '9 像素')), 9);
  const hebrew = vendorFont(root, 'hebrew', 9);
  const latin = vendorFont(root, 'latin', 10);
  // 生成的字体给描边让出一个像素，字形整个右移一列。
  const drawn = (font: SourceFont, char: string) => {
    const { advance, pixels } = font.glyph(char.codePointAt(0) ?? 0);
    return { advance, pixels: pixels.map(([x, y]) => `${x},${y}`).toSorted() };
  };
  const expected = (font: SourceFont, char: string) => {
    const { advance, pixels } = font.glyph(char.codePointAt(0) ?? 0);
    return { advance, pixels: pixels.map(([x, y]) => `${x + 1},${y}`).toSorted() };
  };
  for (const char of 'אלם\u05be') expect(drawn(built, char), char).toEqual(expected(hebrew, char));
  for (const char of '0159AHgx.,:;()"\'-+%/!?') {
    expect(drawn(built, char), char).toEqual(expected(latin, char));
  }
  // 两套字的基线对齐：希伯来字母和数字、大写字母的下沿都在基线上第一行。
  const bottoms = Array.from('אם0159AH', (char) =>
    Math.min(...built.glyph(char.codePointAt(0) ?? 0).pixels.map(([, y]) => y)),
  );
  expect(bottoms).toEqual(bottoms.map(() => 0));
});

test('希伯来语字体声明基线上 8 个、基线下 2 个像素，和一行的高一样', async () => {
  const [subset] = await plannedSubsets(present(pixelLanguage('he'), 'he'));
  const tables = woff2Tables(buildSubset(root, present(subset, '9 像素')));
  const hhea = present(tables.get('hhea'), 'hhea');
  expect([hhea.readInt16BE(4), hhea.readInt16BE(6)]).toEqual([800, -200]);
});

test('latin 变体读 zh_hans 的文件，只换掉记下来的标点', () => {
  const latin = vendorFont(root, 'latin', 10);
  const hans = vendorFont(root, 'zh_hans', 10);
  const code = (char: string): number => char.codePointAt(0) ?? 0;
  expect(latin.glyph(code('A'))).toEqual(hans.glyph(code('A')));
  expect(latin.glyph(code('’'))).toEqual({
    advance: 5,
    pixels: [
      [1, 4],
      [2, 5],
      [2, 6],
    ],
  });
  expect(hans.glyph(code('’')).advance).not.toBe(5);
});

test('每个字号一个生成器，只认自己的文件名，译文文件和要用的源字体都算进输入', () => {
  const generators = pixelFontGenerators(present(pixelLanguage('ja'), 'ja'));
  const names = ['fonts/ja-8.woff2', 'fonts/ja-10.woff2', 'fonts/ja-12.woff2'];
  expect(generators.map((one) => names.filter(one.owns))).toEqual(names.map((name) => [name]));
  expect(generators.flatMap((one) => one.hashed?.() ?? [])).toEqual(names);

  const inputs = present(generators[1], '10 像素')
    .inputs()
    .map((file) => file.replaceAll('\\', '/'));
  expect(inputs.filter((file) => file.endsWith('/i18n/ja.ts')).length).toBeGreaterThan(0);
  // 10 像素缺字时借 12 像素的。
  expect(inputs.filter((file) => file.endsWith('-ja.otf.woff2'))).toHaveLength(2);
});

test('工作线程里切出的字体和直接切的字节相同', async () => {
  const korean = present(pixelLanguage('ko'), 'ko');
  const [subset] = await plannedSubsets(korean);
  const outputs = await present(pixelFontGenerators(korean)[0], '8 像素').generate();

  expect(outputs.get('fonts/ko-8.woff2')).toEqual(buildSubset(root, present(subset, '子集')));
});

test('缺字时生成器抛错，报出缺哪些字', async () => {
  const [subset] = await plannedSubsets(present(pixelLanguage('ko'), 'ko'));
  const bad = { ...present(subset, '一个子集'), file: 'fonts/x-8.woff2', missing: ['甲'] };
  expect(missingProblems([bad])).toEqual([
    'fonts/x-8.woff2：源字体缺 1 个字：甲。要改译文或换字体。',
  ]);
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
  expect([...charsOf(['ΐ'])]).toEqual(['ΐ', 'Ι', 'Ϊ']);
  expect([...charsOf(['ab​', '治'])]).toEqual(['a', 'A', 'b', 'B', '治']);
  const ru = baseChars(present(pixelLanguage('ru'), 'ru'));
  expect(ru.ifPresent).toContain('Ж');
  const zh = baseChars(present(pixelLanguage('zh'), 'zh'));
  expect(zh.ifPresent).not.toContain('Ж');
  // 语言列表里别的语言的名字。
  expect(zh.names).toContain('한');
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
