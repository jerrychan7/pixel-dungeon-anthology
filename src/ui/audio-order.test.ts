// 单独一个文件：声音的实例整页只有一个，别的测试里建不出 AudioContext 以后这里就放不了了。

import { afterEach, expect, it, vi } from 'vitest';
import { sample, startAudio } from './audio';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it('主题曲等短声音下完或失败再下', async () => {
  vi.stubGlobal(
    'AudioContext',
    class {
      public readonly state = 'suspended';
      // 解码永远不完成：这里只看下载的先后，不放声音。
      public readonly decodeAudioData = () => new Promise(() => {});
    },
  );
  const fetched: string[] = [];
  vi.stubGlobal('fetch', (url: string) => {
    fetched.push(url);
    return Promise.resolve(new Response('x'));
  });
  let finish = () => {};
  const loading = new Promise<void>((resolve) => {
    finish = resolve;
  });
  vi.spyOn(sample, 'load').mockReturnValue(loading);
  const frames: (() => void)[] = [];
  const page = Object.assign(new EventTarget(), { visibilityState: 'visible' });
  const target = Object.assign(new EventTarget(), {
    requestAnimationFrame: (run: () => void) => frames.push(run),
    cancelAnimationFrame: () => {},
  });
  const settle = () => new Promise((resolve) => setTimeout(resolve));

  // oxlint-disable-next-line typescript/no-unsafe-type-assertion, eslint-js/no-restricted-syntax -- Node 里没有页面，只用到监听事件的部分。
  const stop = startAudio(target as unknown as Window, page as unknown as Document, {
    music: () => true,
    soundFx: () => true,
  });
  frames.shift()?.();
  frames.shift()?.();
  await settle();
  expect(fetched).toEqual([]);

  finish();
  await settle();
  expect(fetched).toEqual(['/original-assets/theme.mp3']);
  stop();
});
