// 页面在后台时的过场页要不要等。页面在后台时浏览器不给画面帧，CSS 动画也不走，AI 让游戏换层、
// 开局或读档时，过场页要是照常等淡入淡出就停住了。全新编写。
//
// 只有这一页被 AI 调用过 act 以后才跳过。没用过 AI 的玩家切到后台时，过场页停着等他回来，和以前一样。

let used = false;
// 正在等动画或画面帧的过场页。
const pending = new Set<() => void>();

// 页面在后台并且 AI 用过时，让正在等的过场页不再等。
function release(): void {
  if (used && document.visibilityState !== 'visible') {
    for (const skip of pending) {
      skip();
    }
  }
}

/** AI 调用 act 时调用 */
export function agentActing(): void {
  if (!used) {
    used = true;
    document.addEventListener('visibilitychange', release);
  }
  release();
}

/** 开关关掉时调用：回到没用过 AI 的样子 */
export function agentGone(): void {
  used = false;
  document.removeEventListener('visibilitychange', release);
}

/**
 * 等 wait 给出的动画或画面帧。页面在后台并且 AI 用过时马上返回，wait 不调用；
 * 等到一半变成这样时也马上返回。
 */
export async function unlessBackground(wait: () => Promise<unknown>): Promise<void> {
  if (used && document.visibilityState !== 'visible') {
    return;
  }
  let skip = (): void => {};
  const skipped = new Promise<void>((resolve) => {
    skip = resolve;
  });
  pending.add(skip);
  try {
    await Promise.race([wait(), skipped]);
  } finally {
    pending.delete(skip);
  }
}
