// 模块在页面解析后执行。首页也用 app-settings，但只有游戏页有挂载点 #app。
// 启动时只读一次，之后改地址不能切换这一页的存档。
// 即使参数重复，只要有一项要求试用，就不要打开玩家的存档。
export const isTrial: boolean =
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).getAll('webmcp').includes('trial') &&
  document.querySelector('#app') !== null;

/**
 * 测试局网址里的 `&seed=N`：让规则代码的随机数从固定的起点开始，刷新后开出同一局，用来复现问题。
 * 只认非负整数；普通局不看它。
 */
export const trialSeed: number | null = isTrial ? seedOf(window.location.search) : null;

function seedOf(search: string): number | null {
  const text = new URLSearchParams(search).get('seed');
  return text !== null && /^\d{1,9}$/.test(text) ? Number(text) : null;
}

// 即使页面中途改过地址，应用自己发起的刷新也不能让测试局打开普通存档。
const trialEntry = isTrial ? window.location.href : null;

export function reloadGamePage(): void {
  if (trialEntry !== null) {
    window.history.replaceState(null, '', trialEntry);
    // 浏览器限制历史记录的修改时，宁可不刷新也不按改过的地址打开。
    if (window.location.href !== trialEntry) return;
  }
  window.location.reload();
}
