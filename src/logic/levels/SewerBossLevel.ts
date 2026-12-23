// 对应 [SewerBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/SewerBossLevel.java#SewerBossLevel,stairs,tilesTex,waterTex,build,water,grass,decorate,createMobs,respawner,createItems,seal,unseal,STAIRS,storeInBundle,restoreFromBundle,tileName,tileDesc)。
// addVisuals 归画面。

import { t } from '@logic/levels/i18n';
import type { Actor } from '@logic/actors/Actor';
import type { Bundle } from '@logic/Bundlable';
import { Assets } from '@content/Assets';
import { Bestiary } from '@logic/actors/mobs/Bestiary';
import { Bones } from '@logic/Bones';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { HeapType } from '@logic/items/HeapType';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Patch } from '@logic/levels/Patch';
import { RegularLevel } from '@logic/levels/RegularLevel';
import { type Room } from '@logic/levels/Room';
import { RoomType } from '@logic/levels/RoomType';
import { Terrain } from '@logic/levels/Terrain';
import { notify, Random } from '@logic/outside';
import { at, present, setAt } from '@shared/at';
import { Graph } from '@shared/Graph';

const { WIDTH } = LevelGrid;

const STAIRS = 'stairs';

export class SewerBossLevel extends RegularLevel {
  // 入口被封住时，记着它原来的格子；0 表示没有封。
  private stairs = 0;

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

  protected override build(): boolean {
    this.initRooms();

    if (!this.chooseRooms()) {
      return false;
    }
    const roomEntrance = present(this.roomEntrance, '入口房间');
    const roomExit = present(this.roomExit, '出口房间');

    roomEntrance.type = RoomType.ENTRANCE;
    roomExit.type = RoomType.BOSS_EXIT;

    Graph.buildDistanceMap(this.rooms, roomExit);
    let path = present(Graph.buildPath(this.rooms, roomEntrance, roomExit), '入口到出口的路');

    Graph.setPrice(path, roomEntrance.distance());

    Graph.buildDistanceMap(this.rooms, roomExit);
    path = present(Graph.buildPath(this.rooms, roomEntrance, roomExit), '入口到出口的路');

    let room = roomEntrance;
    for (const next of path) {
      room.connect(next);
      room = next;
    }

    // 这时出口房间只有一个连接，要在加鼠王房间之前取。
    room = at([...roomExit.connected.keys()], 0);
    if (roomExit.top === room.bottom) {
      return false;
    }

    for (const r of this.rooms) {
      if (r.type === RoomType.NULL && r.connected.size > 0) {
        r.type = RoomType.TUNNEL;
      }
    }

    this.addKingsRoom(roomExit);

    this.paint();

    this.paintWater();
    this.paintGrass();

    this.placeTraps();

    return true;
  }

  // build 的一段：随机挑入口房间和出口房间，直到隔得够远。试得太多时返回 false。
  private chooseRooms(): boolean {
    const minDistance = Math.trunc(Math.sqrt(this.rooms.size));
    let retry = 0;
    let distance: number;
    do {
      const roomEntrance = this.tryRooms((room) => room.width() >= 4 && room.height() >= 4);
      if (roomEntrance === null) {
        return false;
      }
      this.roomEntrance = roomEntrance;

      const roomExit = this.tryRooms(
        (room) =>
          room !== roomEntrance && room.width() >= 6 && room.height() >= 6 && room.top !== 0,
      );
      if (roomExit === null) {
        return false;
      }
      this.roomExit = roomExit;

      Graph.buildDistanceMap(this.rooms, roomExit);
      distance = roomEntrance.distance();

      if (retry > 10) {
        return false;
      }
      retry += 1;
    } while (distance < minDistance);
    return true;
  }

  // 最多挑 11 次，都不合格时返回 null。
  private tryRooms(fits: (room: Room) => boolean): Room | null {
    for (let i = 0; i < 11; i += 1) {
      const room = present(Random.elementOfCollection(this.rooms), '随机挑的房间');
      if (fits(room)) {
        return room;
      }
    }
    return null;
  }

  // build 的一段：出口房间左、右、下三面还没有连接的房间里，随机挑一个给鼠王。
  private addKingsRoom(roomExit: Room): void {
    const candidates = [...roomExit.neigbours].filter(
      (r) =>
        !roomExit.connected.has(r) &&
        (roomExit.left === r.right || roomExit.right === r.left || roomExit.bottom === r.top),
    );
    const kingsRoom = Random.elementOfCollection(candidates);
    if (kingsRoom !== null) {
      kingsRoom.connect(roomExit);
      kingsRoom.type = RoomType.RAT_KING;
    }
  }

  protected override water(): boolean[] {
    return Patch.generate(0.5, 5);
  }

  protected override grass(): boolean[] {
    return Patch.generate(0.4, 4);
  }

  protected override decorate(): void {
    const { map } = this;
    const roomExit = present(this.roomExit, '出口房间');
    const start = roomExit.top * WIDTH + roomExit.left + 1;
    const end = start + roomExit.width() - 1;
    for (let i = start; i < end; i += 1) {
      if (i === this.exit) {
        setAt(map, i + WIDTH, Terrain.EMPTY);
      } else {
        setAt(map, i, Terrain.WALL_DECO);
        setAt(map, i + WIDTH, Terrain.WATER);
      }
    }

    const roomEntrance = present(this.roomEntrance, '入口房间');
    let pos: number;
    do {
      pos = roomEntrance.random();
    } while (pos === this.entrance);
    setAt(map, pos, Terrain.SIGN);
  }

  protected override createMobs(): void {
    const mob = Bestiary.mob(Dungeon.depth);
    mob.pos = present(this.roomExit, '出口房间').random();
    this.mobs.add(mob);
  }

  override respawner(): Actor | null {
    return null;
  }

  protected override createItems(): void {
    const item = Bones.get();
    if (item !== null) {
      const roomEntrance = present(this.roomEntrance, '入口房间');
      let pos: number;
      do {
        pos = roomEntrance.random();
      } while (pos === this.entrance || at(this.map, pos) === Terrain.SIGN);
      this.drop(item, pos).type = HeapType.SKELETON;
    }
  }

  // 软泥怪每次移动都调用，只有第一次有作用。
  seal(): void {
    if (this.entrance !== 0) {
      this.set(this.entrance, Terrain.WATER_TILES);
      GameScene.updateMap(this.entrance);
      notify({ kind: 'ripple', cell: this.entrance });

      this.stairs = this.entrance;
      this.entrance = 0;
    }
  }

  unseal(): void {
    if (this.stairs !== 0) {
      this.entrance = this.stairs;
      this.stairs = 0;

      this.set(this.entrance, Terrain.ENTRANCE);
      GameScene.updateMap(this.entrance);
    }
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(STAIRS, this.stairs);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.stairs = bundle.getInt(STAIRS);
  }

  override tileName(tile: number): string {
    switch (tile) {
      case Terrain.WATER:
        return t('SewerBossLevel.waterName');
      default:
        return super.tileName(tile);
    }
  }

  override tileDesc(tile: number): string {
    switch (tile) {
      case Terrain.EMPTY_DECO:
        return t('SewerBossLevel.emptyDecoDesc');
      default:
        return super.tileDesc(tile);
    }
  }
}
