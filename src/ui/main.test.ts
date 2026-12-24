// 页面入口接上了安卓的返回手势。新写的。

import { expect, test, vi } from 'vitest';

const listenToBackGesture = vi.hoisted(() => vi.fn<() => () => void>());

vi.mock('./back-gesture', () => ({ listenToBackGesture }));
// 别的步骤换成什么也不做：这里没有页面。
vi.mock('@solidjs/web', async (original) => ({ ...(await original()), render: () => {} }));
vi.mock('./App', () => ({ default: () => null }));
vi.mock('./app-settings', () => ({ appSettings: {} }));
vi.mock('./audio', () => ({ startAudio: () => {} }));
vi.mock('./offline-session', () => ({ keepForOffline: () => {} }));
vi.mock('./language-session', () => ({ startLanguage: () => null }));
vi.mock('./leave-site', () => ({ holdLeaveQuestion: () => {} }));
vi.mock('./snap-text', () => ({ keepTextSharp: () => {} }));
vi.mock('./watch-density', () => ({ watchDensity: () => {} }));

test('打开网页时接一次返回手势', { timeout: 120_000 }, async () => {
  const window = { location: { search: '' } };
  vi.stubGlobal('window', window);
  vi.stubGlobal('document', { querySelector: () => ({}) });
  await import('./main');
  expect(listenToBackGesture).toHaveBeenCalledExactlyOnceWith(window);
  vi.unstubAllGlobals();
});
