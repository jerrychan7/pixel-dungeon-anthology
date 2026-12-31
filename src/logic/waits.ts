// 要等画面放完才能继续的规则，写法见 [要等画面放完的地方](/docs/architecture/logic-core.md#要等画面放完的地方)。

import type { CharRef, WaitId } from '@logic/GameEvent';
import { onReset } from '@logic/reset';

// 每个等待编号对应的后续规则。
const waiting = new Map<WaitId, () => void>();
// 每个角色最近一次移动的编号。
const moves = new Map<CharRef, WaitId>();
// 只增不减，清空等待表时也不从头数，所以旧画面晚交还的编号不会碰上新的。
let last: WaitId = 0;

onReset(() => {
  clearWaits();
  last = 0;
});

export function waitFor(then: () => void): WaitId {
  last += 1;
  waiting.set(last, then);
  return last;
}

// 移动不让回合停下，所以没有后续规则，只用来判断角色是不是还在移动。
export function waitForMove(char: CharRef): WaitId {
  const wait = waitFor(() => {});
  const previous = moves.get(char);
  if (previous !== undefined) {
    // 画面可能不再交还被新移动顶掉的编号。它的后续规则是空的，直接删掉。
    waiting.delete(previous);
  }
  moves.set(char, wait);
  return wait;
}

// 有没有还没放完的动画，也就是还有没有没交还的等待编号。
export function isAnimating(): boolean {
  return waiting.size > 0;
}

// 只看最近一次移动。被新的移动顶掉的旧编号交还时，不影响结果。
export function isMoving(char: CharRef): boolean {
  const wait = moves.get(char);
  return wait !== undefined && waiting.has(wait);
}

export function interruptMove(char: CharRef): void {
  const wait = moves.get(char);
  if (wait !== undefined) {
    waiting.delete(wait);
    moves.delete(char);
  }
}

// 由 GameInput.finish 调用。编号不在表里时什么也不做，所以交还两次不会出错。
export function finishWait(wait: WaitId): void {
  const then = waiting.get(wait);
  // 先删再执行：后续规则抛错时，这个编号也已经用掉了。
  waiting.delete(wait);
  then?.();
}

// 离开一层时调用，后续规则不执行。
export function clearWaits(): void {
  waiting.clear();
  moves.clear();
}
