// 在真实浏览器里核对画图接口的 WebGL2 实现。打开方法见 [画图接口和它的实现](/docs/architecture/renderer.md)。
// 只由开发服务器打开，不进正式构建。

import { rendererContract } from '../../src/render/renderer-contract';
import { checkImages } from './images';
import { checkLifecycle } from './lifecycle';
import * as page from './support';

function contract(): void {
  for (const entry of rendererContract) {
    const { name } = entry;
    try {
      entry.run(() => ({ renderer: page.fresh(), pixel: page.pixel }));
      const code = page.gl.getError();
      page.check(`约定：${name}`, code === 0, code === 0 ? '' : `错误码 ${code}`);
    } catch (error) {
      page.check(`约定：${name}`, false, String(error));
    }
  }
}

const output = page.present(document.querySelector('pre'));
try {
  contract();
  await checkImages();
  await checkLifecycle();
} catch (error) {
  page.check('核对中途出错', false, String(error));
}
const info = page.gl.getExtension('WEBGL_debug_renderer_info');
page.note(info === null ? '显卡未知' : String(page.gl.getParameter(info.UNMASKED_RENDERER_WEBGL)));
page.report(output);
