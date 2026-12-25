import { beforeEach, expect, test, vi, type Mock } from 'vitest';
import { UnsupportedBrowserError } from '@platform/SaveOpener';
import { NoCompressionError } from '@shared/encode-png';
import { SaveNewerError } from '@platform/SaveStorage';
import { createStartup, SLOW_MS, type StartupState, type StartupSteps } from './startup';

let states: StartupState[];
type Progress = (done: number, total: number) => void;

let openSaves: Mock<() => Promise<string | null>>;
let prepare: Mock<(saves: string) => void>;
let loadImages: Mock<(onProgress: Progress) => Promise<void>>;
let steps: StartupSteps<string>;

beforeEach(() => {
  states = [];
  openSaves = vi.fn(() => Promise.resolve<string | null>('saves'));
  prepare = vi.fn();
  loadImages = vi.fn((onProgress: Progress) => {
    onProgress(1, 2);
    return Promise.resolve();
  });
  steps = { openSaves, prepare, loadImages };
  vi.spyOn(console, 'error').mockImplementation(() => {});
});

const start = () => createStartup(steps, (state) => states.push(state));
const last = () => states.at(-1);

test('依次打开存档、准备、载入图片', async () => {
  await start()();

  expect(states).toEqual([
    { phase: 'opening' },
    { phase: 'loading', done: 1, total: 2 },
    { phase: 'ready' },
  ]);
  expect(prepare).toHaveBeenCalledExactlyOnceWith('saves');
});

test('另一个标签页开着时可以重试，不往下做', async () => {
  openSaves.mockResolvedValueOnce(null);
  const run = start();

  await run();

  expect(last()).toMatchObject({ phase: 'failed', retry: true });
  expect(prepare).not.toHaveBeenCalled();

  await run();
  expect(last()).toEqual({ phase: 'ready' });
});

test.each([
  ['浏览器不支持', new UnsupportedBrowserError('缺接口'), false],
  ['读入失败', new Error('磁盘坏了'), true],
])('%s', async (_, error, retry) => {
  openSaves.mockRejectedValueOnce(error);

  await start()();

  expect(last()).toMatchObject({ phase: 'failed', retry });
  const state = last();
  const detail = state?.phase === 'failed' ? state.detail : null;
  // 浏览器缺接口时说明换成当前语言的话，别的错误照原样显示。
  // 认得出的错误各说各的，别的只说去控制台看，原样消息不上界面。
  const wanted = error instanceof UnsupportedBrowserError ? 'navigator.locks' : 'browser console';
  expect(detail?.()).toContain(wanted);
});

test('准备失败时不能重试', async () => {
  prepare.mockImplementationOnce(() => {
    throw new Error('漏登记');
  });

  await start()();

  expect(last()).toMatchObject({ phase: 'failed', retry: false });
  expect(loadImages).not.toHaveBeenCalled();
});

test('图片失败后重试，不重复准备', async () => {
  loadImages.mockRejectedValueOnce(new Error('404'));
  const run = start();

  await run();
  expect(last()).toMatchObject({ phase: 'failed', retry: true });

  await run();
  expect(last()).toEqual({ phase: 'ready' });
  expect(prepare).toHaveBeenCalledOnce();
});

test('正在启动时再调用什么也不做', async () => {
  const run = start();

  await Promise.all([run(), run()]);

  expect(openSaves).toHaveBeenCalledOnce();
});

test('很久没有结果时提示，不另开一次读取，有结果以后照常往下', async () => {
  vi.useFakeTimers();
  const opened = Promise.withResolvers<string | null>();
  openSaves.mockReturnValueOnce(opened.promise);
  const loaded = Promise.withResolvers<undefined>();
  loadImages.mockImplementationOnce((onProgress) => {
    onProgress(0, 2);
    return loaded.promise;
  });
  const run = start();
  const done = run();

  await vi.advanceTimersByTimeAsync(SLOW_MS);
  expect(last()).toEqual({ phase: 'opening', slow: true });
  await run();
  expect(openSaves).toHaveBeenCalledOnce();

  opened.resolve('saves');
  await vi.advanceTimersByTimeAsync(SLOW_MS - 1);
  expect(last()).toEqual({ phase: 'loading', done: 0, total: 2 });
  await vi.advanceTimersByTimeAsync(1);
  expect(last()).toEqual({ phase: 'loading', done: 0, total: 2, slow: true });

  loaded.resolve(undefined);
  await done;
  expect(last()).toEqual({ phase: 'ready' });
  expect(vi.getTimerCount()).toBe(0);
  vi.useRealTimers();
});

test('浏览器没有 CompressionStream 时归到浏览器不支持，不能重试', async () => {
  openSaves.mockRejectedValueOnce(new NoCompressionError('缺接口'));

  await start()();

  const state = last();
  expect(state).toMatchObject({ phase: 'failed', retry: false });
  expect(state?.phase === 'failed' ? state.message() : '').toContain("can't run");
  expect(state?.phase === 'failed' ? state.detail?.() : '').toContain('too old');
  expect(loadImages).not.toHaveBeenCalled();
});

test('存档是新版本写的：停在单独的一步，不准备、不载图片', async () => {
  const prepare = vi.fn();
  const loadImages = vi.fn(() => Promise.resolve());
  const states: StartupState[] = [];
  await createStartup(
    {
      openSaves: () => Promise.reject(new SaveNewerError('新')),
      prepare,
      loadImages,
    },
    (state) => states.push(state),
  )();
  expect(states.at(-1)).toEqual({ phase: 'newer' });
  expect([prepare.mock.calls.length, loadImages.mock.calls.length]).toEqual([0, 0]);
});
