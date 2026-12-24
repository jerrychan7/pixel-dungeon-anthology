// App.tsx 交给启动流程的几个步骤：这里拿到以后直接调用。载字体要等语言定下来，按定下来的语言载；
// 打开存档以前要检查浏览器。新写的。

import { expect, test, vi } from 'vitest';
import { NoCompressionError } from '@shared/encode-png';
import { Signal } from '@shared/Signal';
import type { StartupSteps } from './startup';

const mocks = vi.hoisted(() => {
  let settle: (code: string) => void = () => {};
  const ready = new Promise<string>((resolve) => {
    settle = resolve;
  });
  const steps: StartupSteps<unknown>[] = [];
  const images = Promise.withResolvers<undefined>();
  return {
    images,
    ready,
    settle: (code: string) => {
      settle(code);
    },
    steps,
    openBrowserSaves: vi.fn(() => Promise.resolve(null)),
    loadUiFonts: vi.fn(() => () => Promise.resolve()),
    setSaveFlush: vi.fn(),
  };
});

vi.mock('./startup', () => ({
  // 拿到步骤就停下：这里没有页面，不能接着画。
  createStartup: (steps: StartupSteps<unknown>) => {
    mocks.steps.push(steps);
    throw new Error('stop');
  },
  failed: () => null,
}));
vi.mock('@platform/browser-saves', () => ({ openBrowserSaves: mocks.openBrowserSaves }));
vi.mock('./language-session', () => ({
  languageReady: () => mocks.ready,
  setSaveFlush: () => {},
}));
vi.mock('./language-failure', () => ({
  createLanguageFailure: () => ({ load: () => Promise.resolve() }),
}));
vi.mock('./save-wait', () => ({ setSaveFlush: mocks.setSaveFlush }));
vi.mock('./prepare-logic', () => ({ prepareLogic: () => {} }));
vi.mock('./load-fonts', () => ({ loadUiFonts: mocks.loadUiFonts }));
vi.mock('./widgets/chrome', () => ({ installChrome: () => Promise.resolve() }));
vi.mock('./pages/DungeonPage', () => ({ DungeonPage: () => null }));
vi.mock('./pages/StoryPages', () => ({ StoryPages: () => null }));
vi.mock('./BottomNotices', () => ({ BottomNotices: () => null }));
vi.mock('@render/textures/ImageStore', () => ({
  ImageLoadError: class extends Error {},
  ImageStore: class {
    load(): Promise<void> {
      return mocks.images.promise;
    }
  },
}));

// 第一次引入整个 App 要转换很多模块，机器忙时超过默认时限。
test('语言定下来就载字体，按定下来的语言载，不等图片', { timeout: 120_000 }, async () => {
  // 有的页面模块一载入就建画布。
  vi.stubGlobal('document', { fonts: {}, createElement: () => ({ setAttribute: () => {} }) });
  vi.stubGlobal('FontFace', class {});
  const { default: App } = await import('./App');
  expect(() => App()).toThrow('stop');
  const loading = mocks.steps[0]?.loadImages(() => {});
  expect(loading).toBeDefined();
  await new Promise((resolve) => setTimeout(resolve, 0));
  expect(mocks.loadUiFonts).not.toHaveBeenCalled();
  mocks.settle('ja');
  await new Promise((resolve) => setTimeout(resolve, 0));
  // 图片还没下完，字体已经开始了。
  expect(mocks.loadUiFonts).toHaveBeenCalledOnce();
  expect(JSON.stringify(mocks.loadUiFonts.mock.calls[0])).toContain('"code":"ja"');
  mocks.images.resolve(undefined);
  await loading;
  // 图片重试时不再下一遍字体。
  await mocks.steps[0]?.loadImages(() => {});
  expect(mocks.loadUiFonts).toHaveBeenCalledOnce();
  vi.unstubAllGlobals();
});

test('打开存档以后登记怎样等它写完、从哪里得知写完了', () => {
  const unwritten = new Signal<boolean>();
  const flush = vi.fn(() => Promise.resolve());
  const saves = { failure: new Signal<Error | null>(), unwritten, flush };
  mocks.steps[0]?.prepare(saves);

  expect(mocks.setSaveFlush).toHaveBeenCalledExactlyOnceWith(expect.any(Function), unwritten);
});

test('没有 CompressionStream 时打开存档这一步就抛错，不碰存档', async () => {
  vi.stubGlobal('CompressionStream', undefined);

  await expect(mocks.steps[0]?.openSaves()).rejects.toBeInstanceOf(NoCompressionError);

  expect(mocks.openBrowserSaves).not.toHaveBeenCalled();
  vi.unstubAllGlobals();
});
