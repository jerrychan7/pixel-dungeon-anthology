// 跑界面测试的环境要做的事：真的 Chrome 和两个模拟的页面各有一份。新写的。
// 这里和 browser-setup.ts 不直接导入应用的代码：测试文件的 vi.mock 换不掉在它之前已经载入的模块。

import type { LanguageCode } from '@shared/languages';
import type { Viewport } from './viewports';

export interface Host {
  /** 是不是模拟的页面，不是真的浏览器 */
  readonly simulated: boolean;
  /** 改窗口大小和屏幕密度 */
  readonly resize: (viewport: Viewport) => Promise<void>;
  /** 载入这种语言用的字体 */
  readonly loadFonts: (code: LanguageCode) => Promise<void>;
  /** 装好真的图片和外框。没有这一项的用空图。 */
  readonly loadImages?: () => Promise<void>;
}

// 两个模拟的页面用这一份。查文字的那个由 font-setup.ts 加上载入字体，真的 Chrome 里由 browser-setup.ts 换掉。
export const simulatedHost: Host = {
  simulated: true,
  async resize({ width, height, density }) {
    Object.defineProperty(window, 'devicePixelRatio', { value: density, configurable: true });
    if (window.innerWidth !== width || window.innerHeight !== height) {
      window.resizeTo(width, height);
    }
    // 查文字用的引擎改不了窗口大小，大小由测试项目的配置定。
    if (window.innerWidth !== width || window.innerHeight !== height) {
      throw new Error(
        `窗口是 ${window.innerWidth}×${window.innerHeight}，改不成 ${width}×${height}。` +
          '这个引擎的窗口大小写在 scripts/lib/test-projects.ts 的测试项目里，见 docs/conventions/ui-testing.md。',
      );
    }
  },
  loadFonts: async () => {},
};
let current = simulatedHost;

export function useHost(next: Host): void {
  current = next;
}

export const host = (): Host => current;

export const isSimulated = (): boolean => current.simulated;

export const resize = (viewport: Viewport): Promise<void> => current.resize(viewport);
