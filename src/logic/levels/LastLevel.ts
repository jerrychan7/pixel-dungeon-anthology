// 对应 [LastLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastLevel.java#LastLevel,L32-L35,SIZE,pedestal,tilesTex,waterTex,build,decorate,createMobs,createItems,randomRespawnCell,tileName,tileDesc)。
// addVisuals 归画面。

import { t } from '@logic/levels/i18n';
import { Assets } from '@content/Assets';
import { Amulet } from '@logic/items/Amulet';
import { Level, LevelFeeling } from '@logic/levels/Level';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Painter } from '@logic/levels/painters/Painter';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';

const SIZE = 7;
const { WIDTH, LENGTH } = LevelGrid;

export class LastLevel extends Level {
  // 只在生成时用，不进存档。
  private pedestal = 0;

  constructor() {
    super();
    this.color1 = 0x801500;
    this.color2 = 0xa68521;
  }

  override tilesTex(): string {
    return Assets.TILES_HALLS;
  }

  override waterTex(): string {
    return Assets.WATER_HALLS;
  }

  protected override build(): boolean {
    this.map.fill(Terrain.WALL);
    Painter.fill(this, 1, 1, SIZE, SIZE, Terrain.WATER);
    Painter.fill(this, 2, 2, SIZE - 2, SIZE - 2, Terrain.EMPTY);
    const half = Math.trunc(SIZE / 2);
    Painter.fill(this, half, half, 3, 3, Terrain.EMPTY_SP);

    this.entrance = SIZE * WIDTH + half + 1;
    this.map[this.entrance] = Terrain.ENTRANCE;

    this.exit = this.entrance - WIDTH * SIZE;
    this.map[this.exit] = Terrain.LOCKED_EXIT;

    this.pedestal = (half + 1) * (WIDTH + 1);
    this.map[this.pedestal] = Terrain.PEDESTAL;
    this.map[this.pedestal - 1] = Terrain.STATUE_SP;
    this.map[this.pedestal + 1] = Terrain.STATUE_SP;

    this.feeling = LevelFeeling.NONE;

    return true;
  }

  protected override decorate(): void {
    for (let i = 0; i < LENGTH; i += 1) {
      if (this.map[i] === Terrain.EMPTY && Random.Int(10) === 0) {
        this.map[i] = Terrain.EMPTY_DECO;
      }
    }
  }

  protected override createMobs(): void {
    // 这一层没有怪物。
  }

  protected override createItems(): void {
    this.drop(new Amulet(), this.pedestal);
  }

  override randomRespawnCell(): number {
    return -1;
  }

  override tileName(tile: number): string {
    switch (tile) {
      case Terrain.WATER:
        return t('LastLevel.waterName');
      case Terrain.GRASS:
        return t('LastLevel.grassName');
      case Terrain.HIGH_GRASS:
        return t('LastLevel.highGrassName');
      case Terrain.STATUE:
      case Terrain.STATUE_SP:
        return t('LastLevel.statueName');
      default:
        return super.tileName(tile);
    }
  }

  override tileDesc(tile: number): string {
    switch (tile) {
      case Terrain.WATER:
        return t('LastLevel.waterDesc');
      case Terrain.STATUE:
      case Terrain.STATUE_SP:
        return t('LastLevel.statueDesc');
      default:
        return super.tileDesc(tile);
    }
  }
}
