// 曲子和声音包下载的先后。单独一个文件：声音的实例整页只有一个，别的测试里建不出 AudioContext
// 以后这里就放不了了；这里每个用例重新载入一次模块。

import { afterEach, beforeEach, expect, it, vi } from 'vitest';

beforeEach(() => {
  vi.resetModules();
  vi.useFakeTimers();
  vi.spyOn(console, 'warn').mockImplementation(() => {});
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

async function start(soundFx: boolean) {
  vi.stubGlobal(
    'AudioContext',
    class {
      public readonly state = 'suspended';
      // 解码永远不完成：这里只看下载的先后，曲子也不能等解码。
      public readonly decodeAudioData = () => new Promise(() => {});
    },
  );
  const fetched: string[] = [];
  // 声音包的应答由用例决定什么时候结束；曲子的应答马上给。
  let pack: ReadableStreamDefaultController<Uint8Array> | undefined;
  vi.stubGlobal('fetch', (url: string) => {
    // 网址里带内容哈希，比较时去掉。
    const name = url.slice(url.lastIndexOf('/') + 1).replace(/\.[0-9a-f]{10}(?=\.)/, '');
    fetched.push(name);
    const body =
      name === 'sounds.pack'
        ? new ReadableStream<Uint8Array>({
            start(controller) {
              pack = controller;
            },
          })
        : 'x';
    return Promise.resolve(new Response(body));
  });
  const audio = await import('./audio');
  const frames: (() => void)[] = [];
  const page = Object.assign(new EventTarget(), { visibilityState: 'visible' });
  const target = Object.assign(new EventTarget(), {
    requestAnimationFrame: (run: () => void) => frames.push(run),
    cancelAnimationFrame: () => {},
  });
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion, eslint-js/no-restricted-syntax -- Node 里没有页面，只用到监听事件的部分。
  const stop = audio.startAudio(target as unknown as Window, page as unknown as Document, {
    music: () => true,
    soundFx: () => soundFx,
  });
  const run = async () => {
    for (let frame = frames.shift(); frame !== undefined; frame = frames.shift()) {
      frame();
    }
    await vi.advanceTimersByTimeAsync(0);
  };
  await run();
  // 空的位置表：一个下完了的声音包。
  const finishPack = async () => {
    pack?.enqueue(new Uint8Array([2, 0, 0, 0, 0x5b, 0x5d]));
    pack?.close();
    await vi.advanceTimersByTimeAsync(0);
  };
  return { ...audio, fetched, finishPack, stop };
}

it('主题曲等声音包下完，不等解码', async () => {
  const { fetched, finishPack, stop } = await start(true);
  expect(fetched).toEqual(['sounds.pack']);
  await finishPack();
  expect(fetched).toEqual(['sounds.pack', 'theme.mp3']);
  stop();
});

it('声音包一直下不完时，主题曲等够 8 秒就下', async () => {
  const { fetched, stop } = await start(true);
  await vi.advanceTimersByTimeAsync(7999);
  expect(fetched).toEqual(['sounds.pack']);
  await vi.advanceTimersByTimeAsync(1);
  expect(fetched).toEqual(['sounds.pack', 'theme.mp3']);
  stop();
});

it('音效关着时主题曲马上下', async () => {
  const { fetched, stop } = await start(false);
  expect(fetched).toEqual(['theme.mp3']);
  stop();
});

it('等的时候关掉音效，主题曲马上下', async () => {
  const { fetched, setSoundEffects, stop } = await start(true);
  setSoundEffects(false);
  await vi.advanceTimersByTimeAsync(0);
  expect(fetched).toEqual(['sounds.pack', 'theme.mp3']);
  stop();
});

it('等的时候换场景，只下现在这一首，换回来也只下一次', async () => {
  const { fetched, finishPack, playSceneMusic, stop } = await start(true);
  playSceneMusic('game');
  playSceneMusic('title');
  playSceneMusic('game');
  await finishPack();
  expect(fetched).toEqual(['sounds.pack', 'game.mp3']);
  stop();
});

it('中途打开音效后换的曲子排在声音包后面', async () => {
  const { fetched, finishPack, playSceneMusic, setSoundEffects, stop } = await start(false);
  setSoundEffects(true);
  playSceneMusic('game');
  await vi.advanceTimersByTimeAsync(0);
  expect(fetched).toEqual(['theme.mp3', 'sounds.pack']);
  await finishPack();
  expect(fetched).toEqual(['theme.mp3', 'sounds.pack', 'game.mp3']);
  stop();
});
