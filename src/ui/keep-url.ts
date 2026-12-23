// 载入图片时顺手记下图片的内存地址，界面画图时不再请求一次。解码成功以后才建地址：
// 失败时什么也不建，重试不会漏。新写的。

import type { DecodeEnvironment } from '@platform/browser-images';

export function keepUrl(
  environment: DecodeEnvironment,
  createUrl: (blob: Blob) => string,
  keep: (url: string) => void,
): DecodeEnvironment {
  return {
    fetch: (url) => environment.fetch(url),
    createImageBitmap: async (blob, options) => {
      const bitmap = await environment.createImageBitmap(blob, options);
      keep(createUrl(blob));
      return bitmap;
    },
  };
}
