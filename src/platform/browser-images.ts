// 用浏览器的接口解码图片，以及读出解码后的像素。怎样取图在
// [atlas-images.ts](/src/platform/atlas-images.ts)，载入的次序、进度和重试在
// [ImageStore.ts](/src/render/textures/ImageStore.ts)，那两处不碰浏览器的画布。

import { decodeWebp } from '@shared/webp';
import type { AtlasEnvironment } from './atlas-images';
import { STALL_MS, waitBeforeRetry } from './download';

export const browserAtlas: AtlasEnvironment<ImageBitmap> = {
  fetch: (url, signal) => fetch(url, { signal }),
  stallMs: STALL_MS,
  beforeRetry: waitBeforeRetry,
  decode: (file, options) => createImageBitmap(file, options),
  pixels: async (file) => decodeWebp(new Uint8Array(await file.arrayBuffer())),
  createUrl: (blob) => URL.createObjectURL(blob),
};

// 二维画布内部会预先乘透明度，读回来的半透明像素颜色可能差一两级。
// 读像素只用来认字体图里透明的分隔列、取物品图上的颜色，这个差别不影响。
export function readPixels(image: ImageBitmap): ImageData {
  const canvas = new OffscreenCanvas(image.width, image.height);
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (context === null) {
    throw new Error('浏览器不能新建用来读像素的画布。');
  }
  context.drawImage(image, 0, 0);
  return context.getImageData(0, 0, image.width, image.height);
}
