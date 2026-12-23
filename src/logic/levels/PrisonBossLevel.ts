// 对应 [PrisonBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/PrisonBossLevel.java#PrisonBossLevel,anteroom,arenaDoor,enteredArena,keyDropped,tilesTex,waterTex,ARENA,DOOR,ENTERED,DROPPED,storeInBundle,restoreFromBundle,build,water,grass,paintDoors,placeTraps,decorate,createMobs,respawner,createItems,press,drop,randomRespawnCell,tileName,tileDesc)。
// addVisuals 归画面。

import { t } from '@logic/levels/i18n';
import type { Char } from '@logic/actors/Char';
import type { Bundle } from '@logic/Bundlable';
import type { Heap } from '@logic/items/Heap';
import type { Item } from '@logic/items/Item';
import { Assets } from '@content/Assets';
import { Actor } from '@logic/actors/Actor';
import { Bestiary } from '@logic/actors/mobs/Bestiary';
import { Bones } from '@logic/Bones';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { HeapType } from '@logic/items/HeapType';
import { IronKey } from '@logic/items/keys/IronKey';
import { SkeletonKey } from '@logic/items/keys/SkeletonKey';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Painter } from '@logic/levels/painters/Painter';
import { Patch } from '@logic/levels/Patch';
import { RegularLevel } from '@logic/levels/RegularLevel';
import { Room } from '@logic/levels/Room';
import { RoomType } from '@logic/levels/RoomType';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';
import { at, present, setAt } from '@shared/at';
import { Graph } from '@shared/Graph';

const { WIDTH, LENGTH } = LevelGrid;

const ARENA = 'arena';
const DOOR = 'door';
const ENTERED = 'entered';
// 原版就多写了一个 p。
const DROPPED = 'droppped';

export class PrisonBossLevel extends RegularLevel {
  private anteroom: Room | null = null;
  private arenaDoor = 0;

  private enteredArena = false;
  private keyDropped = false;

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

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(ARENA, this.roomExit);
    bundle.put(DOOR, this.arenaDoor);
    bundle.put(ENTERED, this.enteredArena);
    bundle.put(DROPPED, this.keyDropped);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    const arena = bundle.get(ARENA);
    if (!(arena instanceof Room)) {
      throw new TypeError('存档里监狱首领层的 arena 不是房间。');
    }
    this.roomExit = arena;
    this.arenaDoor = bundle.getInt(DOOR);
    this.enteredArena = bundle.getBoolean(ENTERED);
    this.keyDropped = bundle.getBoolean(DROPPED);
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

    let path = present(Graph.buildPath(this.rooms, roomEntrance, roomExit), '入口到出口的路');
    Graph.setPrice(path, roomEntrance.distance());

    Graph.buildDistanceMap(this.rooms, roomExit);
    path = present(Graph.buildPath(this.rooms, roomEntrance, roomExit), '入口到出口的路');

    this.anteroom = at(path, path.length - 2);
    this.anteroom.type = RoomType.STANDARD;

    let room = roomEntrance;
    for (const next of path) {
      room.connect(next);
      room = next;
    }

    for (const r of this.rooms) {
      if (r.type === RoomType.NULL && r.connected.size > 0) {
        r.type = RoomType.PASSAGE;
      }
    }

    this.paint();

    // 出口房间只有一个连接。它的门在上边墙时重来。
    if (roomExit.entrance().y === roomExit.top) {
      return false;
    }

    this.paintWater();
    this.paintGrass();

    this.placeTraps();

    return true;
  }

  // build 的一段：随机挑入口房间和出口房间，直到路够长。试得太多时返回 false。
  private chooseRooms(): boolean {
    let distance: number;
    let retry = 0;
    do {
      if (retry > 10) {
        return false;
      }
      retry += 1;

      const roomEntrance = this.tryRooms((room) => room.width() >= 4 && room.height() >= 4);
      if (roomEntrance === null) {
        return false;
      }
      this.roomEntrance = roomEntrance;

      const roomExit = this.tryRooms(
        (room) =>
          room !== roomEntrance && room.width() >= 7 && room.height() >= 7 && room.top !== 0,
      );
      if (roomExit === null) {
        return false;
      }
      this.roomExit = roomExit;

      Graph.buildDistanceMap(this.rooms, roomExit);
      distance = present(
        Graph.buildPath(this.rooms, roomEntrance, roomExit),
        '入口到出口的路',
      ).length;
    } while (distance < 3);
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

  protected override water(): boolean[] {
    return Patch.generate(0.45, 5);
  }

  protected override grass(): boolean[] {
    return Patch.generate(0.3, 4);
  }

  protected override paintDoors(r: Room): void {
    if (r.type === RoomType.NULL) {
      return;
    }
    for (const [n, connected] of r.connected) {
      const door = present(connected, '房间的门');

      if (r.type === RoomType.PASSAGE && n.type === RoomType.PASSAGE) {
        Painter.set(this, door, Terrain.EMPTY);
      } else {
        Painter.set(this, door, Terrain.DOOR);
      }
    }
  }

  protected override placeTraps(): void {
    const nTraps = this.nTraps();

    for (let i = 0; i < nTraps; i += 1) {
      const trapPos = Random.Int(LENGTH);

      if (at(this.map, trapPos) === Terrain.EMPTY) {
        setAt(this.map, trapPos, Terrain.POISON_TRAP);
      }
    }
  }

  protected override decorate(): void {
    this.stainFloor();
    this.decorateWalls();

    const roomEntrance = present(this.roomEntrance, '入口房间');
    let pos: number;
    do {
      pos = roomEntrance.random();
    } while (pos === this.entrance);
    setAt(this.map, pos, Terrain.SIGN);

    const roomExit = present(this.roomExit, '出口房间');
    const door = roomExit.entrance();
    this.arenaDoor = door.x + door.y * WIDTH;
    Painter.set(this, this.arenaDoor, Terrain.LOCKED_DOOR);

    // 靠墙的一圈不填。天狗跳走时把这些格子变成毒镖陷阱。
    Painter.fill(
      this,
      roomExit.left + 2,
      roomExit.top + 2,
      roomExit.width() - 3,
      roomExit.height() - 3,
      Terrain.INACTIVE_TRAP,
    );
  }

  // decorate 的一段：地上的血迹。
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
    const { map } = this;
    let c = 0.15;
    for (const side of [+1, -1]) {
      for (const row of [+WIDTH, -WIDTH]) {
        if (map[cell + side] === Terrain.WALL && map[cell + row] === Terrain.WALL) {
          c += 0.2;
        }
      }
    }
    return c;
  }

  // decorate 的一段：墙上的火把。
  private decorateWalls(): void {
    const { map } = this;

    for (let i = 0; i < WIDTH; i += 1) {
      if (map[i] === Terrain.WALL && this.isFloor(i + WIDTH) && Random.Int(4) === 0) {
        map[i] = Terrain.WALL_DECO;
      }
    }

    for (let i = WIDTH; i < LENGTH - WIDTH; i += 1) {
      if (
        map[i] === Terrain.WALL &&
        map[i - WIDTH] === Terrain.WALL &&
        this.isFloor(i + WIDTH) &&
        Random.Int(2) === 0
      ) {
        map[i] = Terrain.WALL_DECO;
      }
    }
  }

  private isFloor(cell: number): boolean {
    return this.map[cell] === Terrain.EMPTY || this.map[cell] === Terrain.EMPTY_SP;
  }

  protected override createMobs(): void {
    // 天狗在英雄走进竞技场时才造。
  }

  override respawner(): Actor | null {
    return null;
  }

  protected override createItems(): void {
    const anteroom = present(this.anteroom, '竞技场前面的房间');
    let keyPos = anteroom.random();
    while (!at(LevelGrid.passable, keyPos)) {
      keyPos = anteroom.random();
    }
    this.drop(new IronKey(), keyPos).type = HeapType.CHEST;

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

  override press(cell: number, ch: Char | null): void {
    super.press(cell, ch);

    const roomExit = present(this.roomExit, '出口房间');
    if (ch === Dungeon.hero && !this.enteredArena && roomExit.containsCell(cell)) {
      this.enteredArena = true;

      let pos: number;
      do {
        pos = roomExit.random();
      } while (pos === cell || Actor.findChar(pos) !== null);

      const boss = Bestiary.mob(Dungeon.depth);
      boss.state = boss.HUNTING;
      boss.pos = pos;
      GameScene.addMob(boss);
      boss.notice();

      this.mobPress(boss);

      this.set(this.arenaDoor, Terrain.LOCKED_DOOR);
      GameScene.updateMap(this.arenaDoor);
      Dungeon.observe();
    }
  }

  override drop(item: Item, cell: number): Heap {
    if (!this.keyDropped && item instanceof SkeletonKey) {
      this.keyDropped = true;

      this.set(this.arenaDoor, Terrain.DOOR);
      GameScene.updateMap(this.arenaDoor);
      Dungeon.observe();
    }

    return super.drop(item, cell);
  }

  override randomRespawnCell(): number {
    return -1;
  }

  override tileName(tile: number): string {
    switch (tile) {
      case Terrain.WATER:
        return t('PrisonBossLevel.waterName');
      default:
        return super.tileName(tile);
    }
  }

  override tileDesc(tile: number): string {
    switch (tile) {
      case Terrain.EMPTY_DECO:
        return t('PrisonBossLevel.emptyDecoDesc');
      default:
        return super.tileDesc(tile);
    }
  }
}
