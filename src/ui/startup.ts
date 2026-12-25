// 启动流程：打开存档，让规则代码能用起来，载入图片。页面上显示什么由 StartupState 决定，
// 画布建好以后的部分在 [game-view.ts](/src/ui/game-view.ts)。
// 对应 [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#PixelDungeon,onCreate)里启动时做的事，但存档和图片在浏览器里要异步读，步骤是重新写的。

import { errorDetail, FAILURE, type Text } from './failure-messages';
import { UnsupportedBrowserError } from '@platform/SaveOpener';
import { SaveNewerError } from '@platform/SaveStorage';
import { NoCompressionError } from '@shared/encode-png';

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
  /** 存档是比现在的代码新的版本写的，只能刷新页面，见 NewerSave.tsx。 */
  | { readonly phase: 'newer' }
  | {
      readonly phase: 'failed';
      /** 显示时调用，取当前语言的话。 */
      readonly message: Text;
      /** 错误说明，见 errorDetail。 */
      readonly detail: Text | null;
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

export function failed(message: Text, error: unknown, retry: boolean): StartupState {
  return { phase: 'failed', message, detail: errorDetail(error), retry };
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
    if (error instanceof SaveNewerError) {
      report({ phase: 'newer' });
      return;
    }
    report(
      error instanceof UnsupportedBrowserError || error instanceof NoCompressionError
        ? failed(FAILURE.unsupported, error, false)
        : failed(FAILURE.readSaves, error, true),
    );
    return;
  }
  stop();
  if (saves === null) {
    report(failed(FAILURE.openElsewhere, null, true));
    return;
  }

  try {
    prepare(saves);
  } catch (error) {
    console.error(error);
    // 类的登记可能做了一半，在同一个页面里重做会报重复。
    report(failed(FAILURE.start, error, false));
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
    report(failed(FAILURE.images, error, true));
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
