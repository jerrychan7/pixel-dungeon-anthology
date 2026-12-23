// 标题页两个火把的画面。画布只盖住标题图周围火焰和火星到得了的范围，页面把它加到拱门和标题图上面。
// 对应 [TitleScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/TitleScene.java#placeTorch,create:88-89)。
// 页面上的其余部分在 [TitleScene.tsx](/src/ui/pages/TitleScene.tsx)。

import { BannerSprites } from '@content/BannerSprites';
import { Game } from '@platform/Game';
import { Fireball } from '../effects/Fireball';
import { Camera } from '../noosa/Camera';
import { Scene } from '../noosa/Scene';

const TITLE_WIDTH = BannerSprites.PIXEL_DUNGEON.width;

/** 两个火把的中心，相对标题图左上角，单位是原版像素。 */
export const TORCHES = [
  { x: 18, y: 20 },
  { x: TITLE_WIDTH - 18, y: 20 },
] as const;

// 火把中心往左右各 42、往上 58、往下 62。火星一秒内最远横着飞 40、落下 60。
// 火焰最高从中心上方 8 冒出，一秒里再升 50，一边缩小一边淡出，最高到中心上方 58。
/** 画布相对标题图左上角的位置和大小，单位是原版像素。 */
export const TORCH_AREA = {
  left: TORCHES[0].x - 42,
  top: TORCHES[0].y - 58,
  width: TITLE_WIDTH - 36 + 84,
  height: 120,
} as const;

export class TitleTorches extends Scene {
  override create(): void {
    Camera.reset(new Camera(0, 0, TORCH_AREA.width, TORCH_AREA.height, 1));
    Camera.orMain(null).scroll.set(TORCH_AREA.left, TORCH_AREA.top);
    this.fitCanvas();
    for (const { x, y } of TORCHES) {
      this.add(new Fireball(x, y));
    }
  }

  // 画布的宽是 TORCH_AREA.width 个原版像素，镜头的倍数跟着画布走。
  override fitCanvas(): void {
    const camera = Camera.orMain(null);
    camera.zoom = Game.width / TORCH_AREA.width;
    camera.resize(TORCH_AREA.width, TORCH_AREA.height);
  }
}
