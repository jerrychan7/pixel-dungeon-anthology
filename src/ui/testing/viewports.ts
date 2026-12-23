// 扫描用的屏幕大小。vite.config.ts 也读它，所以这里不导入任何东西。新写的。

export interface Viewport {
  readonly width: number;
  readonly height: number;
  /** 一个页面像素等于几个屏幕像素 */
  readonly density: number;
}

/** 小手机竖屏、常见手机的竖屏和横屏、桌面。 */
export const VIEWPORTS: readonly Viewport[] = [
  { width: 320, height: 568, density: 2 },
  { width: 390, height: 844, density: 3 },
  { width: 844, height: 390, density: 3 },
  { width: 1280, height: 720, density: 1 },
];

export const sizeName = ({ width, height, density }: Viewport): string =>
  `${width}×${height}@${density}`;
