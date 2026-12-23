// 把清单里的每一屏在当前项目定的屏幕上、每种语言下摆出来，跑一组检查。新写的。
// 哪种屏幕由 vite.config.ts 的测试项目给，每种屏幕一个项目，几个项目同时跑。

import { expect, inject, test } from 'vitest';
import type { LanguageCode } from '@shared/languages';
import type { Problem } from './checks';
import { cleanUp, COMPLETE_LANGUAGES } from './env';
import { unexpected } from './exceptions';
import { SCREENS } from './screens';
import { sizeName, type Viewport } from './viewports';

declare module 'vitest' {
  interface ProvidedContext {
    viewport: Viewport;
  }
}

/** 一种语言一个用例。prepare 在摆第一屏以前做这种语言要做的事。 */
export function sweep(
  check: () => Problem[],
  prepare: (code: LanguageCode) => Promise<void> = async () => {},
): void {
  const viewport = inject('viewport');
  const size = sizeName(viewport);
  test.each(COMPLETE_LANGUAGES)(`${size} %s`, async (code) => {
    await prepare(code);
    const found: string[] = [];
    for (const screen of SCREENS) {
      await screen.show(viewport, code);
      const at = { screen: screen.name, size, code };
      found.push(...unexpected(at, check()).map((p) => `${screen.name}｜${p.element} ${p.detail}`));
      cleanUp();
    }
    expect(found).toEqual([]);
  });
}
