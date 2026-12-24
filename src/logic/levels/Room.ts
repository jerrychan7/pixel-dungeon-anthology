// 对应 [Room.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Room.java#Room,neigbours,connected,distance,price,SPECIALS,type,random,addNeigbour,connect,entrance,inside,center,edges,storeInBundle,restoreFromBundle,shuffleTypes,useType,ROOMS,restoreRoomsFromBundle,storeRoomsInBundle,Door,EMPTY,REGULAR,UNLOCKED,HIDDEN,BARRICADE,LOCKED,set)。
// 房间类型在 RoomType.ts，类型对应的画师和 Type.paint 在 painters/room-painters.ts。
// 原版的 Door 和它的 Type 是嵌套的类，这里单独导出。
// 改名的：Door.set 叫 raiseType，inside(int) 叫 containsCell，它们和父类的同名方法参数不同。
// distance、price 只留读写方法，因为 TypeScript 的字段和方法不能同名。
// 1.9.2a 的改动（SPECIALS 开头三项的次序）见 [Room.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/levels/Room.java#SPECIALS)。第三方代码这里的次序是错的，以官方安装包为准。

import type { Bundlable, Bundle } from '@logic/Bundlable';
import type { Node } from '@shared/Graph';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { RoomType } from '@logic/levels/RoomType';
import { Random } from '@logic/outside';
import { onReset } from '@logic/reset';
import { at, present } from '@shared/at';
import { Point } from '@shared/Point';
import { Rect } from '@shared/Rect';

// 存档里写的是名字，不认识的名字抛错，和原版的 valueOf 一样。
function roomTypeOf(name: string): RoomType {
  const type = RoomType.values.find((value) => value === name);
  if (type === undefined) {
    throw new RangeError(`没有名字是 ${name} 的房间类型。`);
  }
  return type;
}

// 次序就是优先级，见 RoomDoor.raiseType。
const roomDoorTypeNames = {
  EMPTY: 'EMPTY',
  TUNNEL: 'TUNNEL',
  REGULAR: 'REGULAR',
  UNLOCKED: 'UNLOCKED',
  HIDDEN: 'HIDDEN',
  BARRICADE: 'BARRICADE',
  LOCKED: 'LOCKED',
} as const;

export type RoomDoorType = keyof typeof roomDoorTypeNames;

const roomDoorTypeValues: readonly RoomDoorType[] = Object.values(roomDoorTypeNames);

export const RoomDoorType = { ...roomDoorTypeNames, values: roomDoorTypeValues };

export class RoomDoor extends Point {
  type: RoomDoorType = RoomDoorType.EMPTY;

  // 只在新类型更靠后时才改，所以门两边的画师谁先画，结果都一样。
  raiseType(type: RoomDoorType): void {
    if (roomDoorTypeValues.indexOf(type) > roomDoorTypeValues.indexOf(this.type)) {
      this.type = type;
    }
  }
}

// 键是存档里的名字。它写在整局游戏的存档里，和关卡存档里的同名键没有关系。
const ROOMS = 'rooms';

const INITIAL_SPECIALS: readonly RoomType[] = [
  RoomType.MAGIC_WELL,
  RoomType.ARMORY,
  RoomType.WEAK_FLOOR,
  RoomType.CRYPT,
  RoomType.POOL,
  RoomType.GARDEN,
  RoomType.LIBRARY,
  RoomType.TREASURY,
  RoomType.TRAPS,
  RoomType.STORAGE,
  RoomType.STATUE,
  RoomType.LABORATORY,
  RoomType.VAULT,
  RoomType.ALTAR,
];

export class Room extends Rect implements Node, Bundlable {
  // 特殊房间的次序，属于一局游戏的状态，内容会变。
  static readonly SPECIALS: RoomType[] = [...INITIAL_SPECIALS];

  readonly neigbours = new Set<Room>();
  // 刚连上时门是 null，画房间时才定。
  readonly connected = new Map<Room, RoomDoor | null>();

  private distanceValue = 0;
  private priceValue = 1;

  type: RoomType = RoomType.NULL;

  // 房间里随机一格的编号，离墙至少再隔 m 格。先取列，再取行。
  random(m = 0): number {
    const x = Random.Int(this.left + 1 + m, this.right - m);
    const y = Random.Int(this.top + 1 + m, this.bottom - m);
    return x + y * LevelGrid.WIDTH;
  }

  addNeigbour(other: Room): void {
    const i = this.intersect(other);
    if ((i.width() === 0 && i.height() >= 3) || (i.height() === 0 && i.width() >= 3)) {
      this.neigbours.add(other);
      other.neigbours.add(this);
    }
  }

  connect(room: Room): void {
    if (!this.connected.has(room)) {
      this.connected.set(room, null);
      room.connected.set(this, null);
    }
  }

  // connected 里的第一个门。没有连接，或者门还没有定时抛错。
  entrance(): RoomDoor {
    return at(this.doors(), 0);
  }

  // 全部的门，按连接的次序。原版直接遍历 connected.values()，画师用到时门都已经定好。
  doors(): RoomDoor[] {
    return [...this.connected.values()].map((door) => present(door, '房间的门'));
  }

  // 四条边都不算在里面。父类的 inside 把左边和上边算在内。
  containsCell(p: number): boolean {
    const x = p % LevelGrid.WIDTH;
    const y = Math.trunc(p / LevelGrid.WIDTH);
    return x > this.left && y > this.top && x < this.right && y < this.bottom;
  }

  // 边长是奇数时在中间两格里随机选一格，所以两次调用的结果可能不同。
  center(): Point {
    const x =
      Math.trunc((this.left + this.right) / 2) +
      (((this.right - this.left) & 1) === 1 ? Random.Int(2) : 0);
    const y =
      Math.trunc((this.top + this.bottom) / 2) +
      (((this.bottom - this.top) & 1) === 1 ? Random.Int(2) : 0);
    return new Point(x, y);
  }

  distance(): number;
  distance(value: number): void;
  distance(value?: number): number | void {
    if (value === undefined) {
      return this.distanceValue;
    }
    this.distanceValue = value;
  }

  price(): number;
  price(value: number): void;
  price(value?: number): number | void {
    if (value === undefined) {
      return this.priceValue;
    }
    this.priceValue = value;
  }

  edges(): Iterable<Room> {
    return this.neigbours;
  }

  // 只存四条边和类型。相邻、连接和门都不存。
  storeInBundle(bundle: Bundle): void {
    bundle.put('left', this.left);
    bundle.put('top', this.top);
    bundle.put('right', this.right);
    bundle.put('bottom', this.bottom);
    bundle.put('type', this.type);
  }

  restoreFromBundle(bundle: Bundle): void {
    this.left = bundle.getInt('left');
    this.top = bundle.getInt('top');
    this.right = bundle.getInt('right');
    this.bottom = bundle.getInt('bottom');
    this.type = roomTypeOf(bundle.getString('type'));
  }

  static shuffleTypes(): void {
    Random.shuffle(Room.SPECIALS);
  }

  // 把用过的移到末尾。不在列表里的什么也不做。
  static useType(type: RoomType): void {
    const index = Room.SPECIALS.indexOf(type);
    if (index !== -1) {
      Room.SPECIALS.splice(index, 1);
      Room.SPECIALS.push(type);
    }
  }

  static restoreRoomsFromBundle(bundle: Bundle): void {
    if (bundle.contains(ROOMS)) {
      Room.SPECIALS.length = 0;
      for (const name of present(bundle.getStringArray(ROOMS), '存档里特殊房间的次序')) {
        Room.SPECIALS.push(roomTypeOf(name));
      }
    } else {
      Room.shuffleTypes();
    }
  }

  static storeRoomsInBundle(bundle: Bundle): void {
    bundle.put(ROOMS, Room.SPECIALS);
  }
}

onReset(() => {
  Room.SPECIALS.splice(0, Room.SPECIALS.length, ...INITIAL_SPECIALS);
});
