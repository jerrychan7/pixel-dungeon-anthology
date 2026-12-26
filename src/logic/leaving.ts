// 换层的方式和参数，由要求换层的规则代码写，LevelChange.ts 读。原版写在过场页的静态字段里：
// 对应 [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#Mode,DESCEND,ASCEND,CONTINUE,RESURRECT,RETURN,FALL,NONE,mode,returnDepth,returnPos,fallIntoPit)。
// 底层文件会用到它，所以运行时只能 import outside.ts 和 reset.ts。做法见 [离开和进入一层](/docs/research/original/logic-to-view-calls.md#离开和进入一层)。

import { notify } from '@logic/outside';
import { onReset } from '@logic/reset';

// 按哪种方式换层。continue 是读档。
export type LeaveWay =
  | { readonly kind: 'descend' | 'ascend' | 'resurrect' | 'continue' }
  | { readonly kind: 'return'; readonly depth: number; readonly pos: number }
  | { readonly kind: 'fall'; readonly intoPit: boolean };

interface Change {
  readonly way: LeaveWay;
  // 已经换过层，等着 enterLevel 结算。
  readonly done: boolean;
}

// 只有一份，后写的覆盖先写的：坠落可能连着触发两次，只换一层。
let change: Change | null = null;
// 从要求离开，或者界面拆掉地牢画面，到进入下一层为止。这期间玩家的操作和回答不起作用。
let left = false;

onReset(() => {
  change = null;
  left = false;
});

// 到地面时不换层，算通关和删存档要在调用之前做完。
export function leaveLevel(to: 'descend' | 'ascend' | 'resurrect' | 'surface'): void {
  change = to === 'surface' ? null : { way: { kind: to }, done: false };
  left = true;
  notify({ kind: 'leave', to });
}

// 信标返回：回到记下的那一层、那一格。
export function leaveByReturning(depth: number, pos: number): void {
  change = { way: { kind: 'return', depth, pos }, done: false };
  left = true;
  notify({ kind: 'leave', to: 'return' });
}

// intoPit 是真时落在坑底房间，不是随机的格子。
export function leaveByFall(intoPit: boolean): void {
  change = { way: { kind: 'fall', intoPit }, done: false };
  left = true;
  notify({ kind: 'leave', to: 'fall' });
}

// 去护身符页。noText 是真时不显示那一段文字，结束以后回主菜单。存档要在调用之前做完。
export function leaveToAmulet(noText: boolean): void {
  change = null;
  left = true;
  notify({ kind: 'leave', to: 'amulet', noText });
}

export function isLeaving(): boolean {
  return left;
}

// 下面几个只给 LevelChange.ts 用。
export function markLeft(): void {
  left = true;
}

// 取出记下的换层方式。没有记下，或者已经换过，就抛错，不会再掉一层。
export function takeChange(): LeaveWay {
  if (change === null || change.done) {
    throw new Error('没有记下换层的方式，或者已经换过层了。');
  }
  return change.way;
}

// 已经换过层，等着结算。
export function markChanged(way: LeaveWay): void {
  change = { way, done: true };
  left = true;
}

// 取出等着结算的换层方式。没有时抛错。
export function takeArrival(): LeaveWay {
  if (change === null || !change.done) {
    throw new Error('没有等着结算的换层。');
  }
  return change.way;
}

export function clearChange(): void {
  change = null;
}

export function markEntered(): void {
  left = false;
}
