// 把清单里的每一屏在当前项目定的屏幕上、每种语言下摆出来，跑一组检查。新写的。
// 哪种屏幕由 scripts/lib/test-projects.ts 的测试项目给，每种屏幕一个项目，几个项目同时跑。

import { expect, inject, test } from 'vitest';
import type { Problem } from './checks';
import { cleanUp, COMPLETE_LANGUAGES, RTL_LANGUAGES, type TestedLanguage } from './env';
import { exceptionsFor } from './exceptions';
import { COMPONENTS } from './components';
import { boxes, UNWRAPPED_NOTICES, unmirrored } from './mirror';
import { SCREENS } from './screens';
import { sizeName, type Viewport } from './viewports';

declare module 'vitest' {
  interface ProvidedContext {
    viewport: Viewport;
  }
}

// 一个用例把所有屏摆一遍，机器忙的时候超过默认的时限。
const TIMEOUT = 60_000;

// 超时的用例函数不会自己停下，要等它摆完手上这一屏。下一个用例先等它真正结束，免得两个用例一起
// 往页面里摆东西，报出一堆假问题。
let running: Promise<unknown> = Promise.resolve();
function afterPrevious<T>(run: () => Promise<T>): Promise<T> {
  const mine = running.then(run);
  running = mine.catch(() => {});
  return mine;
}

/** 在一种屏幕、一种语言下把清单里的每一屏摆一遍，返回查出的问题。signal 中断后不再摆。 */
async function showScreens(
  viewport: Viewport,
  code: TestedLanguage,
  check: () => Problem[],
  signal: AbortSignal,
): Promise<string[]> {
  // 写成函数调用：直接读 signal.aborted 会被当成进了循环以后一直不变。
  const aborted = (): boolean => signal.aborted;
  const found: string[] = [];
  const exceptions = exceptionsFor(sizeName(viewport), code);
  for (const screen of SCREENS) {
    if (aborted()) {
      return found;
    }
    // 一屏摆不出来不挡住后面的屏，和查出的问题一起报。
    try {
      await screen.show(viewport, code);
      for (const name of screen.covers) {
        if (document.querySelector(COMPONENTS[name]) === null) {
          found.push(`${screen.name}｜没有摆出 ${name}：页面上找不到 ${COMPONENTS[name]}`);
        }
      }
      found.push(
        ...exceptions
          .unexpected(screen.name, check())
          .map((p) => `${screen.name}｜${p.check}｜${p.element} ${p.detail}`),
      );
    } catch (error) {
      found.push(`${screen.name}｜摆这一屏时抛错：${String(error)}`);
    } finally {
      cleanUp();
    }
  }
  return [...found, ...exceptions.unused().map((e) => `登记的例外已经不成立：${e}`)];
}

/** 一种语言一个用例。 */
export function sweep(check: () => Problem[]): void {
  const viewport = inject('viewport');
  test.for([...COMPLETE_LANGUAGES, ...RTL_LANGUAGES])(
    `${sizeName(viewport)} %s`,
    { timeout: TIMEOUT },
    async (code, { signal }) => {
      expect(await afterPrevious(() => showScreens(viewport, code, check, signal))).toEqual([]);
    },
  );
}

/** 每一屏用测试语言从左往右、从右往左各摆一遍，返回左右不对称的地方。 */
async function showMirrored(viewport: Viewport, signal: AbortSignal): Promise<string[]> {
  // 写成函数调用：直接读 signal.aborted 会被当成进了循环以后一直不变。
  const aborted = (): boolean => signal.aborted;
  const found: string[] = [];
  const unwrapped = document.createElement('style');
  unwrapped.textContent = UNWRAPPED_NOTICES;
  document.head.append(unwrapped);
  for (const screen of SCREENS) {
    if (aborted()) {
      break;
    }
    try {
      const measured = [];
      for (const code of ['mirror-ltr', 'mirror-rtl'] as const) {
        await screen.show(viewport, code);
        measured.push(boxes());
        cleanUp();
      }
      const [ltr = [], rtl = []] = measured;
      // 一屏常常一错就是一片，只列前几个。
      found.push(
        ...unmirrored(ltr, rtl, viewport.width)
          .slice(0, 4)
          .map((problem) => `${screen.name}｜${problem}`),
      );
    } catch (error) {
      found.push(`${screen.name}｜摆这一屏时抛错：${String(error)}`);
    } finally {
      cleanUp();
    }
  }
  unwrapped.remove();
  return found;
}

export const sweepMirror = (viewport: Viewport, signal: AbortSignal): Promise<string[]> =>
  afterPrevious(() => showMirrored(viewport, signal));
