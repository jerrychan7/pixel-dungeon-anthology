import { afterEach, expect, test, vi } from 'vitest';
import { browserAtlas } from './browser-images';

/** 记下开着几个 WebGL 上下文、几张解码出来的图没有关。 */
function fakeBrowser(fail: 'decode' | 'context' | 'upload' | 'error' | null) {
  const open = { contexts: 0, created: 0, images: 0 };
  vi.stubGlobal('createImageBitmap', () => {
    if (fail === 'decode') {
      return Promise.reject(new Error('坏图'));
    }
    open.images += 1;
    return Promise.resolve({
      width: 2,
      height: 1,
      close: () => {
        open.images -= 1;
      },
    });
  });
  const gl = {
    NO_ERROR: 0,
    createTexture: () => ({}),
    bindTexture: () => {},
    texImage2D: () => {
      if (fail === 'upload') {
        throw new Error('传不进贴图');
      }
    },
    createFramebuffer: () => ({}),
    bindFramebuffer: () => {},
    framebufferTexture2D: () => {},
    readPixels: () => {},
    getError: () => (fail === 'error' ? 1282 : 0),
    getExtension: () => ({
      loseContext: () => {
        open.contexts -= 1;
      },
    }),
  };
  vi.stubGlobal(
    'OffscreenCanvas',
    class {
      getContext() {
        if (fail === 'context') {
          return null;
        }
        open.contexts += 1;
        open.created += 1;
        return gl;
      }
    },
  );
  return open;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

test('读完像素以后不留上下文和解码出的图', async () => {
  const open = fakeBrowser(null);

  await expect(browserAtlas.pixels(new Blob())).resolves.toMatchObject({ width: 2, height: 1 });

  expect(open).toEqual({ contexts: 0, created: 1, images: 0 });
});

test.each(['decode', 'context', 'upload', 'error'] as const)(
  '%s 这一步失败时连续重试不积下上下文和图',
  async (fail) => {
    const open = fakeBrowser(fail);

    for (let i = 0; i < 20; i += 1) {
      await expect(browserAtlas.pixels(new Blob())).rejects.toThrow();
    }

    expect([open.contexts, open.images]).toEqual([0, 0]);
    // 解码和开上下文失败时一个上下文都没有建出来。
    expect(open.created).toBe(fail === 'decode' || fail === 'context' ? 0 : 20);
  },
);
