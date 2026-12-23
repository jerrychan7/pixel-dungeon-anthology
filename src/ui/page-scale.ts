// 地牢以外的页面的界面倍数：和这块窗口上画地牢时默认的一样大。「放大」开着时更大。新写的。

import { PixelScene } from '@render/scenes/PixelScene';
import { applyUiFonts } from './bitmap-font-css';
import { fontLanguage } from './font-language';
import { applyUiScale } from './widgets/scale';

export function fitPageScale(scaleUp: boolean): void {
  const density = window.devicePixelRatio;
  const zoom = PixelScene.defaultZoomFor(
    window.innerWidth * density,
    window.innerHeight * density,
    density,
    scaleUp,
  );
  applyUiScale(document.documentElement, zoom, density);
  applyUiFonts(document.documentElement, zoom, density, fontLanguage());
}
