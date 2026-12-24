// 启动失败比语言文件先到时：先写英文，语言到了换成这种语言。从入口打开整个应用。新写的。

import { afterAll, beforeAll, expect, test, vi } from 'vitest';

let release: () => void = () => {};
const held = new Promise<void>((resolve) => {
  release = resolve;
});
const before = window.location.href;

beforeAll(async () => {
  localStorage.clear();
  // 存档的锁被别的标签页拿着：这个结果马上就有。
  vi.spyOn(navigator.locks, 'request').mockImplementation(async (...args: unknown[]) => {
    const callback = args.at(-1);
    if (typeof callback === 'function') {
      await Reflect.apply(callback, undefined, [null]);
    }
  });
  // 语言文件拿在手里，等失败页出来以后才放行。
  const real = window.fetch.bind(window);
  vi.spyOn(window, 'fetch').mockImplementation(async (input, init) => {
    if (typeof input === 'string' && input.includes('lang/zh-Hans')) {
      await held;
    }
    return real(input, init);
  });
  window.history.replaceState(null, '', '?lang=zh-Hans');
  const root = document.createElement('div');
  root.id = 'app';
  document.body.append(root);
  await import('./main');
  // 开发服务器第一次给语言清单时要收齐全部语言的词条，要十几秒，机器忙时更久。
}, 120_000);

afterAll(() => {
  release();
  vi.restoreAllMocks();
  window.history.replaceState(null, '', before);
  localStorage.clear();
});

const shown = (selector: string): string => document.querySelector(selector)?.textContent ?? '';
const WAIT = { timeout: 15_000, interval: 50 };

test('失败页先是英文，语言文件到了以后换成选定的语言', async () => {
  await vi.waitFor(() => {
    expect(shown('.pd-startup [role="alert"]')).toContain('already open in another tab');
  }, WAIT);
  release();
  await vi.waitFor(() => {
    expect(shown('.pd-startup [role="alert"]')).toContain('另一个标签页');
    expect(shown('.pd-startup button')).toBe('重试');
  }, WAIT);
});
