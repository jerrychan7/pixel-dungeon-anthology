// 把清单里的每一屏在当前项目定的屏幕上、每种语言下摆出来，跑一组检查。新写的。
// 哪种屏幕由 vite.config.ts 的测试项目给，每种屏幕一个项目，几个项目同时跑。

import { expect, inject, test } from 'vitest';
import type { Problem } from './checks';
import { cleanUp, COMPLETE_LANGUAGES, RTL_LANGUAGES, type TestedLanguage } from './env';
import { exceptionsFor } from './exceptions';
import { COMPONENTS } from './components';
import { isSimulated } from './host';
import { boxes, unmirrored } from './mirror';
import { SCREENS } from './screens';
import { sizeName, type Viewport } from './viewports';

declare module 'vitest' {
  interface ProvidedContext {
    viewport: Viewport;
  }
}

// 一个用例把所有屏摆一遍，机器忙的时候超过默认的时限。
const TIMEOUT = 60_000;

// 超时的用例函数不会自己停下。超时的那一刻清掉页面，之后不再摆屏，免得和下一个用例一起
// 往页面里摆东西，报出一堆假问题。
// 返回函数：直接读 signal.aborted 会被当成进了循环以后一直不变。
function stopOnAbort(signal: AbortSignal): () => boolean {
  signal.addEventListener('abort', () => {
    cleanUp();
  });
  return () => signal.aborted;
}

/** 在一种屏幕、一种语言下把清单里的每一屏摆一遍，返回查出的问题。signal 中断后不再摆。 */
export async function sweepScreens(
  viewport: Viewport,
  code: TestedLanguage,
  check: () => Problem[],
  signal: AbortSignal,
): Promise<string[]> {
  const aborted = stopOnAbort(signal);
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
      // 超时以后页面归下一个用例，不在这里清。
      if (!aborted()) {
        cleanUp();
      }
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
      expect(await sweepScreens(viewport, code, check, signal)).toEqual([]);
    },
  );
}

/** 每一屏用测试语言从左往右、从右往左各摆一遍，返回左右不对称的地方。 */
export async function sweepMirror(viewport: Viewport, signal: AbortSignal): Promise<string[]> {
  const aborted = stopOnAbort(signal);
  const found: string[] = [];
  for (const screen of SCREENS) {
    if (aborted()) {
      return found;
    }
    try {
      const measured = [];
      for (const code of ['mirror-ltr', 'mirror-rtl'] as const) {
        await screen.show(viewport, code);
        measured.push(boxes(isSimulated()));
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
      if (!aborted()) {
        cleanUp();
      }
    }
  }
  return found;
}
