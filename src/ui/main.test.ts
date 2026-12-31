// 页面入口接上了安卓的返回手势和拦浏览器问话的监听。新写的。

import { expect, test, vi } from 'vitest';

const listenToBackGesture = vi.hoisted(() => vi.fn<() => () => void>());
const holdLeaveQuestion = vi.hoisted(() => vi.fn<(page: unknown) => void>());
const render = vi.hoisted(() => vi.fn());

vi.mock('./back-gesture', () => ({ listenToBackGesture }));
// 别的步骤换成什么也不做：这里没有页面。
vi.mock('@solidjs/web', async (original) => ({ ...(await original()), render }));
vi.mock('./App', () => ({ default: () => null }));
// 入口只问开关和暂停状态。
vi.mock('./app-settings', () => ({
  appSettings: { agent: () => true, agentPaused: () => false },
}));
vi.mock('./audio', () => ({ startAudio: () => {} }));
vi.mock('./offline-session', () => ({ keepForOffline: () => {} }));
vi.mock('./language-session', () => ({ startLanguage: () => null }));
vi.mock('./leave-site', () => ({ holdLeaveQuestion }));
vi.mock('./snap-text', () => ({ keepTextSharp: () => {} }));
vi.mock('./watch-density', () => ({ watchDensity: () => {} }));

test(
  '打开网页时接一次返回手势，并在画页面以前登记拦浏览器问话的监听',
  { timeout: 120_000 },
  async () => {
    const window = { location: { search: '' }, addEventListener: () => {} };
    vi.stubGlobal('window', window);
    vi.stubGlobal('document', { querySelector: () => ({}) });
    await import('./main');
    expect(listenToBackGesture).toHaveBeenCalledExactlyOnceWith(window);
    // 存档在画出页面以后才打开，浏览器问话的监听要排在存档的那个前面。
    expect(holdLeaveQuestion).toHaveBeenCalledExactlyOnceWith(window);
    expect(holdLeaveQuestion).toHaveBeenCalledBefore(render);
    vi.unstubAllGlobals();
  },
);
