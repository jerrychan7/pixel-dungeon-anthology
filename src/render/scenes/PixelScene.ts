// 对应 [PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#PixelScene,MIN_WIDTH_P,MIN_HEIGHT_P,MIN_WIDTH_L,MIN_HEIGHT_L,defaultZoom,minZoom,maxZoom,uiCamera,create:63-101,align:241-243,fadeIn:252-258,fadeIn:260-262)。
// 另外包含 [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#landscape:218-220)，见 calculateDefaultZoom。
// 这个类的其余部分在别的文件：PixelCamera.ts、Fader.ts、fonts.ts。
// 原版的 create 还把 GameScene.scene 设成空，由画面这边的 GameScene 自己管。
// 原版的 destroy 清掉全部触摸监听；这里谁登记的谁取消，所以不写。
// fitCanvas 是新写的，原版没有：浏览器窗口随时会改变大小。

import { Game } from '@platform/Game';
import { GameMath } from '@shared/GameMath';
import { Camera } from '../noosa/Camera';
import { Scene } from '../noosa/Scene';
import { Fader } from './Fader';
import { alignToZoom, fitCamera, PixelCamera } from './PixelCamera';

/** 用画布画的场景。网页版只有地牢用它。 */
export class PixelScene extends Scene {
  /** 竖屏时，画布至少要能看到多少地牢像素。 */
  public static readonly MIN_WIDTH_P = 128;
  public static readonly MIN_HEIGHT_P = 224;
  /** 横屏时的。 */
  public static readonly MIN_WIDTH_L = 224;
  public static readonly MIN_HEIGHT_L = 160;

  /** 按画布大小算出的倍数，一个地牢像素等于这么多画布像素。场景建好以前是 0。 */
  public static defaultZoom = 0;
  public static minZoom = 0;
  public static maxZoom = 0;

  private static currentUiCamera: Camera | null = null;

  /** 盖满画布、不滚动也不缩放的镜头。场景建好以前读它会抛错。 */
  static get uiCamera(): Camera {
    if (PixelScene.currentUiCamera === null) {
      throw new Error('PixelScene：还没有界面镜头。');
    }
    return PixelScene.currentUiCamera;
  }

  private readonly scaleUp: boolean;

  // 玩家想要的倍数和默认倍数的差。单独记着，是因为窗口小的时候实际的倍数会被上下限截掉一截。
  private zoomOffset = 0;

  /** scaleUp 是设置里的「放大」。 */
  constructor(scaleUp: boolean) {
    super();
    this.scaleUp = scaleUp;
  }

  override create(): void {
    super.create();

    this.calculateZooms();

    Camera.reset(new PixelCamera(PixelScene.defaultZoom));

    PixelScene.currentUiCamera = Camera.createFullscreen(PixelScene.defaultZoom);
    Camera.add(PixelScene.currentUiCamera);
  }

  /** 进场景时设置里存着的，或者玩家缩放以后的倍数差。只记下来，不改镜头。 */
  rememberZoomOffset(offset: number): void {
    this.zoomOffset = offset;
  }

  /** 玩家想要的倍数差现在能用的倍数。 */
  protected wantedZoom(): number {
    return GameMath.gate(
      PixelScene.minZoom,
      PixelScene.defaultZoom + this.zoomOffset,
      PixelScene.maxZoom,
    );
  }

  /**
   * 画布大小变了以后调用。两个镜头不换对象，原地改：
   * 主镜头的倍数是默认倍数加玩家想要的差，不超出上下限；画面中心不变，有跟随的目标时下次更新会对准目标。
   */
  override fitCanvas(): void {
    const main = Camera.orMain(null);
    const center = main.center().offset(main.scroll);

    this.calculateZooms();

    fitCamera(PixelScene.uiCamera, PixelScene.defaultZoom);

    // 和新建时一样，先用默认倍数盖满画布，再改倍数。
    fitCamera(main, PixelScene.defaultZoom);
    main.setZoom(this.wantedZoom(), center.x, center.y);
  }

  /** 按默认倍数对齐，不管镜头现在的倍数。 */
  static align(pos: number): number {
    return alignToZoom(PixelScene.defaultZoom, pos);
  }

  /** 盖上一层颜色，一秒里变成透明。不写参数时是进场的黑色淡入；light 是真时用加法混合。 */
  protected fadeIn(color = 0xff000000, light = false): void {
    this.add(new Fader(PixelScene.uiCamera, color, light));
  }

  private calculateZooms(): void {
    PixelScene.defaultZoom = PixelScene.defaultZoomFor(
      Game.width,
      Game.height,
      Game.density,
      this.scaleUp,
    );
    PixelScene.minZoom = 1;
    PixelScene.maxZoom = PixelScene.defaultZoom * 2;
  }

  /**
   * 默认倍数。width、height 是画布像素，density 是屏幕密度，scaleUp 是设置里的「放大」。
   * 不用建场景就能算，HTML 页面按它定自己的缩放。
   */
  static defaultZoomFor(width: number, height: number, density: number, scaleUp: boolean): number {
    const landscape = width > height;
    const minWidth = landscape ? PixelScene.MIN_WIDTH_L : PixelScene.MIN_WIDTH_P;
    const minHeight = landscape ? PixelScene.MIN_HEIGHT_L : PixelScene.MIN_HEIGHT_P;

    let zoom = Math.ceil(density * 2.5);
    while ((width / zoom < minWidth || height / zoom < minHeight) && zoom > 1) {
      zoom -= 1;
    }

    if (scaleUp) {
      while (width / (zoom + 1) >= minWidth && height / (zoom + 1) >= minHeight) {
        zoom += 1;
      }
    }
    return zoom;
  }
}
