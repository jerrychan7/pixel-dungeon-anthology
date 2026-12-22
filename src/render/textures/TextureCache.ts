// 对应 [TextureCache.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/TextureCache.java#TextureCache,all,createSolid,add,get,contains)。
// 原版第一次 get 时才同步载入图片。浏览器只能异步载入，所以进场景之前先载入，再用 add 按文件名登记；
// get 遇到没登记的键抛错。

import { SmartTexture } from './SmartTexture';

/** 登记用的键：图片的文件名，或者用类本身当唯一标记，例如雾。 */
export type TextureKey = string | (abstract new (...args: never[]) => unknown);

export class TextureCache {
  private static readonly all = new Map<TextureKey, SmartTexture>();

  /** 1×1 的纯色贴图，color 是 0xAARRGGBB。同一个颜色总是返回同一张。 */
  static createSolid(color: number): SmartTexture {
    // Java 的 int 有符号，位运算算出来的颜色可能是负数；换成无符号，同一个颜色才会得到同一个键。
    const unsigned = color >>> 0;
    const key = `1x1:${unsigned}`;
    const cached = TextureCache.all.get(key);
    if (cached !== undefined) {
      return cached;
    }
    const texture = new SmartTexture(1, 1, { kind: 'solid', color: unsigned });
    TextureCache.all.set(key, texture);
    return texture;
  }

  /** 登记一张贴图；键已经有了就换成新的。 */
  static add(key: TextureKey, texture: SmartTexture): void {
    TextureCache.all.set(key, texture);
  }

  /** 按键取贴图；传进来的已经是贴图时原样返回。 */
  static get(src: TextureKey | SmartTexture): SmartTexture {
    if (src instanceof SmartTexture) {
      return src;
    }
    const texture = TextureCache.all.get(src);
    if (texture === undefined) {
      const name = typeof src === 'string' ? src : src.name;
      throw new Error(`TextureCache：贴图「${name}」没有登记，要在进场景之前载入。`);
    }
    return texture;
  }

  static contains(key: TextureKey): boolean {
    return TextureCache.all.has(key);
  }
}
