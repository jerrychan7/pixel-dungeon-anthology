// 对应 [PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#PixelCamera,updateMatrix,align:236-238)。
// 原版收一个镜头的 align 在这里叫 alignToCamera，放在这个文件里，PixelCamera 就不用反过来 import PixelScene。
// 原版的 updateMatrix 算的是显卡坐标，这里算的是画布像素，和 [Camera.ts](/src/render/noosa/Camera.ts) 一样没有 invW2 和 invH2。
// fitCamera 是新写的，原版没有：浏览器窗口随时会改变大小。

import { Camera } from '../noosa/Camera';

/** 把坐标乘倍数、向零截断、再除回去，让它落在画布像素上。加 0 把 −0 变成 0：Java 的 int 没有 −0。 */
export function alignToZoom(zoom: number, pos: number): number {
  return (Math.trunc(pos * zoom) + 0) / zoom;
}

/** 用镜头的倍数对齐。 */
export function alignToCamera(camera: Camera, pos: number): number {
  return alignToZoom(camera.zoom, pos);
}

/** 按现在的画布大小，把镜头改成用这个倍数盖满画布，和新建的一样。不换对象，也不动 scroll。 */
export function fitCamera(camera: Camera, zoom: number): void {
  const full = Camera.createFullscreen(zoom);
  camera.x = full.x;
  camera.y = full.y;
  camera.zoom = zoom;
  camera.resize(full.width, full.height);
}

/** 盖满画布的镜头，画面对齐到画布像素。 */
export class PixelCamera extends Camera {
  constructor(zoom: number) {
    // 原版在这里又写了一遍和 createFullscreen 相同的算法。
    const { x, y, width, height } = Camera.createFullscreen(zoom);
    super(x, y, width, height, zoom);
  }

  protected override updateMatrix(): void {
    const sx = alignToCamera(this, this.scroll.x + this.shakeX);
    const sy = alignToCamera(this, this.scroll.y + this.shakeY);

    const m = this.matrix;
    m[0] = this.zoom;
    m[3] = this.zoom;
    m[4] = this.x - sx * this.zoom;
    m[5] = this.y - sy * this.zoom;
  }
}
