// 对应 [PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#Fader,FADE_TIME,light,time,update,draw)。
// 原版直接读 PixelScene.uiCamera，这里由 PixelScene 传进来，两个文件就不会互相 import。

import { Game } from '@platform/Game';
import type { Camera } from '../noosa/Camera';
import { ColorBlock } from '../noosa/ColorBlock';
import type { Renderer } from '../Renderer';

const FADE_TIME = 1;

/** 盖满镜头的一块颜色，从不透明变成透明，然后移走自己。 */
export class Fader extends ColorBlock {
  private readonly light: boolean;
  private readonly uiCamera: Camera;
  private time = FADE_TIME;

  /** color 是 0xAARRGGBB。light 是真时用加法混合。 */
  constructor(uiCamera: Camera, color: number, light: boolean) {
    super(uiCamera.width, uiCamera.height, color);
    this.light = light;
    this.uiCamera = uiCamera;
    this.camera = uiCamera;
    this.alpha(1);
  }

  override update(): void {
    super.update();

    this.time -= Game.elapsed;
    if (this.time <= 0) {
      this.alpha(0);
      this.removeSelf();
    } else {
      this.alpha(this.time / FADE_TIME);
    }
  }

  override draw(renderer: Renderer): void {
    // 原版没有这一行。放到一半时窗口可能改变大小，镜头跟着变了，这一块也要跟着变。
    this.size(this.uiCamera.width, this.uiCamera.height);

    if (this.light) {
      renderer.setBlend('add');
      super.draw(renderer);
      renderer.setBlend('normal');
    } else {
      super.draw(renderer);
    }
  }
}
