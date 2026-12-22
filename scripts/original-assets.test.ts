import { join } from 'node:path';
import { expect, test } from 'vitest';
import { assetFile } from './original-assets.ts';

test('素材名换成目录里的文件，带上类型', () => {
  expect(assetFile('dir', '/items.png?v=1')).toEqual({
    path: join('dir', 'items.png'),
    type: 'image/png',
  });
  expect(assetFile('dir', '/snd_hit.mp3')?.type).toBe('audio/mpeg');
});

test.each(['/../secret.png', '/a/b.png', '/%2e%2e%2fx.png', '/notes.txt', '/', ''])(
  '读不到目录以外或者别的类型：%s',
  (url) => {
    expect(assetFile('dir', url)).toBeNull();
  },
);
