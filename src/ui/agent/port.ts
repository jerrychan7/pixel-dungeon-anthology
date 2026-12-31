// 浏览器里的 Port：按游戏帧推进，页面在后台时自己推进，回答后收起窗口，读暂停。全新编写。

import type { AgentInput, Port } from '@agent/types';
import type { QuestionId } from '@logic/GameEvent';
import type { GameInput } from '@logic/GameInput';

/** game-view.ts 要交进来的东西 */
export interface BrowserGame {
  /** guardedLogic 包过、但没有套上发现真人操作那一层的 GameInput */
  readonly input: AgentInput & Pick<GameInput, 'answer'>;
  /** 回答以后收起对应窗口 */
  readonly withdrawWindow: (question: QuestionId) => void;
  readonly frozen: () => boolean;
  /** 暂停按钮按下了没有 */
  readonly paused: () => boolean;
  /** 命令执行要动游戏（操作、回答、走帧）之前调用。被拒绝的调用不会走到这里 */
  readonly operating?: () => void;
  /** 页面在后台时怎样推进游戏。没有时后台不能推进 */
  readonly background?: Background;
}

export interface Background {
  /** 推进一帧，不画。画面已经停掉、不能推进时返回假 */
  advance(): boolean;
  /** 和页面切到后台时一样存一次档 */
  save(): void;
}

export interface BrowserPort extends Port {
  /** 每个画面帧结束时调用，让等着的 step 返回 */
  tick(): void;
  /** 一次 act 开始时调用：这以后的真人操作才算打断了它 */
  beginAct(): void;
  /** 一次 act 结束时调用：在后台推进过就存一次档 */
  endAct(): void;
  /** 界面上的真人操作调用了规则代码 */
  humanActed(): void;
  /** 离开地牢。以后 interrupted 是 human，input 什么也不做 */
  dispose(): void;
}

// 下一个任务里返回。后台标签页的定时器会被压到一秒一次，命令执行停下时可能连着等很多步，
// 所以不用 setTimeout；消息不受限制。
function nextTask(): Promise<void> {
  return new Promise((resolve) => {
    const channel = new MessageChannel();
    channel.port1.onmessage = () => {
      channel.port1.close();
      resolve();
    };
    channel.port2.postMessage(null);
  });
}

export function createBrowserPort(game: BrowserGame): BrowserPort {
  let waiting: (() => void)[] = [];
  let human = false;
  // 英雄现在做的事是不是 AI 发起的。不是的话暂停、中止时不能取消它。
  let mine = false;
  let disposed = false;
  // 后台推进时画面停掉了
  let stuck = false;
  // 上一次存档以后在后台推进过
  let advanced = false;
  let scheduled = false;

  const tick = (): void => {
    const resolvers = waiting;
    waiting = [];
    for (const resolve of resolvers) {
      resolve();
    }
  };
  const inBackground = (): boolean => document.visibilityState !== 'visible';
  const hidden = (): boolean => inBackground() && (stuck || game.background === undefined);

  // 页面在后台时没有画面帧，有 step 在等的时候自己推进一帧。没有 step 在等时一帧都不走。
  // 先让出主线程，再看页面回到前台没有：回来了就什么也不做，等的 step 由下一个画面帧放行。
  const advanceLater = (): void => {
    if (scheduled) {
      return;
    }
    scheduled = true;
    void nextTask().then(() => {
      scheduled = false;
      if (disposed || !inBackground() || waiting.length === 0) {
        return;
      }
      let moved = false;
      try {
        moved = game.background?.advance() === true;
        advanced ||= moved;
      } finally {
        stuck = !moved;
        // 这一帧里场景通常已经调用过 tick，换场景的那几帧不一定。
        tick();
      }
    });
  };
  const onVisibility = (): void => {
    if (!inBackground() || waiting.length === 0) {
      return;
    }
    if (hidden()) {
      tick();
    } else {
      advanceLater();
    }
  };
  document.addEventListener('visibilitychange', onVisibility);

  const run = (operation: () => void): void => {
    if (!disposed) {
      game.operating?.();
      mine = true;
      operation();
    }
  };

  return {
    input: {
      tapCell: (cell) => {
        run(() => {
          game.input.tapCell(cell);
        });
      },
      // 只取消 AI 发起的动作：玩家点出来的走路和休息不能替他取消。
      cancel: () => !disposed && !human && mine && game.input.cancel(),
      useItem: (item, action) => {
        run(() => {
          game.input.useItem(item, action);
        });
      },
      rest: (tillHealthy) => {
        run(() => {
          game.input.rest(tillHealthy);
        });
      },
      search: () => {
        run(() => {
          game.input.search();
        });
      },
    },
    step: () => {
      if (disposed || hidden()) {
        return nextTask();
      }
      game.operating?.();
      return new Promise((resolve) => {
        waiting.push(resolve);
        if (inBackground()) {
          advanceLater();
        }
      });
    },
    answer: (question, answer) => {
      run(() => {
        game.input.answer(question, answer);
        game.withdrawWindow(question);
      });
    },
    // 换局要换掉整个地牢画面，由活得比地牢长的那一层做，见 bridge.ts。
    start: () => Promise.resolve('unsupported'),
    resume: () => Promise.resolve('unsupported'),
    frozen: () => game.frozen(),
    // 离开地牢和切到后台时界面自己存，后台推进过的由 endAct 存。
    save: () => {},
    interrupted: () => {
      if (game.paused()) {
        return 'paused';
      }
      return human || disposed ? 'human' : null;
    },
    hidden,
    now: () => performance.now(),
    tick,
    beginAct: () => {
      human = false;
    },
    endAct: () => {
      if (advanced && !disposed) {
        advanced = false;
        game.background?.save();
      }
    },
    humanActed: () => {
      human = true;
      mine = false;
    },
    dispose: () => {
      disposed = true;
      document.removeEventListener('visibilitychange', onVisibility);
      tick();
    },
  };
}

/**
 * 给界面用的 GameInput：玩家在画面上做了会改变局面的操作时调用 acted。AI 走的是没套这一层的那份，
 * 所以不用监听原始的按键和点击。
 */
export function watchHuman(input: GameInput, acted: () => void): GameInput {
  return {
    ...input,
    tapCell: (cell) => {
      acted();
      input.tapCell(cell);
    },
    cancel: () => {
      const canceled = input.cancel();
      // 按返回键时常常没有可以取消的事，那不算操作。
      if (canceled) {
        acted();
      }
      return canceled;
    },
    answer: (question, answer) => {
      acted();
      input.answer(question, answer);
    },
    useItem: (item, action) => {
      acted();
      input.useItem(item, action);
    },
    rest: (tillHealthy) => {
      acted();
      input.rest(tillHealthy);
    },
    search: () => {
      acted();
      input.search();
    },
    resume: () => {
      acted();
      input.resume();
    },
    tapQuickslot: (slot) => {
      acted();
      input.tapQuickslot(slot);
    },
  };
}
