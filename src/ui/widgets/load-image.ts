// 等一张图可以画到画布上。新写的。
//
// 用 load 事件，不用 image.decode()：Chrome 里页面在后台时 decode 给出的 Promise 一直不兑现，
// 从打开起没到过前台的页面就停在载入图片那一步。

/** 图片读不出来时拒绝。 */
export function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.addEventListener('load', () => {
      resolve(image);
    });
    image.addEventListener('error', () => {
      reject(new Error(`图片读不出来：${url}`));
    });
    image.src = url;
  });
}
