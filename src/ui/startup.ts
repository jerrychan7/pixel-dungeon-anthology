// 启动流程：打开存档，让规则代码能用起来，载入图片。页面上显示什么由 StartupState 决定，
// 画布建好以后的部分在 [game-view.ts](/src/ui/game-view.ts)。
// 对应原版的 [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#PixelDungeon,onCreate)
// 里启动时做的事，但存档和图片在浏览器里要异步读，步骤是重新写的。

import { UnsupportedBrowserError } from '@platform/SaveOpener';

/** 这么久没有进展就提示玩家。 */
export const SLOW_MS = 10_000;

// slow 是真时，这一步很久没有进展。读取还在进行，不另开一次。
export type StartupState =
  | { readonly phase: 'opening'; readonly slow?: true }
  | {
      readonly phase: 'loading';
      readonly done: number;
      readonly total: number;
      readonly slow?: true;
    }
  | { readonly phase: 'ready' }
  | {
      readonly phase: 'failed';
      readonly message: string;
      /** 错误本身的消息。 */
      readonly detail: string | null;
      /** 能不能点「重试」。 */
      readonly retry: boolean;
    };

export interface StartupSteps<S> {
  /** 返回 null 表示游戏已经在另一个标签页里打开。 */
  openSaves(): Promise<S | null>;
  /** 成功一次以后不再调用。 */
  prepare(saves: S): void;
  loadImages(onProgress: (done: number, total: number) => void): Promise<void>;
}

export function failed(message: string, error: unknown, retry: boolean): StartupState {
  const detail = error instanceof Error ? error.message : null;
  return { phase: 'failed', message, detail, retry };
}

// 报告 state；过了 SLOW_MS 还没有下一次调用 progress 或者 stop，就再报告一次带 slow 的。
function watch(report: (state: StartupState) => void) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const stop = (): void => {
    clearTimeout(timer);
  };
  const progress = (state: StartupState): void => {
    stop();
    report(state);
    if (state.phase === 'opening' || state.phase === 'loading') {
      timer = setTimeout(() => {
        report({ ...state, slow: true });
      }, SLOW_MS);
    }
  };
  return { progress, stop };
}

async function run<S>(
  steps: StartupSteps<S>,
  prepare: (saves: S) => void,
  report: (state: StartupState) => void,
): Promise<void> {
  const { progress, stop } = watch(report);
  progress({ phase: 'opening' });
  let saves: S | null;
  try {
    saves = await steps.openSaves();
  } catch (error) {
    stop();
    report(
      error instanceof UnsupportedBrowserError
        ? failed('这个浏览器玩不了。', error, false)
        : failed('读存档失败。', error, true),
    );
    return;
  }
  stop();
  if (saves === null) {
    report(failed('游戏已经在另一个标签页里打开。关掉那一个，再点重试。', null, true));
    return;
  }

  try {
    prepare(saves);
  } catch (error) {
    console.error(error);
    // 类的登记可能做了一半，在同一个页面里重做会报重复。
    report(failed('游戏启动失败，请刷新页面。', error, false));
    return;
  }

  try {
    await steps.loadImages((done, total) => {
      progress({ phase: 'loading', done, total });
    });
    stop();
  } catch (error) {
    stop();
    console.error(error);
    report(failed('图片没有载入成功。', error, true));
    return;
  }
  report({ phase: 'ready' });
}

/** 返回开始启动的函数，失败以后再调用一次就是重试。正在进行时再调用什么也不做。 */
export function createStartup<S>(
  steps: StartupSteps<S>,
  report: (state: StartupState) => void,
): () => Promise<void> {
  let running = false;
  let prepared = false;

  const prepare = (saves: S): void => {
    if (!prepared) {
      steps.prepare(saves);
      prepared = true;
    }
  };

  return async () => {
    if (running) {
      return;
    }
    running = true;
    try {
      await run(steps, prepare, report);
    } finally {
      running = false;
    }
  };
}
