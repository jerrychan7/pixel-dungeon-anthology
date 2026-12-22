// 对应 [CityLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityLevel.java#CityLevel,L33-L36,tilesTex,waterTex,water,grass,assignRoomType,decorate,createItems,tileName,tileDesc)。
// 烟和 addVisuals 归画面。

import { Assets } from '@content/Assets';
import { ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { LevelFeeling } from '@logic/levels/Level';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Patch } from '@logic/levels/Patch';
import { RegularLevel } from '@logic/levels/RegularLevel';
import { RoomType } from '@logic/levels/RoomType';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';
import { present, setAt } from '@shared/at';

export class CityLevel extends RegularLevel {
  constructor() {
    super();
    this.color1 = 0x4b6636;
    this.color2 = 0xf2f2f2;
  }

  override tilesTex(): string {
    return Assets.TILES_CITY;
  }

  override waterTex(): string {
    return Assets.WATER_CITY;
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

  protected override decorate(): void {
    const { map } = this;

    for (let i = 0; i < LevelGrid.LENGTH; i += 1) {
      if (map[i] === Terrain.EMPTY && Random.Int(10) === 0) {
        map[i] = Terrain.EMPTY_DECO;
      } else if (map[i] === Terrain.WALL && Random.Int(8) === 0) {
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

  protected override createItems(): void {
    super.createItems();

    ImpQuest.spawn(this);
  }

  override tileName(tile: number): string {
    switch (tile) {
      case Terrain.WATER:
        return 'Suspiciously colored water';
      case Terrain.HIGH_GRASS:
        return 'High blooming flowers';
      default:
        return super.tileName(tile);
    }
  }

  override tileDesc(tile: number): string {
    switch (tile) {
      case Terrain.ENTRANCE:
        return 'A ramp leads up to the upper depth.';
      case Terrain.EXIT:
        return 'A ramp leads down to the lower depth.';
      case Terrain.WALL_DECO:
      case Terrain.EMPTY_DECO:
        return 'Several tiles are missing here.';
      case Terrain.EMPTY_SP:
        return 'Thick carpet covers the floor.';
      case Terrain.STATUE:
      case Terrain.STATUE_SP:
        return 'The statue depicts some dwarf standing in a heroic stance.';
      case Terrain.BOOKSHELF:
        return 'The rows of books on different disciplines fill the bookshelf.';
      default:
        return super.tileDesc(tile);
    }
  }
}
