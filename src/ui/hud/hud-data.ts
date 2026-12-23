// 界面件的排版数据和挑选规则，都是纯函数。
// 对应 [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#update)、
// 对应 [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#update:143-159)、
// 对应 [AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#checkEnemies)、
// 对应 [Compass.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Compass.java#update)、
// 对应 [HeroSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/HeroSprite.java#avatar)。
// 对应 [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#lastEnabled)。

import type { BuffView, EnemyView } from '@logic/queries/hud';
import type { CharRef } from '@logic/GameEvent';

export type Portrait = 'normal' | 'bleeding' | 'dead';

export function portrait(hp: number, ht: number): Portrait {
  const health = hp / ht;
  if (health === 0) {
    return 'dead';
  }
  return health < 0.25 ? 'bleeding' : 'normal';
}

export function ratio(value: number, max: number): number {
  return max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
}

const FRAME_WIDTH = 12;
const FRAME_HEIGHT = 15;

/** 头像在职业图片里的位置：每个护甲阶数一行，取第二帧。 */
export function avatarFrame(tier: number) {
  return { x: FRAME_WIDTH, y: FRAME_HEIGHT * tier, width: FRAME_WIDTH, height: FRAME_HEIGHT };
}

/** 工具栏哪些能点：英雄没准备好时都不能点；死了以后只有背包能点。 */
export function toolsEnabled(ready: boolean, alive: boolean) {
  return { actions: ready && alive, inventory: ready || !alive };
}

/** 原来的目标还在就不变，不在就随机挑一个，没有就是 null。random 返回 [0, 1)。 */
export function pickTarget(
  previous: CharRef | null,
  candidates: readonly EnemyView[],
  random: () => number,
): EnemyView | null {
  const kept = candidates.find((enemy) => enemy.char === previous);
  if (kept !== undefined) {
    return kept;
  }
  return candidates[Math.floor(random() * candidates.length)] ?? null;
}

/** 指南针从镜头中心指向出口转的角度，单位是度，正上方是 0，顺时针。 */
export function compassAngle(
  camera: { readonly x: number; readonly y: number },
  exit: { readonly x: number; readonly y: number },
): number {
  return (Math.atan2(exit.x - camera.x, camera.y - exit.y) * 180) / Math.PI;
}

export interface BuffSlot {
  readonly index: number;
  readonly buff: BuffView;
}

/** 这次消失了的图标和它原来的位置。两个状态共用图标时只记一个，照原版。 */
export function fadedBuffs(previous: readonly BuffView[], next: readonly BuffView[]): BuffSlot[] {
  const last = new Map<number, BuffSlot>();
  previous.forEach((buff, index) => {
    last.set(buff.icon, { index, buff });
  });
  return [...last.values()].filter((slot) => next.every((buff) => buff.icon !== slot.buff.icon));
}

/**
 * 工具按钮和快捷栏格子的长按，返回有没有处理。不能点时原版的按钮收不到触摸，
 * 所以什么也不做，也不算处理过（处理过会震动）。
 */
export function longPressUnlessDisabled(disabled: boolean, run: () => void): boolean {
  if (disabled) {
    return false;
  }
  run();
  return true;
}
