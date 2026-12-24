// 对应 [HallsLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsLevel.java#HallsLevel,L37-L44,create,tilesTex,waterTex,water,grass,decorate,tileName,tileDesc)。
// 熔岩火星和 addVisuals 归画面。
// 1.9.2a 的改动（墙饰的概率）见 [HallsLevel.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/levels/HallsLevel.java#decorate)。

import { t } from '@logic/levels/i18n';
import { Assets } from '@content/Assets';
import { Dungeon } from '@logic/Dungeon';
import { Torch } from '@logic/items/Torch';
import { LevelFeeling } from '@logic/levels/Level';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Patch } from '@logic/levels/Patch';
import { RegularLevel } from '@logic/levels/RegularLevel';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';
import { at, present, setAt } from '@shared/at';

const { WIDTH, LENGTH } = LevelGrid;

export class HallsLevel extends RegularLevel {
  constructor() {
    super();
    this.minRoomSize = 6;

    this.viewDistance = Math.max(25 - Dungeon.depth, 1);

    this.color1 = 0x801500;
    this.color2 = 0xa68521;
  }

  override create(): void {
    this.addItemToSpawn(new Torch());
    super.create();
  }

  override tilesTex(): string {
    return Assets.TILES_HALLS;
  }

  override waterTex(): string {
    return Assets.WATER_HALLS;
  }

  protected override water(): boolean[] {
    return Patch.generate(this.feeling === LevelFeeling.WATER ? 0.55 : 0.4, 6);
  }

  protected override grass(): boolean[] {
    return Patch.generate(this.feeling === LevelFeeling.GRASS ? 0.55 : 0.3, 3);
  }

  protected override decorate(): void {
    const { map } = this;

    for (let i = WIDTH + 1; i < LENGTH - WIDTH - 1; i += 1) {
      if (map[i] === Terrain.EMPTY) {
        // 这时 LevelGrid.passable 还是上一层的，要按地形编号查。
        const count = LevelGrid.NEIGHBOURS8.filter(
          (n) => (Terrain.flags(at(map, i + n)) & Terrain.PASSABLE) > 0,
        ).length;
        if (Random.Int(80) < count) {
          map[i] = Terrain.EMPTY_DECO;
        }
      } else if (
        map[i] === Terrain.WALL &&
        map[i - 1] !== Terrain.WALL_DECO &&
        map[i - WIDTH] !== Terrain.WALL_DECO &&
        Random.Int(4) === 0
      ) {
        map[i] = Terrain.WALL_DECO;
      }
    }

    const roomEntrance = present(this.roomEntrance, '入口房间');
    let pos: number;
    do {
      pos = roomEntrance.random();
    } while (pos === this.entrance);
    setAt(this.map, pos, Terrain.SIGN);
  }

  override tileName(tile: number): string {
    switch (tile) {
      case Terrain.WATER:
        return t('HallsLevel.waterName');
      case Terrain.GRASS:
        return t('HallsLevel.grassName');
      case Terrain.HIGH_GRASS:
        return t('HallsLevel.highGrassName');
      case Terrain.STATUE:
      case Terrain.STATUE_SP:
        return t('HallsLevel.statueName');
      default:
        return super.tileName(tile);
    }
  }

  override tileDesc(tile: number): string {
    switch (tile) {
      case Terrain.WATER:
        return t('HallsLevel.waterDesc');
      case Terrain.STATUE:
      case Terrain.STATUE_SP:
        return t('HallsLevel.statueDesc');
      case Terrain.BOOKSHELF:
        return t('HallsLevel.bookshelfDesc');
      default:
        return super.tileDesc(tile);
    }
  }
}
