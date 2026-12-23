// 对应 [PrisonLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonLevel.java#PrisonLevel,L34-L37,tilesTex,waterTex,water,grass,assignRoomType,createMobs,decorate,tileName,tileDesc)。
// 火把和 addVisuals 归画面。

import { t } from '@logic/levels/i18n';
import { Assets } from '@content/Assets';
import { WandmakerQuest } from '@logic/actors/mobs/npcs/Wandmaker';
import { LevelFeeling } from '@logic/levels/Level';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Patch } from '@logic/levels/Patch';
import { RegularLevel } from '@logic/levels/RegularLevel';
import { RoomType } from '@logic/levels/RoomType';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';
import { present, setAt } from '@shared/at';

const { WIDTH, LENGTH } = LevelGrid;

export class PrisonLevel extends RegularLevel {
  constructor() {
    super();
    this.color1 = 0x6a723d;
    this.color2 = 0x88924c;
  }

  override tilesTex(): string {
    return Assets.TILES_PRISON;
  }

  override waterTex(): string {
    return Assets.WATER_PRISON;
  }

  protected override water(): boolean[] {
    return Patch.generate(this.feeling === LevelFeeling.WATER ? 0.65 : 0.45, 4);
  }

  protected override grass(): boolean[] {
    return Patch.generate(this.feeling === LevelFeeling.GRASS ? 0.6 : 0.4, 3);
  }

  protected override assignRoomType(): void {
    super.assignRoomType();

    for (const r of this.rooms) {
      if (r.type === RoomType.TUNNEL) {
        r.type = RoomType.PASSAGE;
      }
    }
  }

  protected override createMobs(): void {
    super.createMobs();

    // 从存档恢复以后入口房间是 null。原版只有真的要放法杖匠时才用到它、抛空指针，所以这里不先检查。
    WandmakerQuest.spawn(this, this.roomEntrance);
  }

  // decorate 的两段抽成了 stainFloor 和 hangTorches。
  protected override decorate(): void {
    this.stainFloor();
    this.hangTorches();

    const roomEntrance = present(this.roomEntrance, '入口房间');
    let pos: number;
    do {
      pos = roomEntrance.random();
    } while (pos === this.entrance);
    setAt(this.map, pos, Terrain.SIGN);
  }

  private stainFloor(): void {
    const { map } = this;

    for (let i = WIDTH + 1; i < LENGTH - WIDTH - 1; i += 1) {
      if (map[i] === Terrain.EMPTY && Random.Float() < this.stainChance(i)) {
        map[i] = Terrain.EMPTY_DECO;
      }
    }
  }

  // 四个角里，相邻的两面都是墙的每个加 0.2。
  private stainChance(cell: number): number {
    let c = 0.05;
    for (const side of [+1, -1]) {
      for (const row of [+WIDTH, -WIDTH]) {
        if (this.map[cell + side] === Terrain.WALL && this.map[cell + row] === Terrain.WALL) {
          c += 0.2;
        }
      }
    }
    return c;
  }

  // 装火把的墙。
  private hangTorches(): void {
    const { map } = this;

    for (let i = 0; i < WIDTH; i += 1) {
      if (map[i] === Terrain.WALL && this.isFloor(i + WIDTH) && Random.Int(6) === 0) {
        map[i] = Terrain.WALL_DECO;
      }
    }

    for (let i = WIDTH; i < LENGTH - WIDTH; i += 1) {
      if (
        map[i] === Terrain.WALL &&
        map[i - WIDTH] === Terrain.WALL &&
        this.isFloor(i + WIDTH) &&
        Random.Int(3) === 0
      ) {
        map[i] = Terrain.WALL_DECO;
      }
    }
  }

  private isFloor(cell: number): boolean {
    return this.map[cell] === Terrain.EMPTY || this.map[cell] === Terrain.EMPTY_SP;
  }

  override tileName(tile: number): string {
    switch (tile) {
      case Terrain.WATER:
        return t('PrisonLevel.waterName');
      default:
        return super.tileName(tile);
    }
  }

  override tileDesc(tile: number): string {
    switch (tile) {
      case Terrain.EMPTY_DECO:
        return t('PrisonLevel.emptyDecoDesc');
      case Terrain.BOOKSHELF:
        return t('PrisonLevel.bookshelfDesc');
      default:
        return super.tileDesc(tile);
    }
  }
}
