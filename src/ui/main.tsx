/**
 * 页面入口：把界面挂到页面上的 #app 容器里。
 *
 * Solid 的编译由 @solidjs/vite-plugin 接管（见 vite.config.ts），运行时这里只做一次挂载。
 */
import { render } from '@solidjs/web';
import { watchPage } from '@platform/leave-page';
import App from './App';
import { onToolsAllowed, toolsAllowed } from './agent/allowed';
import { watchAgentSettings } from './agent/host';
import { registerTools } from './agent/webmcp';
import { appSettings } from './app-settings';
import { startAudio } from './audio';
import { listenToBackGesture } from './back-gesture';
import { keepForOffline } from './offline-session';
import { keepTextSharp } from './snap-text';
import { startLanguage } from './language-session';
import { holdLeaveQuestion } from './leave-site';
import { isTrial, reloadGamePage } from './trial';
import './styles.css';
import { watchDensity } from './watch-density';

const root = document.querySelector('#app');
if (!root) throw new Error('页面里找不到 #app 容器');

// 要在画任何文字之前定语言。
const search = startLanguage(window.location.search, navigator.languages);
if (search !== null) {
  const { pathname, hash } = window.location;
  window.history.replaceState(window.history.state, '', `${pathname}${search}${hash}`);
}
// 声音整个页面只接一次。要先读设置，再决定放不放。
startAudio(window, document, appSettings);
keepTextSharp();
listenToBackGesture(window);
// 要赶在打开存档以前。
holdLeaveQuestion(window);
// 屏幕密度变了按窗口大小变了处理：界面倍数、字体和文字对齐都监听 resize。
watchDensity(window, () => {
  window.dispatchEvent(new Event('resize'));
});

const dispose = render(() => <App />, root);
watchAgentSettings();
// 开关开着时注册，关掉时注销。浏览器没有 WebMCP 时什么也不做。
const syncTools = (): void => {
  const unregister = registerTools();
  if (!toolsAllowed()) {
    unregister();
  }
};
syncTools();
onToolsAllowed(syncTools);
if (isTrial) {
  // 测试局没有打开普通存档，不会由它监听离场。离开就拆掉游戏和工具，从后退缓存回来时
  // 按启动时的测试局地址重新加载，不能因途中改过地址而打开普通存档。
  watchPage(window, {
    leave: dispose,
    reload: reloadGamePage,
    visible: () => document.visibilityState === 'visible',
    nextFrame: (callback) => {
      window.requestAnimationFrame(callback);
    },
  });
} else {
  // 画面出来以后再注册 service worker。测试局不主动注册或报告语言；已生效的仍可能缓存静态资源。
  keepForOffline();
}
