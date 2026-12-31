import { afterEach, beforeEach, expect, test, vi } from 'vitest';

let page: EventTarget & { visibilityState: string };

beforeEach(() => {
  vi.resetModules();
  page = Object.assign(new EventTarget(), { visibilityState: 'visible' });
  vi.stubGlobal('document', page);
});
afterEach(() => {
  vi.unstubAllGlobals();
});

const hide = (): void => {
  page.visibilityState = 'hidden';
  page.dispatchEvent(new Event('visibilitychange'));
};

const forever = () => new Promise<void>(() => {});

test('AI 没用过时，页面在后台照样等，和以前一样', async () => {
  const { unlessBackground } = await import('./background');
  hide();
  const wait = vi.fn<() => Promise<void>>(forever);
  let done = false;
  void unlessBackground(wait).then(() => {
    done = true;
  });
  await new Promise((resolve) => setTimeout(resolve, 5));
  expect(wait).toHaveBeenCalled();
  expect(done).toBe(false);
});

test('AI 用过以后：在后台不等，等到一半转后台也返回', async () => {
  const { agentActing, unlessBackground } = await import('./background');
  agentActing();
  const half = unlessBackground(forever);
  hide();
  await half;
  const wait = vi.fn<() => Promise<void>>(forever);
  await unlessBackground(wait);
  expect(wait).not.toHaveBeenCalled();
});

test('过场页已经在后台等着时 AI 才第一次调用，也返回', async () => {
  const { agentActing, unlessBackground } = await import('./background');
  hide();
  const waiting = unlessBackground(forever);
  agentActing();
  await waiting;
});

test('没用过 AI 时不在页面上登记监听；开关关掉以后撤掉', async () => {
  const added = vi.spyOn(page, 'addEventListener');
  const removed = vi.spyOn(page, 'removeEventListener');
  const { agentActing, agentGone, unlessBackground } = await import('./background');
  await unlessBackground(() => Promise.resolve());
  expect(added).not.toHaveBeenCalled();
  agentActing();
  agentGone();
  expect(removed).toHaveBeenCalledTimes(1);
});
