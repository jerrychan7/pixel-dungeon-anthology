import { describe, expect, test, vi } from 'vitest';
import { keepUrl } from './keep-url';

const environment = (bitmap: () => Promise<ImageBitmap>) => ({
  fetch: vi.fn<(url: string) => Promise<Response>>(),
  createImageBitmap: bitmap,
});

// oxlint-disable-next-line typescript/consistent-type-assertions, typescript/no-unsafe-type-assertion -- 测试不读它的内容
const bitmap = {} as ImageBitmap;

describe('记下图片地址', () => {
  test('解码成功以后记下', async () => {
    const createUrl = vi.fn(() => 'blob:1');
    const keep = vi.fn();
    const decoder = keepUrl(
      environment(() => Promise.resolve(bitmap)),
      createUrl,
      keep,
    );
    await decoder.createImageBitmap(new Blob(), {});
    expect(keep).toHaveBeenCalledWith('blob:1');
  });

  test('解码失败时不建地址', async () => {
    const createUrl = vi.fn(() => 'blob:1');
    const decoder = keepUrl(
      environment(() => Promise.reject(new Error('坏图'))),
      createUrl,
      vi.fn(),
    );
    await expect(decoder.createImageBitmap(new Blob(), {})).rejects.toThrow('坏图');
    expect(createUrl).not.toHaveBeenCalled();
  });
});
