// 用浏览器的接口解码图片，以及读出解码后的像素。怎样取图在
// [atlas-images.ts](/src/platform/atlas-images.ts)，载入的次序、进度和重试在
// [ImageStore.ts](/src/render/textures/ImageStore.ts)，那两处不碰浏览器的画布。

import type { RawImage } from '@shared/encode-png';
import { type AtlasEnvironment, PixelsUnavailableError } from './atlas-images';

const EXACT: ImageBitmapOptions = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' };

function upload(gl: WebGL2RenderingContext, image: ImageBitmap): RawImage {
  const { width, height } = image;
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.bindFramebuffer(gl.FRAMEBUFFER, gl.createFramebuffer());
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
  const data = new Uint8Array(width * height * 4);
  gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, data);
  const error = gl.getError();
  if (error !== gl.NO_ERROR) {
    throw new Error(`读图片的像素失败（WebGL 错误码 ${error}）。`);
  }
  return { width, height, data };
}

/** 传进贴图再从帧缓冲读回来，半透明和透明像素的颜色不变。二维画布做不到这一点。 */
async function storedPixels(file: Blob): Promise<RawImage> {
  // 先解码再开上下文：解码失败时重试多少次都不占上下文。
  const image = await createImageBitmap(file, EXACT);
  try {
    const gl = new OffscreenCanvas(1, 1).getContext('webgl2');
    if (gl === null) {
      throw new PixelsUnavailableError('浏览器打不开 WebGL2，读不了图片。');
    }
    try {
      return upload(gl, image);
    } finally {
      // 浏览器同时能开的上下文有限，用完就放掉。
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    }
  } finally {
    image.close();
  }
}

export const browserAtlas: AtlasEnvironment<ImageBitmap> = {
  fetch: (url, init) => fetch(url, init),
  decode: (file, options) => createImageBitmap(file, options),
  pixels: storedPixels,
  createUrl: (blob) => URL.createObjectURL(blob),
  // crypto.subtle 只在 https 和本机地址上有。
  digest: async (data) => {
    if (!globalThis.isSecureContext) {
      return null;
    }
    const hash = await crypto.subtle.digest('SHA-256', new Uint8Array(data));
    return Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, '0')).join('');
  },
  softwarePixels: async (file) => {
    const { decodeWebp } = await import('@shared/webp');
    return decodeWebp(new Uint8Array(await file.arrayBuffer()));
  },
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
