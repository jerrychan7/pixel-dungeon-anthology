// 对应 [LastShopLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/LastShopLevel.java#LastShopLevel,L35-L38,tilesTex,waterTex,build,decorate,createMobs,respawner,createItems,randomRespawnCell,tileName,tileDesc,water,grass)。
// addVisuals 归画面。build 里选入口和出口的循环抽成了 chooseShopEnds 和 pickRoom。

import { t } from '@logic/levels/i18n';
import type { Actor } from '@logic/actors/Actor';
import type { Room } from '@logic/levels/Room';
import { Assets } from '@content/Assets';
import { ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { Bones } from '@logic/Bones';
import { HeapType } from '@logic/items/HeapType';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Patch } from '@logic/levels/Patch';
import { RegularLevel } from '@logic/levels/RegularLevel';
import { RoomType } from '@logic/levels/RoomType';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';
import { present, setAt } from '@shared/at';
import { Graph } from '@shared/Graph';

export class LastShopLevel extends RegularLevel {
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

  protected override build(): boolean {
    // 原版不看返回值。房间的边长不超过上限，至少切成 12 个，不会不够。
    this.initRooms();

    const ends = this.chooseShopEnds();
    if (ends === null) {
      return false;
    }
    const { entrance, exit } = ends;

    entrance.type = RoomType.ENTRANCE;
    exit.type = RoomType.EXIT;

    Graph.buildDistanceMap(this.rooms, exit);
    const first = present(Graph.buildPath(this.rooms, entrance, exit), '入口到出口的路');

    Graph.setPrice(first, entrance.distance());

    Graph.buildDistanceMap(this.rooms, exit);
    const path = present(Graph.buildPath(this.rooms, entrance, exit), '入口到出口的路');

    // 只连第二次找到的路。
    let room = entrance;
    for (const next of path) {
      room.connect(next);
      room = next;
    }

    let roomShop: Room | null = null;
    let shopSquare = 0;
    for (const r of this.rooms) {
      if (r.type === RoomType.NULL && r.connected.size > 0) {
        r.type = RoomType.PASSAGE;
        if (r.square() > shopSquare) {
          roomShop = r;
          shopSquare = r.square();
        }
      }
    }

    if (roomShop === null || shopSquare < 30) {
      return false;
    }
    roomShop.type = ImpQuest.isCompleted() ? RoomType.SHOP : RoomType.STANDARD;

    this.paint();

    this.paintWater();
    this.paintGrass();

    return true;
  }

  // build 的一段：选入口房间和出口房间。次数用完时返回 null。
  private chooseShopEnds(): { entrance: Room; exit: Room } | null {
    const minDistance = Math.trunc(Math.sqrt(this.rooms.size));
    for (let retry = 0; ; retry += 1) {
      const entrance = this.pickRoom((r) => r.width() >= 4 && r.height() >= 4);
      if (entrance === null) {
        return null;
      }
      const exit = this.pickRoom(
        (r) => r !== entrance && r.width() >= 6 && r.height() >= 6 && r.top !== 0,
      );
      if (exit === null) {
        return null;
      }
      this.roomEntrance = entrance;
      this.roomExit = exit;

      Graph.buildDistanceMap(this.rooms, exit);
      const path = present(Graph.buildPath(this.rooms, entrance, exit), '入口到出口的路');

      // 先看次数，再看距离：第 12 次即使距离合格也不要。
      if (retry > 10) {
        return null;
      }
      if (path.length >= minDistance) {
        return { entrance, exit };
      }
    }
  }

  // 随机取一个合格的房间，最多取 11 次。
  private pickRoom(fits: (room: Room) => boolean): Room | null {
    for (let i = 0; i < 11; i += 1) {
      const room = present(Random.elementOfCollection(this.rooms), '房间');
      if (fits(room)) {
        return room;
      }
    }
    return null;
  }

  protected override decorate(): void {
    const { map } = this;

    for (let i = 0; i < LevelGrid.LENGTH; i += 1) {
      if (map[i] === Terrain.EMPTY && Random.Int(10) === 0) {
        map[i] = Terrain.EMPTY_DECO;
      } else if (map[i] === Terrain.WALL && Random.Int(8) === 0) {
        map[i] = Terrain.WALL_DECO;
      } else if (map[i] === Terrain.SECRET_DOOR) {
        map[i] = Terrain.DOOR;
      }
    }

    if (ImpQuest.isCompleted()) {
      const roomEntrance = present(this.roomEntrance, '入口房间');
      let pos: number;
      do {
        pos = roomEntrance.random();
      } while (pos === this.entrance);
      setAt(this.map, pos, Terrain.SIGN);
    }
  }

  protected override createMobs(): void {
    // 这一层没有怪物。
  }

  override respawner(): Actor | null {
    return null;
  }

  // itemsToSpawn 里准备好的物品不放下去，和原版一样。
  protected override createItems(): void {
    const item = Bones.get();
    if (item !== null) {
      const roomEntrance = present(this.roomEntrance, '入口房间');
      let pos: number;
      do {
        pos = roomEntrance.random();
      } while (pos === this.entrance || this.map[pos] === Terrain.SIGN);
      this.drop(item, pos).type = HeapType.SKELETON;
    }
  }

  override randomRespawnCell(): number {
    return -1;
  }

  override tileName(tile: number): string {
    switch (tile) {
      case Terrain.WATER:
        return t('LastShopLevel.waterName');
      case Terrain.HIGH_GRASS:
        return t('LastShopLevel.highGrassName');
      default:
        return super.tileName(tile);
    }
  }

  override tileDesc(tile: number): string {
    switch (tile) {
      case Terrain.ENTRANCE:
        return t('LastShopLevel.entranceDesc');
      case Terrain.EXIT:
        return t('LastShopLevel.exitDesc');
      case Terrain.WALL_DECO:
      case Terrain.EMPTY_DECO:
        return t('LastShopLevel.decoDesc');
      case Terrain.EMPTY_SP:
        return t('LastShopLevel.carpetDesc');
      default:
        return super.tileDesc(tile);
    }
  }

  protected override water(): boolean[] {
    return Patch.generate(0.35, 4);
  }

  protected override grass(): boolean[] {
    return Patch.generate(0.3, 3);
  }
}
