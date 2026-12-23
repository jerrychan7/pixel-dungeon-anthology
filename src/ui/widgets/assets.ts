// 从图片的文件名得到网址。图片是载入时从大图里裁出来的，网址由启动入口决定，用 provideAssets 交进来。

let resolve: ((name: string) => string) | null = null;

export function provideAssets(resolver: (name: string) => string): void {
  resolve = resolver;
}

export function assetUrl(name: string): string {
  if (resolve === null) {
    throw new Error('还没有调用 provideAssets，界面不知道图片在哪里。');
  }
  return resolve(name);
}
