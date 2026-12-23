// 现在点地牢的一格算什么：逻辑在问格子、界面正在查看，还是照常走动。两种不会同时成立。
// 对应 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#selectCell,cancelCellSelector,show,ready)、
// 对应 [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#informer)。
// 对应 [CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#listener,Listener,onSelect,prompt)。

import type { QuestionId } from '@logic/GameEvent';
import type { GameInput } from '@logic/GameInput';

const EXAMINE_PROMPT = 'Select a cell to examine';

export function createCellSelection(
  input: Pick<GameInput, 'answer' | 'cancel'>,
  /** 英雄准备好没有。原版用它决定 CellSelector 能不能用（enabled）。 */
  ready: () => boolean,
) {
  const listeners = new Set<(prompt: string | null) => void>();
  let asked: { readonly id: QuestionId; readonly prompt: string } | null = null;
  let examining = false;

  const prompt = (): string | null => asked?.prompt ?? (examining ? EXAMINE_PROMPT : null);

  const set = (question: typeof asked, examine: boolean): void => {
    asked = question;
    examining = examine;
    for (const listener of listeners) {
      listener(prompt());
    }
  };

  /** 打开窗口以前调用：正在问的格子回答「没选」，正在查看就结束。notify 途中不能调。 */
  const drop = (): void => {
    const question = asked;
    set(null, false);
    if (question !== null) {
      input.answer(question.id, null);
    }
  };

  const stopExamine = (): boolean => {
    if (!examining) {
      return false;
    }
    set(asked, false);
    return true;
  };

  const subscribe = (listener: (prompt: string | null) => void): (() => void) => {
    listeners.add(listener);
    listener(prompt());
    return () => {
      listeners.delete(listener);
    };
  };

  const examine = (): void => {
    drop();
    set(null, true);
  };

  // 查看途中英雄没准备好（休息、走长路、已死）时，结束查看以外还要取消英雄正在做的事，
  // 和原版 CellSelector.select 在 enabled 为假时一样。返回有没有做了什么。
  const back = (): boolean => {
    if (!stopExamine()) {
      return input.cancel();
    }
    if (!ready()) {
      input.cancel();
    }
    return true;
  };

  return {
    drop,
    stopExamine,
    subscribe,
    examine,
    /** 返回键。返回假表示没有可以取消的事。 */
    back,
    /** 提示条的关闭按钮。 */
    close: (): void => {
      back();
    },

    /** 收到任何问题都结束查看。 */
    question(): void {
      stopExamine();
    },

    ask(id: QuestionId, text: string): void {
      set({ id, prompt: text }, false);
    },

    /** 收回的不是正在问的格子时返回假。 */
    withdraw(id: QuestionId): boolean {
      if (asked?.id !== id) {
        return false;
      }
      set(null, examining);
      return true;
    },

    /** 全部结束，不回答。 */
    clear(): void {
      set(null, false);
    },

    /** 点到了一格，-1 是地图外。返回这一格用来做什么。 */
    pick(cell: number): 'examine' | 'cancelled' | 'answered' | 'none' {
      if (examining) {
        set(null, false);
        if (!ready()) {
          input.cancel();
          return 'cancelled';
        }
        return 'examine';
      }
      if (asked === null) {
        return 'none';
      }
      const { id } = asked;
      set(null, false);
      input.answer(id, cell === -1 ? null : { cell });
      return 'answered';
    },
  };
}
