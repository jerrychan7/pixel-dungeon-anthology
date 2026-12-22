// 界面的放大倍数。画布的倍数是「一个原版像素等于几个画布像素」，界面要用同样大小的像素，
// 换成页面上的长度就是除以「一个页面像素等于几个画布像素」。所有部件的尺寸都写成 --px 的倍数。
// 新写的，原版没有。

/** 返回一个原版像素在页面上的长度。倍数取整数个画布像素，至少 1，放大的图片才不会发虚。 */
export function uiPixel(zoom: number, canvasPixelsPerCssPixel: number): number {
  return Math.max(1, Math.round(zoom)) / canvasPixelsPerCssPixel;
}

export function applyUiScale(
  root: { readonly style: { setProperty(name: string, value: string): void } },
  zoom: number,
  canvasPixelsPerCssPixel: number,
): void {
  root.style.setProperty('--px', `${uiPixel(zoom, canvasPixelsPerCssPixel)}px`);
}
