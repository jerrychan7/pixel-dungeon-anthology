// 载入图片并记住：按资源文件名解码，登记到 TextureCache，给画图接口查图，给要读像素的代码做 Bitmap。
// 原版第一次用到时才同步载入（[TextureCache.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/TextureCache.java#get)），
// 浏览器只能异步载入，所以进场景之前先载入。解码和读像素由外面传进来。

import { Bitmap, type BitmapPixels } from './Bitmap';
import { SmartTexture } from './SmartTexture';
import { TextureCache } from './TextureCache';

interface Sized {
  readonly width: number;
  readonly height: number;
}

export interface ImageSource<T extends Sized> {
  /** 按资源文件名取图并解码。 */
  decode(name: string): Promise<T>;
  readPixels(image: T): BitmapPixels;
}

/** 有图片没载入成功。成功的那些已经记住，再调用一次 load 只重试没成功的。 */
export class ImageLoadError extends Error {
  override readonly name = 'ImageLoadError';
  readonly failed: readonly string[];

  constructor(failed: readonly string[], cause: unknown) {
    super(`有 ${failed.length} 张图片没载入成功：${failed.join('、')}。`, { cause });
    this.failed = failed;
  }
}

export class ImageStore<T extends Sized> {
  private readonly source: ImageSource<T>;
  private readonly images = new Map<string, T>();
  private readonly pending = new Map<string, Promise<void>>();
  private readonly bitmaps = new Map<string, Bitmap>();

  constructor(source: ImageSource<T>) {
    this.source = source;
  }

  /**
   * 载入这些图片。已经载入或者正在载入的不重复解码。
   * onProgress 在开始时和每成功一张以后调用。全部结束以后，有失败的就抛 ImageLoadError。
   */
  async load(
    names: readonly string[],
    onProgress: (done: number, total: number) => void = () => {},
  ): Promise<void> {
    const wanted = [...new Set(names)];
    let done = 0;
    onProgress(done, wanted.length);
    const results = await Promise.allSettled(
      wanted.map(async (name) => {
        await this.loadOne(name);
        done += 1;
        onProgress(done, wanted.length);
      }),
    );

    const failed: string[] = [];
    let cause: unknown;
    for (const [index, result] of results.entries()) {
      if (result.status === 'rejected') {
        failed.push(wanted[index] ?? '');
        cause ??= result.reason;
      }
    }
    if (failed.length > 0) {
      throw new ImageLoadError(failed, cause);
    }
  }

  /** 还没载入时返回 undefined。可以直接当画图接口的 ImageLookup 用。 */
  readonly lookup = (name: string): T | undefined => this.images.get(name);

  /** 读像素用。这张图要先载入。 */
  readonly bitmap = (name: string): Bitmap => {
    const cached = this.bitmaps.get(name);
    if (cached !== undefined) {
      return cached;
    }
    const image = this.images.get(name);
    if (image === undefined) {
      throw new Error(`ImageStore：图片「${name}」还没有载入。`);
    }
    const bitmap = new Bitmap(this.source.readPixels(image));
    this.bitmaps.set(name, bitmap);
    return bitmap;
  };

  private loadOne(name: string): Promise<void> {
    if (this.images.has(name)) {
      return Promise.resolve();
    }
    let loading = this.pending.get(name);
    if (loading === undefined) {
      loading = this.decode(name).finally(() => {
        this.pending.delete(name);
      });
      this.pending.set(name, loading);
    }
    return loading;
  }

  private async decode(name: string): Promise<void> {
    const image = await this.source.decode(name);
    this.images.set(name, image);
    TextureCache.add(name, new SmartTexture(image.width, image.height, { kind: 'image', name }));
  }
}
