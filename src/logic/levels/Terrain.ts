// 对应 [Terrain.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Terrain.java#Terrain,CHASM,EMPTY,GRASS,EMPTY_WELL,WALL,DOOR,OPEN_DOOR,ENTRANCE,EXIT,EMBERS,LOCKED_DOOR,PEDESTAL,WALL_DECO,BARRICADE,EMPTY_SP,HIGH_GRASS,EMPTY_DECO,LOCKED_EXIT,UNLOCKED_EXIT,SIGN,WELL,STATUE,STATUE_SP,BOOKSHELF,ALCHEMY,CHASM_FLOOR,CHASM_FLOOR_SP,CHASM_WALL,CHASM_WATER,SECRET_DOOR,TOXIC_TRAP,SECRET_TOXIC_TRAP,FIRE_TRAP,SECRET_FIRE_TRAP,PARALYTIC_TRAP,SECRET_PARALYTIC_TRAP,INACTIVE_TRAP,POISON_TRAP,SECRET_POISON_TRAP,ALARM_TRAP,SECRET_ALARM_TRAP,LIGHTNING_TRAP,SECRET_LIGHTNING_TRAP,GRIPPING_TRAP,SECRET_GRIPPING_TRAP,SUMMONING_TRAP,SECRET_SUMMONING_TRAP,WATER_TILES,WATER,PASSABLE,LOS_BLOCKING,FLAMABLE,SECRET,SOLID,AVOID,LIQUID,PIT,UNSTITCHABLE,flags,discover)。
// 原版的 flags 是公开的数组，这里改成方法：编号不在 0 到 255 之间时抛错，和 Java 数组越界一样，不返回 undefined。

export class Terrain {
  // 地形编号。它同时是存档里地图数组的值和地砖图里小图的序号，不能改。
  static readonly CHASM = 0;
  static readonly EMPTY = 1;
  static readonly GRASS = 2;
  static readonly EMPTY_WELL = 3;
  static readonly WALL = 4;
  static readonly DOOR = 5;
  static readonly OPEN_DOOR = 6;
  static readonly ENTRANCE = 7;
  static readonly EXIT = 8;
  static readonly EMBERS = 9;
  static readonly LOCKED_DOOR = 10;
  static readonly PEDESTAL = 11;
  static readonly WALL_DECO = 12;
  static readonly BARRICADE = 13;
  static readonly EMPTY_SP = 14;
  static readonly HIGH_GRASS = 15;
  static readonly EMPTY_DECO = 24;
  static readonly LOCKED_EXIT = 25;
  static readonly UNLOCKED_EXIT = 26;
  static readonly SIGN = 29;
  static readonly WELL = 34;
  static readonly STATUE = 35;
  static readonly STATUE_SP = 36;
  static readonly BOOKSHELF = 41;
  static readonly ALCHEMY = 42;
  static readonly CHASM_FLOOR = 43;
  static readonly CHASM_FLOOR_SP = 44;
  static readonly CHASM_WALL = 45;
  static readonly CHASM_WATER = 46;

  static readonly SECRET_DOOR = 16;
  static readonly TOXIC_TRAP = 17;
  static readonly SECRET_TOXIC_TRAP = 18;
  static readonly FIRE_TRAP = 19;
  static readonly SECRET_FIRE_TRAP = 20;
  static readonly PARALYTIC_TRAP = 21;
  static readonly SECRET_PARALYTIC_TRAP = 22;
  static readonly INACTIVE_TRAP = 23;
  static readonly POISON_TRAP = 27;
  static readonly SECRET_POISON_TRAP = 28;
  static readonly ALARM_TRAP = 30;
  static readonly SECRET_ALARM_TRAP = 31;
  static readonly LIGHTNING_TRAP = 32;
  static readonly SECRET_LIGHTNING_TRAP = 33;
  static readonly GRIPPING_TRAP = 37;
  static readonly SECRET_GRIPPING_TRAP = 38;
  static readonly SUMMONING_TRAP = 39;
  static readonly SECRET_SUMMONING_TRAP = 40;

  // 水面有 16 种编号，从 WATER_TILES 起，由四个方向的邻格决定用哪一种；WATER 是最后一种。
  static readonly WATER_TILES = 48;
  static readonly WATER = 63;

  // 标志位，一个地形可以同时有几个。
  static readonly PASSABLE = 0x01;
  static readonly LOS_BLOCKING = 0x02;
  static readonly FLAMABLE = 0x04;
  static readonly SECRET = 0x08;
  static readonly SOLID = 0x10;
  static readonly AVOID = 0x20;
  static readonly LIQUID = 0x40;
  static readonly PIT = 0x80;
  static readonly UNSTITCHABLE = 0x100;

  // 每个编号的标志位组合，没有赋值的编号是 0。
  private static readonly table: number[] = Array.from({ length: 256 }, () => 0);

  // 次序和原版一样：有的地形直接取前面已经赋好的值。
  static {
    const table = Terrain.table;
    table[Terrain.CHASM] = Terrain.AVOID | Terrain.PIT | Terrain.UNSTITCHABLE;
    table[Terrain.EMPTY] = Terrain.PASSABLE;
    table[Terrain.GRASS] = Terrain.PASSABLE | Terrain.FLAMABLE;
    table[Terrain.EMPTY_WELL] = Terrain.PASSABLE;
    table[Terrain.WATER] = Terrain.PASSABLE | Terrain.LIQUID | Terrain.UNSTITCHABLE;
    table[Terrain.WALL] = Terrain.LOS_BLOCKING | Terrain.SOLID | Terrain.UNSTITCHABLE;
    table[Terrain.DOOR] =
      Terrain.PASSABLE |
      Terrain.LOS_BLOCKING |
      Terrain.FLAMABLE |
      Terrain.SOLID |
      Terrain.UNSTITCHABLE;
    table[Terrain.OPEN_DOOR] = Terrain.PASSABLE | Terrain.FLAMABLE | Terrain.UNSTITCHABLE;
    table[Terrain.ENTRANCE] = Terrain.PASSABLE;
    table[Terrain.EXIT] = Terrain.PASSABLE;
    table[Terrain.EMBERS] = Terrain.PASSABLE;
    table[Terrain.LOCKED_DOOR] = Terrain.LOS_BLOCKING | Terrain.SOLID | Terrain.UNSTITCHABLE;
    table[Terrain.PEDESTAL] = Terrain.PASSABLE | Terrain.UNSTITCHABLE;
    table[Terrain.WALL_DECO] = Terrain.flags(Terrain.WALL);
    table[Terrain.BARRICADE] = Terrain.FLAMABLE | Terrain.SOLID | Terrain.LOS_BLOCKING;
    table[Terrain.EMPTY_SP] = Terrain.flags(Terrain.EMPTY) | Terrain.UNSTITCHABLE;
    table[Terrain.HIGH_GRASS] = Terrain.PASSABLE | Terrain.LOS_BLOCKING | Terrain.FLAMABLE;
    table[Terrain.EMPTY_DECO] = Terrain.flags(Terrain.EMPTY);
    table[Terrain.LOCKED_EXIT] = Terrain.SOLID;
    table[Terrain.UNLOCKED_EXIT] = Terrain.PASSABLE;
    table[Terrain.SIGN] = Terrain.PASSABLE | Terrain.FLAMABLE;
    table[Terrain.WELL] = Terrain.AVOID;
    table[Terrain.STATUE] = Terrain.SOLID;
    table[Terrain.STATUE_SP] = Terrain.flags(Terrain.STATUE) | Terrain.UNSTITCHABLE;
    table[Terrain.BOOKSHELF] = Terrain.flags(Terrain.BARRICADE) | Terrain.UNSTITCHABLE;
    table[Terrain.ALCHEMY] = Terrain.PASSABLE;

    table[Terrain.CHASM_WALL] = Terrain.flags(Terrain.CHASM);
    table[Terrain.CHASM_FLOOR] = Terrain.flags(Terrain.CHASM);
    table[Terrain.CHASM_FLOOR_SP] = Terrain.flags(Terrain.CHASM);
    table[Terrain.CHASM_WATER] = Terrain.flags(Terrain.CHASM);

    table[Terrain.SECRET_DOOR] =
      Terrain.flags(Terrain.WALL) | Terrain.SECRET | Terrain.UNSTITCHABLE;
    table[Terrain.TOXIC_TRAP] = Terrain.AVOID;
    table[Terrain.SECRET_TOXIC_TRAP] = Terrain.flags(Terrain.EMPTY) | Terrain.SECRET;
    table[Terrain.FIRE_TRAP] = Terrain.AVOID;
    table[Terrain.SECRET_FIRE_TRAP] = Terrain.flags(Terrain.EMPTY) | Terrain.SECRET;
    table[Terrain.PARALYTIC_TRAP] = Terrain.AVOID;
    table[Terrain.SECRET_PARALYTIC_TRAP] = Terrain.flags(Terrain.EMPTY) | Terrain.SECRET;
    table[Terrain.POISON_TRAP] = Terrain.AVOID;
    table[Terrain.SECRET_POISON_TRAP] = Terrain.flags(Terrain.EMPTY) | Terrain.SECRET;
    table[Terrain.ALARM_TRAP] = Terrain.AVOID;
    table[Terrain.SECRET_ALARM_TRAP] = Terrain.flags(Terrain.EMPTY) | Terrain.SECRET;
    table[Terrain.LIGHTNING_TRAP] = Terrain.AVOID;
    table[Terrain.SECRET_LIGHTNING_TRAP] = Terrain.flags(Terrain.EMPTY) | Terrain.SECRET;
    table[Terrain.GRIPPING_TRAP] = Terrain.AVOID;
    table[Terrain.SECRET_GRIPPING_TRAP] = Terrain.flags(Terrain.EMPTY) | Terrain.SECRET;
    table[Terrain.SUMMONING_TRAP] = Terrain.AVOID;
    table[Terrain.SECRET_SUMMONING_TRAP] = Terrain.flags(Terrain.EMPTY) | Terrain.SECRET;
    table[Terrain.INACTIVE_TRAP] = Terrain.flags(Terrain.EMPTY);

    for (let i = Terrain.WATER_TILES; i < Terrain.WATER_TILES + 16; i += 1) {
      table[i] = Terrain.flags(Terrain.WATER);
    }
  }

  // 对应原版的 Terrain.flags[terr]。
  static flags(terr: number): number {
    const flags = Terrain.table[terr];
    if (flags === undefined) {
      throw new RangeError(`Terrain.flags：没有编号是 ${terr} 的地形。`);
    }
    return flags;
  }

  // 隐藏的门和陷阱被发现以后变成什么；别的地形原样返回。
  static discover(terr: number): number {
    switch (terr) {
      case Terrain.SECRET_DOOR:
        return Terrain.DOOR;
      case Terrain.SECRET_FIRE_TRAP:
        return Terrain.FIRE_TRAP;
      case Terrain.SECRET_PARALYTIC_TRAP:
        return Terrain.PARALYTIC_TRAP;
      case Terrain.SECRET_TOXIC_TRAP:
        return Terrain.TOXIC_TRAP;
      case Terrain.SECRET_POISON_TRAP:
        return Terrain.POISON_TRAP;
      case Terrain.SECRET_ALARM_TRAP:
        return Terrain.ALARM_TRAP;
      case Terrain.SECRET_LIGHTNING_TRAP:
        return Terrain.LIGHTNING_TRAP;
      case Terrain.SECRET_GRIPPING_TRAP:
        return Terrain.GRIPPING_TRAP;
      case Terrain.SECRET_SUMMONING_TRAP:
        return Terrain.SUMMONING_TRAP;
      default:
        return terr;
    }
  }
}
