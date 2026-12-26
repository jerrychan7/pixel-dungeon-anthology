// 对应 [Tilemap.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Tilemap.java#Tilemap,texture,tileset,data,mapWidth,mapHeight,size,cellW,cellH,vertices,quads,updated,map,updateVertices,draw)。
// 原版的 vertices 和 quads 存每一格的顶点，这里换成 grid.uvs，每格只存贴图坐标：
// 格子画在哪里由行列和格子大小决定，画图接口的实现自己算。
// 1.9.2a 的改动（getTile）依据官方安装包，第三方代码没有移植，见 [地砖的第二套画法](/docs/research/original/version-1-9-2a.md#地砖的第二套画法)。

import { present } from '@shared/at';
import { Rect } from '@shared/Rect';
import type { SmartTexture } from '../textures/SmartTexture';
import { TextureCache, type TextureKey } from '../textures/TextureCache';
import type { Edges, Renderer, TileGrid } from '../Renderer';
import { Camera } from './Camera';
import type { TextureFilm } from './TextureFilm';
import { Visual } from './Visual';

export class Tilemap extends Visual {
  protected readonly texture: SmartTexture;
  protected readonly tileset: TextureFilm;

  /** 调用方的地形数组本身，不是副本；画的时候才读。 */
  protected data: ArrayLike<number> = [];
  protected mapWidth = 0;
  protected mapHeight = 0;
  protected size = 0;

  private readonly cellW: number;
  private readonly cellH: number;

  private grid: TileGrid | null = null;

  /** 下次画的时候要重算的格子。改了地形数组以后要把改了的格子加进来，否则画面上还是旧的。 */
  public readonly updated = new Rect();

  constructor(tx: TextureKey | SmartTexture, tileset: TextureFilm) {
    super(0, 0, 0, 0);

    this.texture = TextureCache.get(tx);
    this.tileset = tileset;

    const r = present(tileset.get(0), 'Tilemap：切图表的第 0 格');
    this.cellW = tileset.width(r);
    this.cellH = tileset.height(r);
  }

  /** 换一张地图。cols 是列数，data 里不够一行的部分不画。 */
  map(data: ArrayLike<number>, cols: number): void {
    // 原版列数是 0 时整数除法抛异常，是负数时申请缓冲区抛异常。
    if (!Number.isInteger(cols) || cols <= 0) {
      throw new RangeError(`Tilemap：列数要是正整数，收到 ${cols}。`);
    }
    this.data = data;

    this.mapWidth = cols;
    this.mapHeight = Math.trunc(data.length / cols);
    this.size = this.mapWidth * this.mapHeight;

    this.width = this.cellW * this.mapWidth;
    this.height = this.cellH * this.mapHeight;

    // 每次都换新的对象，画图接口的实现就会重新读整张，不会用旧地图的缓存。
    this.grid = {
      texture: this.texture,
      columns: this.mapWidth,
      rows: this.mapHeight,
      cellWidth: this.cellW,
      cellHeight: this.cellH,
      uvs: new Float32Array(this.size * 4),
    };

    this.updated.set(0, 0, this.mapWidth, this.mapHeight);
  }

  /** 第 pos 格画切图表的第几格。子类可以覆盖，画的图块就可以和地形数组里的值不同。 */
  protected getTile(pos: number): number {
    return present(this.data[pos], `Tilemap：地形数组的第 ${pos} 项`);
  }

  protected updateVertices(grid: TileGrid): void {
    const { left, top, right, bottom } = this.updated;
    // 原版四条边是 int，(int) 漏写时编译不过；这里收到小数或 NaN 就抛错，否则会悄悄重画错格子。
    for (const edge of [left, top, right, bottom]) {
      if (!Number.isInteger(edge)) {
        throw new TypeError(`Tilemap：updated 的四条边要是整数，收到的是 ${edge}。`);
      }
    }
    // 原版超出数组时抛异常；超出左边或右边、而那一侧相邻的一行存在时，会写到那一行的格子里，画面错乱。
    // 这里一律抛错。
    if (left < 0 || top < 0 || right > this.mapWidth || bottom > this.mapHeight) {
      throw new RangeError(
        `Tilemap：updated 超出地图，列 ${left} 到 ${right}，行 ${top} 到 ${bottom}。`,
      );
    }

    for (let i = top; i < bottom; i += 1) {
      for (let j = left; j < right; j += 1) {
        const pos = i * this.mapWidth + j;
        const tile = this.getTile(pos);
        const uv = present(this.tileset.get(tile), `Tilemap：切图表的第 ${tile} 格`);
        grid.uvs[pos * 4] = uv.left;
        grid.uvs[pos * 4 + 1] = uv.top;
        grid.uvs[pos * 4 + 2] = uv.right;
        grid.uvs[pos * 4 + 3] = uv.bottom;
      }
    }

    this.updated.setEmpty();
  }

  override draw(renderer: Renderer): void {
    super.draw(renderer);

    const grid = present(this.grid, 'Tilemap：画之前要先调用 map，地图');

    // 只看自己的 camera 字段，不向上查找父节点的镜头，和别的物体不同。
    // 要在清空 updated 之前取：没有镜头时抛错，这次要重画的格子还留着。
    const camera = Camera.orMain(this.camera);

    let changed: Edges | null = null;
    if (!this.updated.isEmpty()) {
      // updateVertices 会清空 updated，所以先复制一份。
      changed = new Rect(this.updated);
      this.updateVertices(grid);
    }

    renderer.setCamera(camera);
    renderer.drawTiles({ grid, changed, matrix: this.matrix, color: this });
  }
}
