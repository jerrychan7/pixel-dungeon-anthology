// 这一页唯一的 AI 接入。测试局和普通局一样，开不开放只看设置里的开关。全新编写。

import { appSettings } from '../app-settings';
import { onToolsAllowed, syncToolsAllowed, toolsAllowed } from './allowed';
import { createAgentHost } from './bridge';

// 暂停状态这一页上次知道的值
let paused = false;

// 游戏菜单、挑战、设置和里面的语言列表。
const MENUS = ['WndGame', 'WndChallenges', 'WndSettings']
  .map((name) => `[data-window=${name}]`)
  .concat('.pd-languages')
  .join();

export const agentHost = createAgentHost({
  pauseStore: {
    paused: () => appSettings.agentPaused(),
    setPaused: (next) => {
      paused = next;
      appSettings.setAgentPaused(next);
    },
  },
  allowed: toolsAllowed,
  menuOpen: () => document.querySelector(MENUS) !== null,
});

/** 启动时调用一次：这一页或别的标签页改了开关、暂停时，接入跟着变。 */
export function watchAgentSettings(): void {
  paused = appSettings.agentPaused();
  onToolsAllowed(() => {
    agentHost.allowedChanged();
  });
  window.addEventListener('storage', () => {
    syncToolsAllowed();
    if (appSettings.agentPaused() !== paused) {
      paused = appSettings.agentPaused();
      agentHost.pauseChanged();
    }
  });
}
