// 对应 [RegularLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/RegularLevel.java#RegularLevel,rooms,roomEntrance,roomExit,specials,secretDoors,build,initRooms,assignRoomType,paintWater,paintGrass,water,grass,placeTraps,nTraps,trapChances,minRoomSize,maxRoomSize,split,paint,placeDoors,paintDoors,joinRooms,nMobs,createMobs,randomRespawnCell,randomDestination,createItems,randomRoom,room,randomDropCell,pitCell,storeInBundle,restoreFromBundle)。

import type { Bundle } from '@logic/Bundlable';
import { Actor } from '@logic/actors/Actor';
import { Bestiary } from '@logic/actors/mobs/Bestiary';
import { Bones } from '@logic/Bones';
import { classOf } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { Generator } from '@logic/items/Generator';
import { HeapType } from '@logic/items/HeapType';
import { Level, LevelFeeling } from '@logic/levels/Level';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Painter } from '@logic/levels/painters/Painter';
import { paintRoom } from '@logic/levels/painters/room-painters';
import { Room, RoomDoor, RoomDoorType } from '@logic/levels/Room';
import { RoomType } from '@logic/levels/RoomType';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';
import { at, present, setAt } from '@shared/at';
import { Graph } from '@shared/Graph';
import { Rect } from '@shared/Rect';

const { WIDTH, HEIGHT, LENGTH, NEIGHBOURS8 } = LevelGrid;

const ROOMS = 'rooms';

// 下标是 Random.chances 取到的陷阱种类。
const SECRET_TRAPS: readonly number[] = [
  Terrain.SECRET_TOXIC_TRAP,
  Terrain.SECRET_FIRE_TRAP,
  Terrain.SECRET_PARALYTIC_TRAP,
  Terrain.SECRET_POISON_TRAP,
  Terrain.SECRET_ALARM_TRAP,
  Terrain.SECRET_LIGHTNING_TRAP,
  Terrain.SECRET_GRIPPING_TRAP,
  Terrain.SECRET_SUMMONING_TRAP,
];

// 有接住掉落者的房间时，这一层不再出现的特殊房间。
const EXCLUDED_BY_PIT: readonly RoomType[] = [
  RoomType.ARMORY,
  RoomType.CRYPT,
  RoomType.LABORATORY,
  RoomType.LIBRARY,
  RoomType.STATUE,
  RoomType.TREASURY,
  RoomType.VAULT,
  RoomType.WEAK_FLOOR,
];

function randomFrom(rooms: Iterable<Room>): Room {
  return present(Random.elementOfCollection(rooms), '可以选的房间');
}

function removeFrom(types: RoomType[], type: RoomType): void {
  const index = types.indexOf(type);
  if (index !== -1) {
    types.splice(index, 1);
  }
}

export abstract class RegularLevel extends Level {
  protected rooms = new Set<Room>();

  // 从存档恢复以后是 null，用的时候写 present(this.roomEntrance, '入口房间')。
  protected roomEntrance: Room | null = null;
  protected roomExit: Room | null = null;

  protected specials: RoomType[] = [];

  secretDoors = 0;

  protected minRoomSize = 7;
  protected maxRoomSize = 9;

  protected override build(): boolean {
    if (!this.initRooms()) {
      return false;
    }

    const ends = this.chooseEnds();
    if (ends === null) {
      return false;
    }
    const { entrance, exit } = ends;

    entrance.type = RoomType.ENTRANCE;
    exit.type = RoomType.EXIT;

    const connected = new Set<Room>([entrance]);

    const path = this.connectPath(entrance, exit, connected);
    // 走过的房间代价变高，第二次多半会找到另一条路，形成环。
    Graph.setPrice(path, entrance.distance());
    this.connectPath(entrance, exit, connected);

    const nConnected = Math.trunc(this.rooms.size * Random.Float(0.5, 0.7));
    while (connected.size < nConnected) {
      const cr = randomFrom(connected);
      const or = randomFrom(cr.neigbours);
      if (!connected.has(or)) {
        cr.connect(or);
        connected.add(or);
      }
    }

    if (Dungeon.shopOnLevel()) {
      const shop = [...entrance.connected.keys()].find(
        (r) => r.connected.size === 1 && r.width() >= 5 && r.height() >= 5,
      );
      if (shop === undefined) {
        return false;
      }
      shop.type = RoomType.SHOP;
    }

    this.specials = [...Room.SPECIALS];
    if (Dungeon.bossLevel(Dungeon.depth + 1)) {
      removeFrom(this.specials, RoomType.WEAK_FLOOR);
    }
    this.assignRoomType();

    this.paint();
    this.paintWater();
    this.paintGrass();

    this.placeTraps();

    return true;
  }

  // build 的一段：选入口房间和出口房间。重试次数用完时返回 null。
  private chooseEnds(): { entrance: Room; exit: Room } | null {
    let entrance: Room;
    let exit: Room;
    let distance: number;
    let retry = 0;
    const minDistance = Math.trunc(Math.sqrt(this.rooms.size));
    do {
      do {
        entrance = randomFrom(this.rooms);
      } while (entrance.width() < 4 || entrance.height() < 4);

      do {
        exit = randomFrom(this.rooms);
      } while (exit === entrance || exit.width() < 4 || exit.height() < 4);

      Graph.buildDistanceMap(this.rooms, exit);
      distance = entrance.distance();

      // 先看次数，再看距离：第 12 次即使距离合格也不要。
      if (retry > 10) {
        return null;
      }
      retry += 1;
    } while (distance < minDistance);

    this.roomEntrance = entrance;
    this.roomExit = exit;
    return { entrance, exit };
  }

  // build 的一段：沿最短路把房间依次连起来，返回这条路。
  private connectPath(entrance: Room, exit: Room, connected: Set<Room>): Room[] {
    Graph.buildDistanceMap(this.rooms, exit);
    const path = present(Graph.buildPath(this.rooms, entrance, exit), '入口到出口的路');

    let room = entrance;
    for (const next of path) {
      room.connect(next);
      room = next;
      connected.add(room);
    }
    return path;
  }

  protected initRooms(): boolean {
    this.rooms = new Set();
    this.split(new Rect(0, 0, WIDTH - 1, HEIGHT - 1));

    if (this.rooms.size < 8) {
      return false;
    }

    // 原版的 HashSet 遍历次序近似随机；这里的 Set 按放入的次序，也就是从左上到右下。
    // 不打乱的话，先遍历到的房间更容易成为特殊房间，特殊房间会偏向左上。
    const ra = [...this.rooms];
    Random.shuffle(ra);
    this.rooms = new Set(ra);

    for (const [i, room] of ra.entries()) {
      for (const other of ra.slice(i + 1)) {
        room.addNeigbour(other);
      }
    }

    return true;
  }

  protected assignRoomType(): void {
    let specialRooms = 0;

    for (const r of this.rooms) {
      if (r.type === RoomType.NULL && r.connected.size === 1) {
        if (
          this.specials.length > 0 &&
          r.width() > 3 &&
          r.height() > 3 &&
          Random.Int(specialRooms * specialRooms + 2) === 0
        ) {
          r.type = this.chooseSpecial();
          Room.useType(r.type);
          removeFrom(this.specials, r.type);
          specialRooms += 1;
        } else if (Random.Int(2) === 0) {
          RegularLevel.connectOneMore(r);
        }
      }
    }

    let count = 0;
    for (const r of this.rooms) {
      if (r.type === RoomType.NULL) {
        const connections = r.connected.size;
        if (connections > 0) {
          if (Random.Int(connections * connections) === 0) {
            r.type = RoomType.STANDARD;
            count += 1;
          } else {
            r.type = RoomType.TUNNEL;
          }
        }
      }
    }

    // 没有次数上限，通道不够时会一直转，和原版一样。
    while (count < 4) {
      const r = this.randomRoom(RoomType.TUNNEL, 1);
      if (r !== null) {
        r.type = RoomType.STANDARD;
        count += 1;
      }
    }
  }

  // assignRoomType 的一段：给一个房间选特殊类型。
  private chooseSpecial(): RoomType {
    if (Level.pitRoomNeeded) {
      Level.pitRoomNeeded = false;
      for (const type of EXCLUDED_BY_PIT) {
        removeFrom(this.specials, type);
      }
      return RoomType.PIT;
    }

    if (Dungeon.depth % 5 === 2 && this.specials.includes(RoomType.LABORATORY)) {
      return RoomType.LABORATORY;
    }

    const n = this.specials.length;
    const type = at(this.specials, Math.min(Random.Int(n), Random.Int(n)));
    if (type === RoomType.WEAK_FLOOR) {
      Level.weakFloorCreated = true;
    }
    return type;
  }

  // assignRoomType 的一段：再连一个相邻的房间，不连特殊房间。
  private static connectOneMore(r: Room): void {
    const neigbours = [...r.neigbours].filter(
      (n) => !r.connected.has(n) && !Room.SPECIALS.includes(n.type) && n.type !== RoomType.PIT,
    );
    if (neigbours.length > 1) {
      r.connect(randomFrom(neigbours));
    }
  }

  protected paintWater(): void {
    const lake = this.water();
    for (let i = 0; i < LENGTH; i += 1) {
      if (this.map[i] === Terrain.EMPTY && at(lake, i)) {
        this.map[i] = Terrain.WATER;
      }
    }
  }

  protected paintGrass(): void {
    const grass = this.grass();

    if (this.feeling === LevelFeeling.GRASS) {
      for (const room of this.rooms) {
        if (
          room.type !== RoomType.NULL &&
          room.type !== RoomType.PASSAGE &&
          room.type !== RoomType.TUNNEL
        ) {
          setAt(grass, room.left + 1 + (room.top + 1) * WIDTH, true);
          setAt(grass, room.right - 1 + (room.top + 1) * WIDTH, true);
          setAt(grass, room.left + 1 + (room.bottom - 1) * WIDTH, true);
          setAt(grass, room.right - 1 + (room.bottom - 1) * WIDTH, true);
        }
      }
    }

    for (let i = WIDTH + 1; i < LENGTH - WIDTH - 1; i += 1) {
      if (this.map[i] === Terrain.EMPTY && at(grass, i)) {
        let count = 1;
        for (const n of NEIGHBOURS8) {
          if (at(grass, i + n)) {
            count += 1;
          }
        }
        this.map[i] = Random.Float() < count / 12 ? Terrain.HIGH_GRASS : Terrain.GRASS;
      }
    }
  }

  protected abstract water(): boolean[];

  protected abstract grass(): boolean[];

  protected placeTraps(): void {
    const nTraps = this.nTraps();
    const trapChances = this.trapChances();

    for (let i = 0; i < nTraps; i += 1) {
      const trapPos = Random.Int(LENGTH);

      if (this.map[trapPos] === Terrain.EMPTY) {
        this.map[trapPos] = at(SECRET_TRAPS, Random.chances(trapChances));
      }
    }
  }

  protected nTraps(): number {
    return Dungeon.depth <= 1 ? 0 : Random.Int(1, this.rooms.size + Dungeon.depth);
  }

  protected trapChances(): number[] {
    return [1, 1, 1, 1, 1, 1, 1, 1];
  }

  protected split(rect: Rect): void {
    const w = rect.width();
    const h = rect.height();

    if (w > this.maxRoomSize && h < this.minRoomSize) {
      this.splitAcross(rect);
    } else if (h > this.maxRoomSize && w < this.minRoomSize) {
      this.splitDown(rect);
    } else if (
      // 原版是整数除法：只有正好是下限乘下限的矩形得到 1，更大的都得到 0。先取随机数，再看别的条件。
      (Random.Float() <= Math.trunc((this.minRoomSize * this.minRoomSize) / rect.square()) &&
        w <= this.maxRoomSize &&
        h <= this.maxRoomSize) ||
      w < this.minRoomSize ||
      h < this.minRoomSize
    ) {
      this.rooms.add(new Room().set(rect));
    } else if (Random.Float() < (w - 2) / (w + h - 4)) {
      this.splitAcross(rect);
    } else {
      this.splitDown(rect);
    }
  }

  // split 的一段：切成左右两块，两块共用一条边。
  private splitAcross(rect: Rect): void {
    const vw = Random.Int(rect.left + 3, rect.right - 3);
    this.split(new Rect(rect.left, rect.top, vw, rect.bottom));
    this.split(new Rect(vw, rect.top, rect.right, rect.bottom));
  }

  // split 的一段：切成上下两块。
  private splitDown(rect: Rect): void {
    const vh = Random.Int(rect.top + 3, rect.bottom - 3);
    this.split(new Rect(rect.left, rect.top, rect.right, vh));
    this.split(new Rect(rect.left, vh, rect.right, rect.bottom));
  }

  protected paint(): void {
    for (const r of this.rooms) {
      if (r.type !== RoomType.NULL) {
        RegularLevel.placeDoors(r);
        paintRoom(this, r);
      } else if (this.feeling === LevelFeeling.CHASM && Random.Int(2) === 0) {
        Painter.fillRect(this, r, Terrain.WALL);
      }
    }

    // 每个门会画两遍，因为两边的房间各遍历一次。随机的以第二遍为准，secretDoors 两遍都算，和原版一样。
    for (const r of this.rooms) {
      this.paintDoors(r);
    }
  }

  private static placeDoors(r: Room): void {
    for (const [n, existing] of r.connected) {
      if (existing === null) {
        const i = r.intersect(n);
        const door =
          i.width() === 0
            ? new RoomDoor(i.left, Random.Int(i.top + 1, i.bottom))
            : new RoomDoor(Random.Int(i.left + 1, i.right), i.top);

        r.connected.set(n, door);
        n.connected.set(r, door);
      }
    }
  }

  protected paintDoors(r: Room): void {
    for (const [n, placed] of r.connected) {
      if (this.joinRooms(r, n)) {
        continue;
      }

      const d = present(placed, '房间的门');
      setAt(this.map, d.x + d.y * WIDTH, this.doorTile(d));
    }
  }

  // paintDoors 的一段：门的地形。
  private doorTile(d: RoomDoor): number {
    switch (d.type) {
      case RoomDoorType.EMPTY:
        return Terrain.EMPTY;
      case RoomDoorType.TUNNEL:
        return this.tunnelTile();
      case RoomDoorType.REGULAR: {
        if (Dungeon.depth <= 1) {
          return Terrain.DOOR;
        }
        const secret = Random.Int(Dungeon.depth < 6 ? 12 - Dungeon.depth : 6) === 0;
        if (secret) {
          this.secretDoors += 1;
        }
        return secret ? Terrain.SECRET_DOOR : Terrain.DOOR;
      }
      case RoomDoorType.UNLOCKED:
        return Terrain.DOOR;
      case RoomDoorType.HIDDEN:
        this.secretDoors += 1;
        return Terrain.SECRET_DOOR;
      case RoomDoorType.BARRICADE:
        return Random.Int(3) === 0 ? Terrain.BOOKSHELF : Terrain.BARRICADE;
      case RoomDoorType.LOCKED:
        return Terrain.LOCKED_DOOR;
    }
  }

  protected joinRooms(r: Room, n: Room): boolean {
    if (r.type !== RoomType.STANDARD || n.type !== RoomType.STANDARD) {
      return false;
    }

    const w = r.intersect(n);
    if (w.left === w.right) {
      if (w.bottom - w.top < 3) {
        return false;
      }

      if (w.height() === Math.max(r.height(), n.height())) {
        return false;
      }

      if (r.width() + n.width() > this.maxRoomSize) {
        return false;
      }

      w.top += 1;
      w.right += 1;

      Painter.fill(this, w.left, w.top, 1, w.height(), Terrain.EMPTY);
    } else {
      if (w.right - w.left < 3) {
        return false;
      }

      if (w.width() === Math.max(r.width(), n.width())) {
        return false;
      }

      if (r.height() + n.height() > this.maxRoomSize) {
        return false;
      }

      w.left += 1;
      w.bottom += 1;

      Painter.fill(this, w.left, w.top, w.width(), 1, Terrain.EMPTY);
    }

    return true;
  }

  // 每次调用都取一个随机数。
  override nMobs(): number {
    return 2 + (Dungeon.depth % 5) + Random.Int(3);
  }

  protected override createMobs(): void {
    const nMobs = this.nMobs();
    for (let i = 0; i < nMobs; i += 1) {
      const mob = Bestiary.mob(Dungeon.depth);
      do {
        mob.pos = this.randomRespawnCell();
      } while (mob.pos === -1);
      this.mobs.add(mob);
      Actor.occupyCell(mob);
    }
  }

  // 试 10 次都不行时返回 -1。
  override randomRespawnCell(): number {
    for (let count = 0; count < 10; count += 1) {
      const room = this.randomRoom(RoomType.STANDARD, 10);
      if (room !== null) {
        const cell = room.random();
        if (
          !at(Dungeon.visible, cell) &&
          Actor.findChar(cell) === null &&
          at(LevelGrid.passable, cell)
        ) {
          return cell;
        }
      }
    }
    return -1;
  }

  override randomDestination(): number {
    let cell: number;
    do {
      cell = randomFrom(this.rooms).random();
    } while (!at(LevelGrid.passable, cell));
    return cell;
  }

  protected override createItems(): void {
    let nItems = 3;
    while (Random.Float() < 0.4) {
      nItems += 1;
    }

    for (let i = 0; i < nItems; i += 1) {
      const type = RegularLevel.randomHeapType();
      this.drop(Generator.random(), this.randomDropCell()).type = type;
    }

    for (const item of this.itemsToSpawn) {
      let cell = this.randomDropCell();
      if (item instanceof classOf('ScrollOfUpgrade')) {
        while (
          this.map[cell] === Terrain.FIRE_TRAP ||
          this.map[cell] === Terrain.SECRET_FIRE_TRAP
        ) {
          cell = this.randomDropCell();
        }
      }
      this.drop(item, cell).type = HeapType.HEAP;
    }

    const item = Bones.get();
    if (item !== null) {
      this.drop(item, this.randomDropCell()).type = HeapType.SKELETON;
    }
  }

  // createItems 的一段。
  private static randomHeapType(): HeapType {
    const value = Random.Int(20);
    if (value === 0) {
      return HeapType.SKELETON;
    }
    if (value <= 4) {
      return HeapType.CHEST;
    }
    if (value === 5) {
      return Dungeon.depth > 1 ? HeapType.MIMIC : HeapType.CHEST;
    }
    return HeapType.HEAP;
  }

  protected randomRoom(type: RoomType, tries: number): Room | null {
    for (let i = 0; i < tries; i += 1) {
      const room = randomFrom(this.rooms);
      if (room.type === type) {
        return room;
      }
    }
    return null;
  }

  // 没有类型的房间不算；在墙上时返回 null。
  override room(pos: number): Room | null {
    for (const room of this.rooms) {
      if (room.type !== RoomType.NULL && room.containsCell(pos)) {
        return room;
      }
    }

    return null;
  }

  protected randomDropCell(): number {
    for (;;) {
      const room = this.randomRoom(RoomType.STANDARD, 1);
      if (room !== null) {
        const pos = room.random();
        if (at(LevelGrid.passable, pos)) {
          return pos;
        }
      }
    }
  }

  override pitCell(): number {
    for (const room of this.rooms) {
      if (room.type === RoomType.PIT) {
        return room.random();
      }
    }

    return super.pitCell();
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(ROOMS, this.rooms);
  }

  // 哪个是入口房间、出口房间，房间之间的连接，都不在存档里。
  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);

    this.rooms = new Set();
    for (const room of bundle.getCollection(ROOMS)) {
      if (!(room instanceof Room)) {
        throw new TypeError('关卡存档的 rooms 里有一项恢复失败，或者类型不对。');
      }
      this.rooms.add(room);
      if (room.type === RoomType.WEAK_FLOOR) {
        Level.weakFloorCreated = true;
      }
    }
  }
}
