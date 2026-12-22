import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, test } from 'vitest';
import { imageNames } from './image-names';

const directory = fileURLToPath(
  new URL('../../pd.ignore/original/pixel-dungeon/assets/', import.meta.url),
);

test('只有图片', () => {
  expect(imageNames()).toContain('items.png');
  expect(imageNames().every((name) => name.endsWith('.png'))).toBe(true);
});

// 没有原版仓库的机器上跳过。
test.skipIf(!existsSync(directory))('每个名字在原版素材目录里都有文件', () => {
  expect(imageNames().filter((name) => !existsSync(directory + name))).toEqual([]);
});
