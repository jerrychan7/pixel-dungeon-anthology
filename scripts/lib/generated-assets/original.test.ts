import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { copiedFiles, ORIGINAL_ASSETS, sourceFiles, uiFonts } from './original.ts';

test('版本库里的源素材是 82 张图和 49 个声音', () => {
  expect(sourceFiles(ORIGINAL_ASSETS, '.png')).toHaveLength(82);
  expect(sourceFiles(ORIGINAL_ASSETS, '.mp3')).toHaveLength(49);
});

test('复制类的生成器按原文件名放到 original-assets/ 下', async () => {
  const sounds = copiedFiles('sounds', '.mp3');
  const outputs = await sounds.generate();

  expect(outputs.size).toBe(49);
  expect(sounds.owns('original-assets/snd_hit.mp3')).toBe(true);
  expect(sounds.owns('original-assets/items.png')).toBe(false);
  expect(outputs.get('original-assets/snd_hit.mp3')).toEqual(
    readFileSync(join(ORIGINAL_ASSETS, 'snd_hit.mp3')),
  );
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
