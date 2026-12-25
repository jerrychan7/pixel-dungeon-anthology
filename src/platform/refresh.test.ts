// 存档是新版本写的时的刷新：先让 service worker 换到最新版。新写的代码，没有对应的 Java。

import { afterEach, expect, test, vi } from 'vitest';
import {
  ACTIVATE_TIMEOUT_MS,
  reloadForNewVersion,
  type Registrations,
  UPDATE_TIMEOUT_MS,
} from './refresh';

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

class Worker extends EventTarget {
  state: ServiceWorkerState = 'installing';

  become(state: ServiceWorkerState): void {
    this.state = state;
    this.dispatchEvent(new Event('statechange'));
  }
}

function setUp(update: () => Promise<void>, found: Worker | null) {
  const reload = vi.fn();
  const registration = {
    installing: null as Worker | null,
    waiting: null,
    update: vi.fn(async () => {
      await update();
      registration.installing = found;
    }),
  };
  const container = { getRegistration: () => Promise.resolve(registration) };
  const done = reloadForNewVersion(container, reload);
  return { reload, registration, done };
}

const tick = () => new Promise((resolve) => setTimeout(resolve, 0));

test.each(['activated', 'redundant'] as const)('有新版本时等它 %s 才刷新', async (state) => {
  const worker = new Worker();
  const { reload, registration, done } = setUp(() => Promise.resolve(), worker);
  await tick();
  expect(registration.update).toHaveBeenCalledTimes(1);
  worker.become('installed');
  await tick();
  expect(reload).not.toHaveBeenCalled();
  worker.become(state);
  await done;
  expect(reload).toHaveBeenCalledTimes(1);
});

test('没有新版本：查完就刷新', async () => {
  const { reload, registration, done } = setUp(() => Promise.resolve(), null);
  await done;
  expect([registration.update.mock.calls.length, reload.mock.calls.length]).toEqual([1, 1]);
});

test('断网查不到：照样刷新', async () => {
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  const { reload, done } = setUp(() => Promise.reject(new TypeError('断网')), null);
  await done;
  expect(reload).toHaveBeenCalledTimes(1);
});

test('一直装不完：到时间照样刷新', async () => {
  vi.useFakeTimers();
  const { reload, done } = setUp(() => Promise.resolve(), new Worker());
  await vi.advanceTimersByTimeAsync(UPDATE_TIMEOUT_MS - 1);
  expect(reload).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(1);
  await done;
  expect(reload).toHaveBeenCalledTimes(1);
});

test('装得慢、装好以后又过很久才启用：两段分开计时', async () => {
  vi.useFakeTimers();
  const worker = new Worker();
  const { reload, done } = setUp(() => Promise.resolve(), worker);
  await vi.advanceTimersByTimeAsync(UPDATE_TIMEOUT_MS - 1);
  worker.become('installed');
  await vi.advanceTimersByTimeAsync(ACTIVATE_TIMEOUT_MS - 1);
  expect(reload).not.toHaveBeenCalled();
  worker.become('activated');
  await done;
  expect(reload).toHaveBeenCalledTimes(1);
});

test('装好以后一直不启用：到时间照样刷新', async () => {
  vi.useFakeTimers();
  const worker = new Worker();
  const { reload, done } = setUp(() => Promise.resolve(), worker);
  worker.state = 'installed';
  await vi.advanceTimersByTimeAsync(ACTIVATE_TIMEOUT_MS - 1);
  expect(reload).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(1);
  await done;
  expect(reload).toHaveBeenCalledTimes(1);
});

test('新版本早已装好在等着启用：等它启用', async () => {
  const worker = new Worker();
  worker.state = 'installed';
  const reload = vi.fn();
  const registration = { installing: null, waiting: worker, update: () => Promise.resolve() };
  const done = reloadForNewVersion(
    { getRegistration: () => Promise.resolve(registration) },
    reload,
  );
  await tick();
  expect(reload).not.toHaveBeenCalled();
  worker.become('activated');
  await done;
  expect(reload).toHaveBeenCalledTimes(1);
});

test('没有 service worker：直接刷新', async () => {
  const empty: Registrations = { getRegistration: () => Promise.resolve(undefined) };
  for (const container of [undefined, empty]) {
    const reload = vi.fn();
    await reloadForNewVersion(container, reload);
    expect(reload).toHaveBeenCalledTimes(1);
  }
});
