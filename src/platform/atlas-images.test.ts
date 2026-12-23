import { expect, test, vi } from 'vitest';
import { decodePng } from '../../scripts/lib/bitmap-font/png';
import { type AtlasEnvironment, AtlasImages } from './atlas-images';

const HASH = 'atlas-0123456789abcdef.webp';
const manifest = {
  image: HASH,
  width: 8,
  height: 4,
  pixels: 'x',
  images: { 'a.png': [0, 0, 2, 3], 'b.png': [2, 0, 6, 4] },
};

interface Fake {
  file: Blob;
}

/** 大图每个像素四个字节都是它的序号，切错位置能看出来。 */
const sheetPixels = (width = 8, height = 4) => ({
  width,
  height,
  data: Uint8Array.from({ length: width * height * 4 }, (_, i) => i >> 2),
});

const json = (value: unknown, status = 200) =>
  new Response(JSON.stringify(value), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
const webp = () => new Response('x', { headers: { 'Content-Type': 'image/webp' } });
const home = () => new Response('<html>', { headers: { 'Content-Type': 'text/html' } });

const served = (url: string): Response => (url.endsWith('.json') ? json(manifest) : webp());

function setup(respond = served) {
  let next = 0;
  let current = respond;
  // 换掉以后，下一次请求按新的回应。
  const repair = (): void => {
    current = served;
  };
  const environment = {
    fetch: vi.fn<AtlasEnvironment<Fake>['fetch']>((url) => Promise.resolve(current(url))),
    decode: vi.fn<AtlasEnvironment<Fake>['decode']>((file) => Promise.resolve({ file })),
    pixels: vi.fn<AtlasEnvironment<Fake>['pixels']>(() => Promise.resolve(sheetPixels())),
    createUrl: vi.fn<AtlasEnvironment<Fake>['createUrl']>(() => `blob:${(next += 1)}`),
    // 默认和坐标表写的一致。
    digest: vi.fn<AtlasEnvironment<Fake>['digest']>(() => Promise.resolve('x')),
    softwarePixels: vi.fn<AtlasEnvironment<Fake>['softwarePixels']>(() =>
      Promise.resolve(sheetPixels()),
    ),
  };
  const atlas = new AtlasImages<Fake>((file) => `/base/${file}`, environment);
  const load = (names: readonly string[]) => Promise.all(names.map(atlas.decode));
  return { atlas, load, environment, repair };
}

const NAMES = ['a.png', 'b.png'];
const EXACT = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' };

async function pixelsOf(image: Fake) {
  return decodePng(Buffer.from(await image.file.arrayBuffer()));
}

test('只下载坐标表和大图各一次，按表切图，解码时不让浏览器改颜色', async () => {
  const { atlas, load, environment } = setup();

  const [a, b] = await load(NAMES);

  expect(environment.fetch.mock.calls.map(([url]) => url)).toEqual([
    '/base/atlas.json',
    `/base/${HASH}`,
  ]);
  expect(environment.pixels).toHaveBeenCalledOnce();
  expect(environment.decode.mock.calls.map(([, options]) => options)).toEqual([EXACT, EXACT]);
  // b.png 在大图的 [2, 0]，宽 6 高 4；第二行第一个像素是大图的第 10 个。
  const image = await pixelsOf(b ?? { file: new Blob() });
  expect([image.width, image.height, image.data[0], image.data[6 * 4]]).toEqual([6, 4, 2, 10]);
  expect((await pixelsOf(a ?? { file: new Blob() })).height).toBe(3);
  expect(new Set(NAMES.map((name) => atlas.url(name)))).toEqual(new Set(['blob:1', 'blob:2']));
});

test('丢掉大图以后再要图会重新下载', async () => {
  const { atlas, load, environment } = setup();

  await load(NAMES);
  atlas.release();
  await load(['a.png']);

  expect(environment.fetch).toHaveBeenCalledTimes(4);
});

test.each([
  ['请求失败', () => json(manifest, 500), '/base/atlas.json — HTTP 500 application/json'],
  ['坐标表返回的是首页', home, '/base/atlas.json'],
  ['坐标表结构不对', () => json({}), '/base/atlas.json — bad manifest'],
  ['大图返回的是首页', (url: string) => (url.endsWith('.json') ? json(manifest) : home()), HASH],
  [
    '尺寸和坐标表不符',
    (url: string) => (url.endsWith('.json') ? json({ ...manifest, width: 9 }) : webp()),
    'size 8×4',
  ],
])('%s时抛错，重试能成功', async (_, respond, message) => {
  const { atlas, load, repair } = setup(respond);

  await expect(atlas.decode('a.png')).rejects.toThrow(message);
  expect(() => atlas.url('a.png')).toThrow('a.png');

  repair();
  await load(NAMES);
  expect(atlas.url('a.png')).toContain('blob:');
});

test('表里没有的名字抛错，消息写明原图名；别的图照样载入', async () => {
  const { load, environment } = setup();

  const [a, c] = await Promise.allSettled(['a.png', 'c.png'].map((name) => load([name])));

  expect(a?.status).toBe('fulfilled');
  await expect(load(['c.png'])).rejects.toThrow('c.png');
  expect(c?.status).toBe('rejected');
  expect(environment.createUrl).toHaveBeenCalledOnce();
});

test('解码失败时不记地址', async () => {
  const { atlas, environment } = setup();
  environment.decode.mockRejectedValueOnce(new Error('坏图'));

  await expect(atlas.decode('a.png')).rejects.toThrow('坏图');

  expect(environment.createUrl).not.toHaveBeenCalled();
});

test('读回的像素和坐标表的哈希不符时改用脚本解码，只警告一次', async () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  const { atlas, load, environment } = setup();
  const noisy = { ...sheetPixels(), data: new Uint8Array(8 * 4 * 4) };
  environment.pixels.mockResolvedValue(noisy);
  environment.digest.mockImplementation((data) => Promise.resolve(data === noisy.data ? 'y' : 'x'));

  await load(NAMES);
  atlas.release();
  await load(NAMES);

  expect(environment.softwarePixels).toHaveBeenCalledTimes(2);
  expect(warn).toHaveBeenCalledOnce();
});

test('脚本解出来的也不符时抛错', async () => {
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  const { atlas, environment } = setup();
  environment.digest.mockResolvedValue('y');

  await expect(atlas.decode('a.png')).rejects.toThrow('pixel mismatch');
});

test('算不了哈希的页面不核对', async () => {
  const { atlas, environment } = setup();
  environment.digest.mockResolvedValue(null);

  await atlas.decode('a.png');

  expect(environment.softwarePixels).not.toHaveBeenCalled();
});

test('请求本身抛错时也写明网址', async () => {
  const { atlas, environment } = setup();
  environment.fetch.mockRejectedValueOnce(new TypeError('Failed to fetch'));

  await expect(atlas.decode('a.png')).rejects.toThrow(
    '/base/atlas.json — TypeError: Failed to fetch',
  );
});
