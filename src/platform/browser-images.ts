// 用浏览器的接口取一张图片并解码，以及读出解码后的像素。载入的次序、进度和重试在
// [ImageStore.ts](/src/render/textures/ImageStore.ts)，那里不碰浏览器。

export interface DecodeEnvironment {
  fetch(url: string): Promise<Response>;
  createImageBitmap(blob: Blob, options: ImageBitmapOptions): Promise<ImageBitmap>;
}

const browser: DecodeEnvironment = {
  fetch: (url) => fetch(url),
  createImageBitmap: (blob, options) => createImageBitmap(blob, options),
};

/** 取不到、或者取到的不是图片时抛错。 */
export async function decodeImage(url: string, environment = browser): Promise<ImageBitmap> {
  const response = await environment.fetch(url);
  // 静态服务器对没有的路径常常返回首页和状态 200，所以类型也要看。
  const type = response.headers.get('Content-Type') ?? '';
  if (!response.ok || !type.startsWith('image/')) {
    throw new Error(`取不到图片 ${url}（状态 ${response.status}，类型 ${type}）。`);
  }
  // 两个选项见 [ImageLookup](/src/render/Renderer.ts#ImageLookup)。
  return environment.createImageBitmap(await response.blob(), {
    premultiplyAlpha: 'none',
    colorSpaceConversion: 'none',
  });
}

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
