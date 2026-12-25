// 画面的默认倍数怎么算。游戏的场景和 HTML 页面用它，首页的语言按钮也用它，首页不能引入 src/render/。
// 对应 [PixelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/PixelScene.java#MIN_WIDTH_P,MIN_HEIGHT_P,MIN_WIDTH_L,MIN_HEIGHT_L,create:63-101)。
// 宽大于高算横屏，对应 [PixelDungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/PixelDungeon.java#landscape:218-220)。

/** 竖屏时，画布至少要能看到多少地牢像素。 */
export const MIN_WIDTH_P = 128;
export const MIN_HEIGHT_P = 224;
/** 横屏时的。 */
export const MIN_WIDTH_L = 224;
export const MIN_HEIGHT_L = 160;

/**
 * 默认倍数。width、height 是画布像素，density 是屏幕密度，scaleUp 是设置里的「放大」。
 */
export function defaultZoomFor(
  width: number,
  height: number,
  density: number,
  scaleUp: boolean,
): number {
  const landscape = width > height;
  const minWidth = landscape ? MIN_WIDTH_L : MIN_WIDTH_P;
  const minHeight = landscape ? MIN_HEIGHT_L : MIN_HEIGHT_P;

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
