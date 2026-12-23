// 游戏图片的载入：取坐标表和拼着全部原版图片的大图，按原图的文件名切出一张张小图。新写的。
// 大图怎样生成见 [atlas.ts](/scripts/lib/generated-assets/atlas.ts)。浏览器的接口从参数传进来，实现在
// [browser-images.ts](/src/platform/browser-images.ts)。
//
// 大图用脚本解码（[webp.ts](/src/shared/webp.ts)），每张小图写成一个 PNG，再和单独的图片文件一样解码、给 CSS 用。
//
// 整张大图不交给浏览器解码：要读回像素就得经过画布，Firefox 按矩形裁出来的像素是错的，WebKit 从画布
// 导出的半透明像素和原来的不一样，防指纹的浏览器设置还会改读回的值。

import {
  ATLAS_MANIFEST,
  type AtlasManifest,
  type AtlasRect,
  parseAtlasManifest,
} from '@shared/atlas';
import { encodePng, type RawImage } from '@shared/encode-png';

/** 解码时带这两个选项，否则浏览器会改掉半透明像素的颜色。见 [ImageLookup](/src/render/Renderer.ts#ImageLookup)。 */
const EXACT: ImageBitmapOptions = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' };

/** 坐标表或大图取不到、读不出。message 是网址和状态，直接显示在失败页上。 */
export class AtlasError extends Error {
  override readonly name = 'AtlasError';

  constructor(url: string, reason: string) {
    super(`${url} — ${reason}`);
  }
}

export interface AtlasEnvironment<T> {
  fetch(url: string): Promise<Response>;
  decode(file: Blob, options: ImageBitmapOptions): Promise<T>;
  /** 解出大图的全部像素原值。 */
  pixels(file: Blob): Promise<RawImage>;
  createUrl(blob: Blob): string;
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
  private async get(url: string, type: string): Promise<Response> {
    let response: Response;
    try {
      response = await this.environment.fetch(url);
    } catch (error) {
      throw new AtlasError(url, String(error));
    }
    const got = response.headers.get('Content-Type') ?? '';
    if (!response.ok || !got.includes(type)) {
      throw new AtlasError(url, `HTTP ${response.status} ${got}`);
    }
    return response;
  }

  private async fetchManifest(): Promise<AtlasManifest> {
    const url = this.urlOf(ATLAS_MANIFEST);
    const response = await this.get(url, 'json');
    try {
      return parseAtlasManifest(await response.json());
    } catch (error) {
      console.error(error);
      throw new AtlasError(url, 'bad manifest');
    }
  }

  private async fetchAtlas(): Promise<Loaded> {
    const manifest = await this.fetchManifest();
    const url = this.urlOf(manifest.image);
    const response = await this.get(url, 'image/');
    let sheet: RawImage;
    try {
      sheet = await this.environment.pixels(await response.blob());
    } catch (error) {
      console.error(error);
      throw new AtlasError(url, String(error));
    }
    if (sheet.width !== manifest.width || sheet.height !== manifest.height) {
      throw new AtlasError(url, `size ${sheet.width}×${sheet.height}`);
    }
    return { manifest, sheet };
  }
}
