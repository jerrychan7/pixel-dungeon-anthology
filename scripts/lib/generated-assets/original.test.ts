import { expect, test } from 'vitest';
import { ORIGINAL_ASSETS, sourceFiles, uiFonts } from './original.ts';

test('版本库里的源素材是 82 张图和 49 个声音', () => {
  expect(sourceFiles(ORIGINAL_ASSETS, '.png')).toHaveLength(82);
  expect(sourceFiles(ORIGINAL_ASSETS, '.mp3')).toHaveLength(49);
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
