// 对应 [DungeonTilemap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/DungeonTilemap.java#DungeonTilemap,SIZE,screenToTile,overlapsPoint,discover,tileToWorld,tileCenterToWorld,tile,overlapsScreenPoint)。
// 原版的构造自己读 Dungeon.level，这里由调用方传进来：换算函数被几十个文件用到，它们不用因此载入整个逻辑。
// 原版的 tile 是静态方法，靠静态字段 instance 找到当前的地砖；这里是实例方法，没有 instance。
// 1.9.2a 的改动（PT、getTile）依据官方安装包，第三方代码没有移植，见 [地砖的第二套画法](/docs/research/original/version-1-9-2a.md#地砖的第二套画法)。

import type { Level } from '@logic/levels/Level';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { present } from '@shared/at';
import { PointF } from '@shared/PointF';
import { Image } from './noosa/Image';
import { TextureFilm } from './noosa/TextureFilm';
import { Tilemap } from './noosa/Tilemap';
import { AlphaTweener } from './noosa/tweeners/AlphaTweener';

const { WIDTH, HEIGHT } = LevelGrid;

// 官方的常量表 PT，每行地图写成一个 32 位数，第 x 位是 1 表示这一行的第 x 格画下半张图。
const PT_ROWS = [
  0xbc3fd615, 0x63c41a2e, 0x24a48eba, 0x34d4e6e7, 0xa83a4aa8, 0x3f142594, 0xde6f3f7d, 0xad7539df,
  0xd52603f3, 0xfec0ec37, 0xa00dffe8, 0x688b364d, 0x93a723a0, 0xe806d391, 0xafcaa360, 0x5d781100,
  0xcddde27e, 0x12708b0c, 0xb5279a3b, 0xdfdf9a02, 0x9b4ae4ed, 0x173b1dd9, 0x166d1abc, 0x0086273c,
  0xe15f98e7, 0x1dc47220, 0xc25d0660, 0x98e218aa, 0x22eef662, 0x7efbfd44, 0x12c260b8, 0x1d94676e,
];

// 切图表每行 16 格，加 64 就是往下 4 行，也就是地砖图下半部分的同一个图块。
const PT = Uint8Array.from({ length: LevelGrid.LENGTH }, (_, pos) =>
  ((present(PT_ROWS[Math.trunc(pos / WIDTH)], 'PT 的行') >>> (pos % WIDTH)) & 1) === 1 ? 64 : 0,
);

// 淡出放完以后，把旧地砖和自己都从组里移走。
class TileFadeOut extends AlphaTweener {
  protected override onComplete(): void {
    this.image.killAndErase();
    this.killAndErase();
  }
}

export class DungeonTilemap extends Tilemap {
  /** 一格的边长，单位是地牢像素。 */
  public static readonly SIZE = 16;

  /** 留着 level.map 这个数组本身，不复制。 */
  constructor(level: Pick<Level, 'tilesTex' | 'map'>) {
    const tex = present(level.tilesTex(), 'DungeonTilemap：本层的地砖图');
    super(tex, new TextureFilm(tex, DungeonTilemap.SIZE, DungeonTilemap.SIZE));
    this.map(level.map, WIDTH);
  }

  /** 地图上按格子的位置固定选上半张或下半张图的图块。tile() 取单张图时不加。 */
  protected override getTile(pos: number): number {
    return super.getTile(pos) + present(PT[pos], `DungeonTilemap：PT 的第 ${pos} 项`);
  }

  /** 画布坐标在哪一格，在地图外返回 -1。不算震动。 */
  screenToTile(x: number, y: number): number {
    const camera = present(this.getCamera(), 'DungeonTilemap.screenToTile：镜头');
    // PointF.floor 和原版一样是向零截断，所以地图左边和上边外面不到一格的地方，算成第 0 列、第 0 行。
    const p = camera
      .screenToCamera(x, y)
      .offset(this.point().negate())
      .invScale(DungeonTilemap.SIZE)
      .floor();
    // 加 0 把 −0 变成 0：Java 的 int 没有 −0。
    return p.x >= 0 && p.x < WIDTH && p.y >= 0 && p.y < HEIGHT ? p.x + p.y * WIDTH + 0 : -1;
  }

  /** 画布上任何位置都算点中地图。 */
  override overlapsPoint(_x: number, _y: number): boolean {
    return true;
  }

  override overlapsScreenPoint(_x: number, _y: number): boolean {
    return true;
  }

  /** 揭开暗门、陷阱：在 pos 上面盖一张旧地砖，0.6 秒里淡出。加进地砖所在的组。 */
  discover(pos: number, oldValue: number): void {
    const tile = this.tile(oldValue);
    tile.point(DungeonTilemap.tileToWorld(pos));

    // 高亮模式下地砖的颜色变过，旧地砖要一样亮。
    tile.rm = this.rm;
    tile.gm = this.rm;
    tile.bm = this.rm;
    tile.ra = this.ra;
    tile.ga = this.ra;
    tile.ba = this.ra;

    const parent = present(this.parent, 'DungeonTilemap.discover：地砖所在的组');
    parent.add(tile);
    parent.add(new TileFadeOut(tile, 0, 0.6));
  }

  /** 格子左上角的坐标。 */
  static tileToWorld(pos: number): PointF {
    return new PointF(pos % WIDTH, Math.trunc(pos / WIDTH)).scale(DungeonTilemap.SIZE);
  }

  /** 格子中心的坐标。 */
  static tileCenterToWorld(pos: number): PointF {
    return new PointF(
      ((pos % WIDTH) + 0.5) * DungeonTilemap.SIZE,
      (Math.trunc(pos / WIDTH) + 0.5) * DungeonTilemap.SIZE,
    );
  }

  /** 一种地形的地砖图。 */
  tile(index: number): Image {
    const img = new Image(this.texture);
    img.frame(present(this.tileset.get(index), `DungeonTilemap：第 ${index} 种地砖`));
    return img;
  }
}
