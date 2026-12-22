// 对应 [SmartTexture.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/SmartTexture.java#SmartTexture,width,height,fModeMin,fModeMax,wModeH,wModeV,filter,wrap,uvRect)。
// 原版缩小、放大的过滤方式和两个方向的平铺方式总是设成一样，这里各合成一个字段，直接赋值就是原版的 filter、wrap 方法。
// 图片的内容由画图接口的实现载入和上传，这里只留 source 说明内容从哪里来。

import { RectF } from '@shared/RectF';
import type { Texture, TextureSource } from '../Renderer';

export class SmartTexture implements Texture {
  public readonly width: number;
  public readonly height: number;
  public readonly source: TextureSource;
  public filter: Texture['filter'];
  public wrap: Texture['wrap'];

  constructor(
    width: number,
    height: number,
    source: TextureSource,
    filter: Texture['filter'] = 'nearest',
    wrap: Texture['wrap'] = 'clamp',
  ) {
    this.width = width;
    this.height = height;
    this.source = source;
    this.filter = filter;
    this.wrap = wrap;
  }

  /** 把以像素计的四条边换成 0 到 1 的贴图坐标。 */
  uvRect(left: number, top: number, right: number, bottom: number): RectF {
    return new RectF(
      left / this.width,
      top / this.height,
      right / this.width,
      bottom / this.height,
    );
  }
}
