// 对应 [SewerLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerLevel.java#SewerLevel,L36-L39,tilesTex,waterTex,water,grass,decorate,createMobs,createItems,tileName,tileDesc)。
// 出水口、水滴和 addVisuals 归画面。

import { t } from '@logic/levels/i18n';
import { Assets } from '@content/Assets';
import { GhostQuest } from '@logic/actors/mobs/npcs/Ghost';
import { Dungeon } from '@logic/Dungeon';
import { DewVial } from '@logic/items/DewVial';
import { LevelFeeling } from '@logic/levels/Level';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Patch } from '@logic/levels/Patch';
import { RegularLevel } from '@logic/levels/RegularLevel';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';
import { present, setAt } from '@shared/at';

const { WIDTH, LENGTH } = LevelGrid;

export class SewerLevel extends RegularLevel {
  constructor() {
    super();
    this.color1 = 0x48763c;
    this.color2 = 0x59994a;
  }

  override tilesTex(): string {
    return Assets.TILES_SEWERS;
  }

  override waterTex(): string {
    return Assets.WATER_SEWERS;
  }

  protected override water(): boolean[] {
    return Patch.generate(this.feeling === LevelFeeling.WATER ? 0.6 : 0.45, 5);
  }

  protected override grass(): boolean[] {
    return Patch.generate(this.feeling === LevelFeeling.GRASS ? 0.6 : 0.4, 4);
  }

  protected override decorate(): void {
    const { map } = this;

    for (let i = 0; i < WIDTH; i += 1) {
      if (map[i] === Terrain.WALL && map[i + WIDTH] === Terrain.WATER && Random.Int(4) === 0) {
        map[i] = Terrain.WALL_DECO;
      }
    }

    for (let i = WIDTH; i < LENGTH - WIDTH; i += 1) {
      if (
        map[i] === Terrain.WALL &&
        map[i - WIDTH] === Terrain.WALL &&
        map[i + WIDTH] === Terrain.WATER &&
        Random.Int(2) === 0
      ) {
        map[i] = Terrain.WALL_DECO;
      }
    }

    for (let i = WIDTH + 1; i < LENGTH - WIDTH - 1; i += 1) {
      if (map[i] === Terrain.EMPTY) {
        const count = LevelGrid.NEIGHBOURS4.filter((n) => map[i + n] === Terrain.WALL).length;
        // 旁边没有墙时也取随机数。
        if (Random.Int(16) < count * count) {
          map[i] = Terrain.EMPTY_DECO;
        }
      }
    }

    const roomEntrance = present(this.roomEntrance, '入口房间');
    let pos: number;
    do {
      pos = roomEntrance.random();
    } while (pos === this.entrance);
    setAt(this.map, pos, Terrain.SIGN);
  }

  protected override createMobs(): void {
    super.createMobs();

    GhostQuest.spawn(this);
  }

  protected override createItems(): void {
    // 第 4 层的参数是 0，不取随机数，结果是 0。
    if (Dungeon.dewVial && Random.Int(4 - Dungeon.depth) === 0) {
      this.addItemToSpawn(new DewVial());
      Dungeon.dewVial = false;
    }

    super.createItems();
  }

  override tileName(tile: number): string {
    switch (tile) {
      case Terrain.WATER:
        return t('SewerLevel.waterName');
      default:
        return super.tileName(tile);
    }
  }

  override tileDesc(tile: number): string {
    switch (tile) {
      case Terrain.EMPTY_DECO:
        return t('SewerLevel.emptyDecoDesc');
      case Terrain.BOOKSHELF:
        return t('SewerLevel.bookshelfDesc');
      default:
        return super.tileDesc(tile);
    }
  }
}
