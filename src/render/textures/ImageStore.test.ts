import { expect, test, vi } from 'vitest';
import { ImageLoadError, ImageStore } from './ImageStore';
import { TextureCache } from './TextureCache';

const image = (width: number) => ({ width, height: 1 });

function source(decode: (name: string) => Promise<{ width: number; height: number }>) {
  return {
    decode: vi.fn(decode),
    readPixels: vi.fn(({ width }: { width: number }) => ({
      width,
      height: 1,
      data: new Uint8Array(width * 4),
    })),
  };
}

test('载入后能查图、查贴图、读像素，并报告进度', async () => {
  const src = source(() => Promise.resolve(image(3)));
  const store = new ImageStore(src);
  const progress: [number, number][] = [];

  await store.load(['store-a.png', 'store-b.png'], (done, total) => {
    progress.push([done, total]);
  });

  expect(progress).toEqual([
    [0, 2],
    [1, 2],
    [2, 2],
  ]);
  expect(store.lookup('store-a.png')).toEqual(image(3));
  expect(TextureCache.get('store-a.png')).toMatchObject({
    width: 3,
    height: 1,
    source: { kind: 'image', name: 'store-a.png' },
  });
  expect(store.bitmap('store-a.png')).toBe(store.bitmap('store-a.png'));
  expect(src.readPixels).toHaveBeenCalledOnce();
});

test('同一张图同时、重复要，只解码一次', async () => {
  const src = source(() => Promise.resolve(image(1)));
  const store = new ImageStore(src);

  await Promise.all([store.load(['same.png', 'same.png']), store.load(['same.png'])]);
  await store.load(['same.png']);

  expect(src.decode).toHaveBeenCalledOnce();
});

test('失败时等别的载入完再抛错，重试只解码失败的', async () => {
  let broken = true;
  const src = source((name) =>
    name === 'bad.png' && broken
      ? Promise.reject(new Error('网络断了'))
      : Promise.resolve(image(1)),
  );
  const store = new ImageStore(src);

  await expect(store.load(['bad.png', 'good.png'])).rejects.toThrow(ImageLoadError);
  expect(store.lookup('good.png')).toBeDefined();
  expect(store.lookup('bad.png')).toBeUndefined();
  expect(() => store.bitmap('bad.png')).toThrow('还没有载入');

  broken = false;
  await store.load(['bad.png', 'good.png']);

  expect(src.decode.mock.calls.map(([name]) => name)).toEqual(['bad.png', 'good.png', 'bad.png']);
  expect(store.lookup('bad.png')).toBeDefined();
});
