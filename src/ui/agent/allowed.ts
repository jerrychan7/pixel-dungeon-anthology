// 「让浏览器里的 AI 查看和操作游戏」这个开关，AI 能不能用只在这里判断。
// 设置窗口改它，接 AI 的代码听它的变化。全新编写。

import { appSettings } from '../app-settings';

const listeners = new Set<(allowed: boolean) => void>();

/** 默认开；测试局只记在内存里 */
export const toolsAllowed = (): boolean => appSettings.agent();

// 这一页上次告诉监听者的值
let known = appSettings.agent();

function tell(allowed: boolean): void {
  known = allowed;
  for (const listener of listeners) {
    listener(allowed);
  }
}

export function setToolsAllowed(allowed: boolean): void {
  appSettings.setAgent(allowed);
  tell(allowed);
}

/** 别的标签页可能改了开关时调用：变了才告诉监听者 */
export function syncToolsAllowed(): void {
  const allowed = toolsAllowed();
  if (allowed !== known) {
    tell(allowed);
  }
}

/** 开关改变时调用 listener。返回撤销的办法。 */
export function onToolsAllowed(listener: (allowed: boolean) => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
