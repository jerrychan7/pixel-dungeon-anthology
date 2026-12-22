import { expect, test, vi } from 'vitest';
import { decodeImage, type DecodeEnvironment } from './browser-images';

function environment(response: Response) {
  const bitmap = { width: 1, height: 1, close: () => {} };
  return {
    bitmap,
    fetch: vi.fn<DecodeEnvironment['fetch']>(() => Promise.resolve(response)),
    createImageBitmap: vi.fn<DecodeEnvironment['createImageBitmap']>(() => Promise.resolve(bitmap)),
  };
}

test('解码时不让浏览器改颜色', async () => {
  const env = environment(new Response('x', { headers: { 'Content-Type': 'image/png' } }));

  await expect(decodeImage('a.png', env)).resolves.toBe(env.bitmap);

  expect(env.createImageBitmap.mock.calls[0]?.[1]).toEqual({
    premultiplyAlpha: 'none',
    colorSpaceConversion: 'none',
  });
});

test.each([
  ['状态不是成功', new Response('', { status: 404, headers: { 'Content-Type': 'image/png' } })],
  ['返回的是首页', new Response('<html>', { headers: { 'Content-Type': 'text/html' } })],
])('%s时抛错，不解码', async (_, response) => {
  const env = environment(response);

  await expect(decodeImage('a.png', env)).rejects.toThrow('a.png');

  expect(env.createImageBitmap).not.toHaveBeenCalled();
});
