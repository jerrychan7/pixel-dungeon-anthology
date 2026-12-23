// 把清单里的每一屏在当前项目定的屏幕上、每种语言下摆出来，跑一组检查。新写的。
// 哪种屏幕由 vite.config.ts 的测试项目给，每种屏幕一个项目，几个项目同时跑。

import { expect, inject, test } from 'vitest';
import type { Problem } from './checks';
import { cleanUp, COMPLETE_LANGUAGES, RTL_LANGUAGES, type TestedLanguage } from './env';
import { unexpected } from './exceptions';
import { COMPONENTS } from './components';
import { SCREENS } from './screens';
import { sizeName, type Viewport } from './viewports';

declare module 'vitest' {
  interface ProvidedContext {
    viewport: Viewport;
  }
}

// 一个用例把所有屏摆一遍，机器忙的时候超过默认的时限。
const TIMEOUT = 60_000;

/** 一种语言一个用例。prepare 在摆第一屏以前做这种语言要做的事。 */
export function sweep(
  check: () => Problem[],
  prepare: (code: TestedLanguage) => Promise<void> = async () => {},
): void {
  const viewport = inject('viewport');
  const size = sizeName(viewport);
  test.for([...COMPLETE_LANGUAGES, ...RTL_LANGUAGES])(
    `${size} %s`,
    { timeout: TIMEOUT },
    async (code, { signal }) => {
      // 超时的用例函数不会自己停下。超时的那一刻清掉页面，之后不再摆屏，免得和下一个用例一起
      // 往页面里摆东西，报出一堆假问题。
      // 写成函数调用：直接读 signal.aborted 会被当成进了循环以后一直不变。
      const aborted = (): boolean => signal.aborted;
      signal.addEventListener('abort', () => {
        cleanUp();
      });
      await prepare(code);
      const found: string[] = [];
      for (const screen of SCREENS) {
        if (aborted()) {
          return;
        }
        // 一屏摆不出来不挡住后面的屏，和查出的问题一起报。
        try {
          await screen.show(viewport, code);
          for (const name of screen.covers) {
            if (document.querySelector(COMPONENTS[name]) === null) {
              found.push(`${screen.name}｜没有摆出 ${name}：页面上找不到 ${COMPONENTS[name]}`);
            }
          }
          const at = { screen: screen.name, size, code };
          found.push(
            ...unexpected(at, check()).map(
              (p) => `${screen.name}｜${p.check}｜${p.element} ${p.detail}`,
            ),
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
      expect(found).toEqual([]);
    },
  );
}
