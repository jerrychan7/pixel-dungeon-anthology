import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, test } from 'vitest';
import { imageNames } from './image-names';

const directory = fileURLToPath(new URL('../../assets/original/pixel-dungeon/', import.meta.url));

test('只有图片', () => {
  expect(imageNames()).toContain('items.png');
  expect(imageNames().every((name) => name.endsWith('.png'))).toBe(true);
});

test('每个名字在原版素材目录里都有文件', () => {
  expect(imageNames().filter((name) => !existsSync(directory + name))).toEqual([]);
});
