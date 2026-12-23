// 离开地牢画面时先要做的事，和程序出错时停掉游戏的做法。新写的。

import { FAILURE } from './failure-messages';
import type { GameEvent } from '@logic/GameEvent';
import { Assets } from '@content/Assets';
import type { GameInput } from '@logic/GameInput';
import { playSound } from '@render/sound';
import { setGameOutput } from './game-output';
import { failed, type StartupState } from './startup';

/**
 * 换层前关掉这一层。过场淡入的时候还没有换层，这期间刷新页面或者切到后台，
 * 关掉以后又不再存档，所以先存一次。
 */
export function closeForTravel(input: Pick<GameInput, 'save' | 'closeLevel'>): void {
  input.save();
  input.closeLevel();
}

/**
 * 在护身符页选结束。这一步得到的徽章只放声音：原版把横幅加在马上被换掉的护身符页上，玩家看不到。
 * 这时没有地牢画面接事件，这里临时接一下。
 */
export function endWithAmulet(input: Pick<GameInput, 'endWithAmulet'>): void {
  setGameOutput({
    notify: (event) => {
      if (event.kind === 'badge') {
        playSound(Assets.SND_BADGE);
      }
    },
    ask: (question) => {
      throw new Error(`结束这一局时不该提问：${question.kind}。`);
    },
    withdraw: () => {},
  });
  try {
    input.endWithAmulet();
  } finally {
    setGameOutput();
  }
}

/** 记着走到地面时得到的徽章，结局页要显示它。 */
export function createSurfaceBadge() {
  let badge: string | null = null;
  return {
    /** notify 里调用 */
    handle(event: GameEvent): void {
      if (event.kind === 'badge') {
        badge = event.badge;
      }
    },
    /** 走到地面，返回这一步得到的徽章；没有得到时是 null */
    reach(input: Pick<GameInput, 'reachSurface'>): string | null {
      // 之前在地牢里得过的不算。
      badge = null;
      input.reachSurface();
      return badge;
    },
  };
}

/**
 * 页面画到一半抛错时调用。出错的内容还挂着，循环还在跑，所以把状态换成失败，让它们卸掉。
 * 画的途中不能写状态，推迟一步；卸掉以前试着存一次档。
 */
export function stopOnCrash(
  error: unknown,
  save: () => void,
  fail: (state: StartupState) => void,
): void {
  queueMicrotask(() => {
    console.error(error);
    try {
      save();
    } catch (saveError) {
      console.error(saveError);
    }
    fail(failed(FAILURE.crashed, error, false));
  });
}
