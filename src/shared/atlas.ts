// 拼着原版图片的大图和它的坐标表。页面和生成、读取它们的脚本共用。新写的。

/** 坐标表的文件名。它和大图在部署目录的 original-assets/ 下，版本库里在 public/original-assets/。 */
export const ATLAS_MANIFEST = 'atlas.json';

/** 大图的文件名带内容的哈希，内容变了名字就变。 */
export const ATLAS_IMAGE = /^atlas-[0-9a-f]{16}\.webp$/;

/** 左上角的横、纵坐标和宽、高。 */
export type AtlasRect = readonly [x: number, y: number, width: number, height: number];

export interface AtlasManifest {
  /** 大图的文件名。 */
  readonly image: string;
  readonly width: number;
  readonly height: number;
  /** 大图全部像素（从左到右、从上到下，每个像素 R、G、B、A）的 sha256。 */
  readonly pixels: string;
  /** 键是原图的文件名。 */
  readonly images: Readonly<Record<string, AtlasRect>>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

const isInteger = (value: unknown): value is number => Number.isSafeInteger(value);

function isRect(value: unknown, width: number, height: number): value is AtlasRect {
  if (!Array.isArray(value) || value.length !== 4 || !value.every(isInteger)) {
    return false;
  }
  const [x = -1, y = -1, w = 0, h = 0] = value;
  return x >= 0 && y >= 0 && w > 0 && h > 0 && x + w <= width && y + h <= height;
}

/** 结构不是预期的样子时抛错。 */
export function parseAtlasManifest(value: unknown): AtlasManifest {
  const wrong = (what: string): never => {
    throw new Error(`图片坐标表的结构不对：${what}。`);
  };
  if (!isRecord(value)) {
    return wrong('不是对象');
  }
  const { image, width, height, pixels, images } = value;
  if (typeof image !== 'string' || !ATLAS_IMAGE.test(image)) {
    return wrong('image');
  }
  if (typeof width !== 'number' || typeof height !== 'number' || typeof pixels !== 'string') {
    return wrong('width、height 或 pixels');
  }
  if (!isRecord(images)) {
    return wrong('images');
  }
  const rects: Record<string, AtlasRect> = {};
  for (const [name, rect] of Object.entries(images)) {
    if (!isRect(rect, width, height)) {
      return wrong(name);
    }
    rects[name] = rect;
  }
  return { image, width, height, pixels, images: rects };
}
