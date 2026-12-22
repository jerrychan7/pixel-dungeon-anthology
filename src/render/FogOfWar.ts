// 对应 [FogOfWar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/FogOfWar.java#FogOfWar,VISIBLE,VISITED,MAPPED,INVISIBLE,pixels,pWidth,pHeight,width2,height2,updateVisibility,FogTexture,FogTexture:109-113)。
// 内部类 FogTexture 只剩构造，写在 FogOfWar 的构造里。它的 reload 在显存丢失以后重新填图，由画图接口的实现负责。

import { DungeonTilemap } from './DungeonTilemap';
import { Image } from './noosa/Image';
import { SmartTexture } from './textures/SmartTexture';
import { TextureCache } from './textures/TextureCache';

// 依次是红、绿、蓝、透明度。原版写成 int，原样交给显卡，显卡按内存里的字节次序读，最低的字节是红，
// 所以 MAPPED 在源码里写的是 0xcc442211，屏幕上的红和蓝却是反过来的。
const VISIBLE = [0x00, 0x00, 0x00, 0x00] as const;
const VISITED = [0x11, 0x11, 0x11, 0xcc] as const;
const MAPPED = [0x11, 0x22, 0x44, 0xcc] as const;
const INVISIBLE = [0x00, 0x00, 0x00, 0xff] as const;

// 不小于 value 的 2 的幂。
function powerOfTwo(value: number): number {
  let result = 1;
  while (result < value) {
    result *= 2;
  }
  return result;
}

/** 盖在地图上的雾。一个贴图像素对应四格相交的那个角，放大时在角和角之间渐变。 */
export class FogOfWar extends Image {
  private readonly mapWidth: number;
  private readonly mapHeight: number;
  /** 贴图的宽，比地图宽，多出来的部分一直是全黑。 */
  private readonly width2: number;

  /** 贴图的内容。第一次算视野以前全是透明的，和原版刚建好的位图一样。 */
  private readonly source: { readonly kind: 'pixels'; data: Uint8ClampedArray; version: number };
  private filled = false;

  constructor(mapWidth: number, mapHeight: number) {
    super();

    this.mapWidth = mapWidth;
    this.mapHeight = mapHeight;

    // 角比格子多一个。
    this.width2 = powerOfTwo(mapWidth + 1);
    const height2 = powerOfTwo(mapHeight + 1);

    this.source = {
      kind: 'pixels',
      data: new Uint8ClampedArray(this.width2 * height2 * 4),
      version: 0,
    };
    const texture = new SmartTexture(this.width2, height2, this.source, 'linear');
    TextureCache.add(FogOfWar, texture);
    this.setTexture(texture);

    this.scale.set(DungeonTilemap.SIZE, DungeonTilemap.SIZE);

    this.x = -DungeonTilemap.SIZE / 2;
    this.y = this.x;
  }

  /** 按每一格看不看得见、看没看过、是不是从地图上知道，重算整张雾。 */
  updateVisibility(
    visible: readonly boolean[],
    visited: readonly boolean[],
    mapped: readonly boolean[],
  ): void {
    const width = this.mapWidth;
    // 原版读到数组外面时抛异常。
    for (const { length } of [visible, visited, mapped]) {
      if (length < width * this.mapHeight) {
        throw new RangeError(
          `FogOfWar：地图有 ${width * this.mapHeight} 格，数组长度是 ${length}。`,
        );
      }
    }

    const { data } = this.source;
    if (!this.filled) {
      this.filled = true;
      for (let i = 0; i < data.length; i += 4) {
        data.set(INVISIBLE, i);
      }
    }

    // 第 i 行第 j 个角，右下是第 i 行第 j 列的格子。地图最外面一圈的角不算，一直是全黑。
    for (let i = 1; i < this.mapHeight; i += 1) {
      for (let j = 1; j < width; j += 1) {
        const pos = width * i + j;
        const all = (cells: readonly boolean[]): boolean =>
          cells[pos] === true &&
          cells[pos - width] === true &&
          cells[pos - 1] === true &&
          cells[pos - width - 1] === true;

        let color: readonly number[] = INVISIBLE;
        if (all(visible)) {
          color = VISIBLE;
        } else if (all(visited)) {
          color = VISITED;
        } else if (all(mapped)) {
          color = MAPPED;
        }
        data.set(color, (i * this.width2 + j) * 4);
      }
    }

    this.source.version += 1;
  }
}
