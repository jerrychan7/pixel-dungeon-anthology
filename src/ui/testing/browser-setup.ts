// 真的 Chrome 里每个界面测试文件开头都跑一次：换屏幕和换语言时改真的窗口、载入真的图片和字体。新写的。
// browser.ts 导入了应用的代码，用到时才载入，这样测试文件的 vi.mock 换得掉那些模块。

import { useHost } from './host';
import { setViewport } from './set-viewport';

// 几个测试文件先后用同一个浏览器页面，前一个文件存下的设置不能带过来。
localStorage.clear();

useHost({
  simulated: false,
  resize: setViewport,
  loadFonts: async (code) => {
    await (await import('./browser')).loadFonts(code);
  },
  loadImages: async () => {
    await (await import('./browser')).loadImages();
  },
});
