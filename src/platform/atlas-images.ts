// 游戏图片的载入：取坐标表和拼着全部原版图片的大图，按原图的文件名切出一张张小图。新写的。
// 大图怎样生成见 [atlas.ts](/scripts/lib/generated-assets/atlas.ts)。浏览器的接口从参数传进来，实现在
// [browser-images.ts](/src/platform/browser-images.ts)。
//
// 大图解码以后一次读回全部原值，每张小图写成一个 PNG，再和单独的图片文件一样解码、给 CSS 用。
// 读回来的像素用坐标表里的 sha256 核对。防指纹的浏览器设置会改读回的值，不符时改用脚本解码大图。
//
// 不用 createImageBitmap 按矩形裁，也不经过二维画布：Firefox 裁出来的像素是错的，
// WebKit 从画布导出的半透明像素和原来的不一样。

import {
  ATLAS_MANIFEST,
  type AtlasManifest,
  type AtlasRect,
  parseAtlasManifest,
} from '@shared/atlas';
import { encodePng, type RawImage } from '@shared/encode-png';

/** 解码时带这两个选项，否则浏览器会改掉半透明像素的颜色。见 [ImageLookup](/src/render/Renderer.ts#ImageLookup)。 */
const EXACT: ImageBitmapOptions = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' };

/** 这个浏览器读不回大图的原值：打不开 WebGL2。 */
export class PixelsUnavailableError extends Error {
  override readonly name = 'PixelsUnavailableError';
}

/** 坐标表或大图取不到、读不出。message 是网址和状态，直接显示在失败页上。 */
export class AtlasError extends Error {
  override readonly name = 'AtlasError';

  constructor(url: string, reason: string) {
    super(`${url} — ${reason}`);
  }
}

export interface AtlasEnvironment<T> {
  fetch(url: string, init?: RequestInit): Promise<Response>;
  decode(file: Blob, options: ImageBitmapOptions): Promise<T>;
  /** 读出图片文件里存的像素原值。读不了时抛 PixelsUnavailableError。 */
  pixels(file: Blob): Promise<RawImage>;
  createUrl(blob: Blob): string;
  /** 像素的 sha256（十六进制）。这个页面算不了时返回 null。 */
  digest(data: Uint8Array): Promise<string | null>;
  /** 不经过浏览器画布，从无损 WebP 文件解出像素。 */
  softwarePixels(file: Blob): Promise<RawImage>;
}

interface Loaded {
  readonly manifest: AtlasManifest;
  readonly sheet: RawImage;
}

function cut({ width, data }: RawImage, [x, y, w, h]: AtlasRect): RawImage {
  const out = new Uint8Array(w * h * 4);
  for (let line = 0; line < h; line += 1) {
    const from = ((y + line) * width + x) * 4;
    out.set(data.subarray(from, from + w * 4), line * w * 4);
  }
  return { width: w, height: h, data: out };
}

export class AtlasImages<T> {
  private readonly urlOf: (file: string) => string;
  private readonly environment: AtlasEnvironment<T>;
  private loading: Promise<Loaded> | null = null;
  // 切出来的每张图给 CSS 用的内存地址，活到页面关闭。
  private readonly urls = new Map<string, string>();
  // 读回的像素不对时只警告一次。
  private warned = false;

  /** urlOf 把部署目录 original-assets/ 下的文件名换成网址。 */
  constructor(urlOf: (file: string) => string, environment: AtlasEnvironment<T>) {
    this.urlOf = urlOf;
    this.environment = environment;
  }

  /**
   * 切出一张图，同时记下它的地址。第一次调用时下载大图，同时来的调用共用这一次下载。
   * 下载失败时抛错，下一次调用重新下载。
   */
  readonly decode = async (name: string): Promise<T> => {
    const { manifest, sheet } = await this.load();
    const rect = manifest.images[name];
    if (rect === undefined) {
      throw new Error(`${this.urlOf(ATLAS_MANIFEST)} 里没有图片 ${name}。`);
    }
    const file = await encodePng(cut(sheet, rect));
    const image = await this.environment.decode(file, EXACT);
    this.urls.set(name, this.environment.createUrl(file));
    return image;
  };

  /** 载入过的图的内存地址。没载入过的抛错。 */
  url(name: string): string {
    const url = this.urls.get(name);
    if (url === undefined) {
      throw new Error(`图片「${name}」还没有载入。`);
    }
    return url;
  }

  /** 要用的图都切出来以后丢掉整张大图的像素。之后再调用 decode 会重新下载。 */
  release(): void {
    this.loading = null;
  }

  private load(): Promise<Loaded> {
    if (this.loading === null) {
      const loading = this.fetchAtlas();
      this.loading = loading;
      loading.catch(() => {
        if (this.loading === loading) {
          this.loading = null;
        }
      });
    }
    return this.loading;
  }

  // 静态服务器对没有的路径常常返回首页和状态 200，所以类型也要看。
  private async get(url: string, type: string, init?: RequestInit): Promise<Response> {
    let response: Response;
    try {
      response = await this.environment.fetch(url, init);
    } catch (error) {
      throw new AtlasError(url, String(error));
    }
    const got = response.headers.get('Content-Type') ?? '';
    if (!response.ok || !got.includes(type)) {
      throw new AtlasError(url, `HTTP ${response.status} ${got}`);
    }
    return response;
  }

  // 坐标表的文件名不带哈希，每次都向服务器确认，重新部署以后不会拿着旧表找不到大图。
  private async fetchManifest(): Promise<AtlasManifest> {
    const url = this.urlOf(ATLAS_MANIFEST);
    const response = await this.get(url, 'json', { cache: 'no-cache' });
    try {
      return parseAtlasManifest(await response.json());
    } catch (error) {
      console.error(error);
      throw new AtlasError(url, 'bad manifest');
    }
  }

  private async readSheet(url: string, file: Blob, expected: string): Promise<RawImage> {
    const sheet = await this.environment.pixels(file);
    const digest = await this.environment.digest(sheet.data);
    if (digest === null || digest === expected) {
      return sheet;
    }
    if (!this.warned) {
      this.warned = true;
      console.warn('浏览器读回的图片像素和原图不一样，常见原因是防指纹设置。改用脚本解码图片。');
    }
    const decoded = await this.environment.softwarePixels(file);
    if ((await this.environment.digest(decoded.data)) !== expected) {
      throw new AtlasError(url, 'pixel mismatch');
    }
    return decoded;
  }

  private async fetchAtlas(): Promise<Loaded> {
    const manifest = await this.fetchManifest();
    const url = this.urlOf(manifest.image);
    const response = await this.get(url, 'image/');
    let sheet: RawImage;
    try {
      sheet = await this.readSheet(url, await response.blob(), manifest.pixels);
    } catch (error) {
      if (error instanceof PixelsUnavailableError || error instanceof AtlasError) {
        throw error;
      }
      console.error(error);
      throw new AtlasError(url, String(error));
    }
    if (sheet.width !== manifest.width || sheet.height !== manifest.height) {
      throw new AtlasError(url, `size ${sheet.width}×${sheet.height}`);
    }
    return { manifest, sheet };
  }
}
