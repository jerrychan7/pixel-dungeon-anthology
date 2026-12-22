// 地牢场景写好以前顶替它的场景，用来确认图片、字体和画图是通的。原版没有对应的类。

import { Assets } from '@content/Assets';
import { BitmapText } from '../noosa/BitmapText';
import { Image } from '../noosa/Image';
import { chooseFont } from './fonts';
import { PixelScene } from './PixelScene';

export class PlaceholderScene extends PixelScene {
  private hero: Image | null = null;
  private label: BitmapText | null = null;

  constructor() {
    super(false);
  }

  override create(): void {
    super.create();

    // 战士图里第一帧。
    this.hero = new Image(Assets.WARRIOR, 0, 0, 12, 15);
    this.hero.camera = PixelScene.uiCamera;
    this.add(this.hero);

    this.label = new BitmapText();
    this.label.camera = PixelScene.uiCamera;
    this.add(this.label);

    this.layout();
    this.fadeIn();
  }

  override fitCanvas(): void {
    super.fitCanvas();
    this.layout();
  }

  /** 按默认倍数选字体，图放在画面中间，文字在图下面。 */
  private layout(): void {
    const { width, height } = PixelScene.uiCamera;
    const { hero, label } = this;
    if (hero === null || label === null) {
      return;
    }
    const { font, scale } = chooseFont(9, PixelScene.defaultZoom);
    // 换字体不会让文字重新排版，所以先换字体再换文字。
    label.font(font);
    label.text('Dungeon scene coming soon');
    label.scale.set(scale);
    label.measure();

    hero.x = PixelScene.align((width - hero.width) / 2);
    hero.y = PixelScene.align(height / 2 - hero.height);
    label.x = PixelScene.align((width - label.width * label.scale.x) / 2);
    label.y = PixelScene.align(height / 2 + 4);
  }
}
