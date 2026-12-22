// 代替安卓自带的 Bitmap 里读像素的部分：量字体的字宽、取物品图上某一点的颜色时用。不管怎么画。

/** 解码后的图片。data 里每个像素依次是红、绿、蓝、透明度四个字节，颜色没有预先乘透明度；ImageData 可以直接传。 */
export interface BitmapPixels {
  readonly width: number;
  readonly height: number;
  readonly data: ArrayLike<number>;
}

export class Bitmap {
  public readonly width: number;
  public readonly height: number;
  private readonly data: ArrayLike<number>;

  constructor(pixels: BitmapPixels) {
    const { width, height, data } = pixels;
    if (data.length !== width * height * 4) {
      throw new RangeError(`Bitmap：${width}×${height} 的图片收到 ${data.length} 个字节。`);
    }
    this.width = width;
    this.height = height;
    this.data = data;
  }

  /**
   * 返回 0xAARRGGBB。透明度是 0 的像素一律返回 0：安卓的图片在内存里预先乘过透明度，读出来就是 0；
   * 而有的解码办法会原样给出图片文件在透明像素里存着的颜色，不清掉的话，字体图里的分隔列就认不出来。
   */
  getPixel(x: number, y: number): number {
    const inside = x >= 0 && x < this.width && y >= 0 && y < this.height;
    if (!inside || !Number.isInteger(x) || !Number.isInteger(y)) {
      throw new RangeError(
        `Bitmap：${this.width}×${this.height} 的图片里没有 (${x}, ${y}) 这个像素。`,
      );
    }
    const start = (y * this.width + x) * 4;
    const alpha = this.byteAt(start + 3);
    if (alpha === 0) {
      return 0;
    }
    const red = this.byteAt(start);
    const green = this.byteAt(start + 1);
    const blue = this.byteAt(start + 2);
    // 位运算的结果是有符号的，>>> 0 换成无符号，才能和代码里写的 0xAARRGGBB 直接比较。
    return ((alpha << 24) | (red << 16) | (green << 8) | blue) >>> 0;
  }

  private byteAt(index: number): number {
    const value = this.data[index];
    if (value === undefined) {
      throw new RangeError(`Bitmap：没有第 ${index} 个字节。`);
    }
    return value;
  }
}
