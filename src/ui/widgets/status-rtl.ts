// 状态栏底图从右往左用的那一张，启动时用小画布生成。原版没有从右往左的语言，新写的。
// 整张左右翻转，层数图标、钥匙图标和菜单按钮三块换到翻过去的位置以后按原样重画：图标本身不反，
// 按钮的亮边仍在左上。样式里切分的左右两个宽度跟着对调，见 hud/hud.css。

import { Assets } from '@content/Assets';
import { assetUrl } from './assets';
import { loadImage } from './load-image';

/** status_pane.png 里不能反过来的三块：层数图标、钥匙图标、菜单按钮。 */
const UPRIGHT = [
  { x: 87, y: 4, width: 8, height: 10 },
  { x: 103, y: 4, width: 7, height: 10 },
  { x: 112, y: 0, width: 16, height: 18 },
] as const;

/** 画布里用到的几个方法。 */
export interface MirrorContext {
  setTransform(a: number, b: number, c: number, d: number, e: number, f: number): void;
  clearRect(x: number, y: number, width: number, height: number): void;
  drawImage(
    image: CanvasImageSource,
    ...at: [number, number] | [number, number, number, number, number, number, number, number]
  ): void;
}

/** 把宽 width 的底图画成从右往左用的样子。画布和底图一样大。 */
export function mirrorStatus(
  context: MirrorContext,
  image: CanvasImageSource,
  width: number,
): void {
  context.setTransform(-1, 0, 0, 1, width, 0);
  context.drawImage(image, 0, 0);
  context.setTransform(1, 0, 0, 1, 0, 0);
  for (const block of UPRIGHT) {
    const x = width - block.x - block.width;
    context.clearRect(x, block.y, block.width, block.height);
    context.drawImage(
      image,
      block.x,
      block.y,
      block.width,
      block.height,
      x,
      block.y,
      block.width,
      block.height,
    );
  }
}

/** 生成底图，存进根元素的 --status-sheet-rtl。图片读不出来时拒绝。 */
export async function installMirroredStatus(document: Document): Promise<void> {
  const image = await loadImage(assetUrl(Assets.STATUS));
  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const context = canvas.getContext('2d');
  if (context === null) {
    throw new Error('installMirroredStatus：拿不到画布。');
  }
  mirrorStatus(context, image, canvas.width);
  document.documentElement.style.setProperty('--status-sheet-rtl', `url("${canvas.toDataURL()}")`);
}
