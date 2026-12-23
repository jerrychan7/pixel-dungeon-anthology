import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from 'vitest';
import { ORIGINAL_ASSETS, sourceFiles, uiFonts } from './original.ts';

test('版本库里的源素材是 82 张图和 49 个声音', () => {
  expect(sourceFiles(ORIGINAL_ASSETS, '.png')).toHaveLength(82);
  expect(sourceFiles(ORIGINAL_ASSETS, '.mp3')).toHaveLength(49);
});

test('版本库里的源素材和许可记录里的校验值一致', () => {
  const record = readFileSync(
    fileURLToPath(new URL('../../../docs/licenses.md', import.meta.url)),
    'utf8',
  );
  const names = ['.png', '.mp3'].flatMap((end) => sourceFiles(ORIGINAL_ASSETS, end));
  for (const name of names) {
    const hash = createHash('sha256').update(readFileSync(join(ORIGINAL_ASSETS, name)));
    expect(record, name).toContain(`| ${name} | \`${hash.digest('hex')}\` |`);
  }
});

test('界面字体由字体图生成', async () => {
  const fonts = uiFonts();
  const outputs = await fonts.generate();

  expect([...outputs.keys()].toSorted()).toEqual(
    ['font15x', 'font1x', 'font25x', 'font2x', 'font3x'].map(
      (name) => `original-assets/${name}.woff2`,
    ),
  );
  for (const [path, font] of outputs) {
    expect(fonts.owns(path)).toBe(true);
    expect(font.toString('latin1', 0, 4)).toBe('wOF2');
  }
});
