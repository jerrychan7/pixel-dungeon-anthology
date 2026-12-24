// 对应 [Level.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/Level.java#Level,Feeling,NONE,CHASM,WATER,GRASS,TIME_TO_RESPAWN,TXT_HIDDEN_PLATE_CLICKS,map,visited,mapped,viewDistance,feeling,entrance,exit,mobs,heaps,blobs,plants,itemsToSpawn,color1,color2,pitRoomNeeded,weakFloorCreated,MAP,VISITED,MAPPED,ENTRANCE,EXIT,HEAPS,PLANTS,MOBS,BLOBS,create,reset,restoreFromBundle,storeInBundle,tunnelTile,tilesTex,waterTex,build,decorate,createMobs,createItems,nMobs,respawner,randomRespawnCell,randomDestination,addItemToSpawn,itemToSpanAsPrize,buildFlagMaps,getWaterTile,destroy,cleanWalls,set,drop,plant,uproot,pitCell,press,mobPress,updateFieldOfView,tileName,tileDesc)。
// 尺寸、相邻格子、标志数组、distance、adjacent 在 LevelGrid.ts，addVisuals 归画面。
// 旧存档的地图尺寸换算（adjustMapSize、adjustPos 等）不移植。

import { t } from '@logic/levels/i18n';
import type { Char } from '@logic/actors/Char';
import type { Bundlable, Bundle } from '@logic/Bundlable';
import type { Classes } from '@logic/classes';
import type { Heap } from '@logic/items/Heap';
import type { Item } from '@logic/items/Item';
import type { Room } from '@logic/levels/Room';
import { Assets } from '@content/Assets';
import { Challenges } from '@content/Challenges';
import { ItemCategory } from '@content/ItemCategory';
import { Actor } from '@logic/actors/Actor';
import { Blob } from '@logic/actors/blobs/Blob';
import { WellWater } from '@logic/actors/blobs/WellWater';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Bestiary } from '@logic/actors/mobs/Bestiary';
import { Mob } from '@logic/actors/mobs/Mob';
import { classOf } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { GLog } from '@logic/GLog';
import { Armor } from '@logic/items/armor/Armor';
import { Food } from '@logic/items/food/Food';
import { Generator } from '@logic/items/Generator';
import { HeapType } from '@logic/items/HeapType';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { Chasm } from '@logic/levels/features/Chasm';
import { Door } from '@logic/levels/features/Door';
import { HighGrass } from '@logic/levels/features/HighGrass';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { ShadowCaster } from '@logic/mechanics/ShadowCaster';
import { notify, Random } from '@logic/outside';
import { Plant, PlantSeed } from '@logic/plants/Plant';
import { onReset } from '@logic/reset';
import { Statistics } from '@logic/Statistics';
import { at, present, setAt } from '@shared/at';
import { SparseArray } from '@shared/SparseArray';

const levelFeelingNames = {
  NONE: 'NONE',
  CHASM: 'CHASM',
  WATER: 'WATER',
  GRASS: 'GRASS',
} as const;

export type LevelFeeling = keyof typeof levelFeelingNames;

export const LevelFeeling = { ...levelFeelingNames };

const { WIDTH, HEIGHT, LENGTH, NEIGHBOURS4, NEIGHBOURS8, NEIGHBOURS9 } = LevelGrid;

// 存档里的键名。
const MAP = 'map';
const VISITED = 'visited';
const MAPPED = 'mapped';
const ENTRANCE = 'entrance';
const EXIT = 'exit';
const HEAPS = 'heaps';
const PLANTS = 'plants';
const MOBS = 'mobs';
const BLOBS = 'blobs';

type TrapName = Extract<
  keyof Classes,
  | 'ToxicTrap'
  | 'FireTrap'
  | 'ParalyticTrap'
  | 'PoisonTrap'
  | 'AlarmTrap'
  | 'LightningTrap'
  | 'GrippingTrap'
  | 'SummoningTrap'
>;

// 原版 press 和 mobPress 里八种陷阱的分支。
const TRAPS: ReadonlyMap<number, TrapName> = new Map<number, TrapName>([
  [Terrain.TOXIC_TRAP, 'ToxicTrap'],
  [Terrain.FIRE_TRAP, 'FireTrap'],
  [Terrain.PARALYTIC_TRAP, 'ParalyticTrap'],
  [Terrain.POISON_TRAP, 'PoisonTrap'],
  [Terrain.ALARM_TRAP, 'AlarmTrap'],
  [Terrain.LIGHTNING_TRAP, 'LightningTrap'],
  [Terrain.GRIPPING_TRAP, 'GrippingTrap'],
  [Terrain.SUMMONING_TRAP, 'SummoningTrap'],
]);

// 暗门也有 SECRET 标志，但不是陷阱，所以逐个列出，不看标志。
const SECRET_TRAPS: ReadonlyMap<number, TrapName> = new Map<number, TrapName>([
  [Terrain.SECRET_TOXIC_TRAP, 'ToxicTrap'],
  [Terrain.SECRET_FIRE_TRAP, 'FireTrap'],
  [Terrain.SECRET_PARALYTIC_TRAP, 'ParalyticTrap'],
  [Terrain.SECRET_POISON_TRAP, 'PoisonTrap'],
  [Terrain.SECRET_ALARM_TRAP, 'AlarmTrap'],
  [Terrain.SECRET_LIGHTNING_TRAP, 'LightningTrap'],
  [Terrain.SECRET_GRIPPING_TRAP, 'GrippingTrap'],
  [Terrain.SECRET_SUMMONING_TRAP, 'SummoningTrap'],
]);

// 原版漏了隐藏的抓捕陷阱和召唤陷阱，它们显示成三个问号，照原版。
const TILE_NAMES: Readonly<Record<number, () => string>> = {
  [Terrain.CHASM]: () => t('Level.chasmName'),
  [Terrain.EMPTY]: () => t('Level.floorName'),
  [Terrain.EMPTY_SP]: () => t('Level.floorName'),
  [Terrain.EMPTY_DECO]: () => t('Level.floorName'),
  [Terrain.SECRET_TOXIC_TRAP]: () => t('Level.floorName'),
  [Terrain.SECRET_FIRE_TRAP]: () => t('Level.floorName'),
  [Terrain.SECRET_PARALYTIC_TRAP]: () => t('Level.floorName'),
  [Terrain.SECRET_POISON_TRAP]: () => t('Level.floorName'),
  [Terrain.SECRET_ALARM_TRAP]: () => t('Level.floorName'),
  [Terrain.SECRET_LIGHTNING_TRAP]: () => t('Level.floorName'),
  [Terrain.GRASS]: () => t('Level.grassName'),
  [Terrain.WATER]: () => t('Level.waterName'),
  [Terrain.WALL]: () => t('Level.wallName'),
  [Terrain.WALL_DECO]: () => t('Level.wallName'),
  [Terrain.SECRET_DOOR]: () => t('Level.wallName'),
  [Terrain.DOOR]: () => t('Level.closedDoorName'),
  [Terrain.OPEN_DOOR]: () => t('Level.openDoorName'),
  [Terrain.ENTRANCE]: () => t('Level.entranceName'),
  [Terrain.EXIT]: () => t('Level.exitName'),
  [Terrain.EMBERS]: () => t('Level.embersName'),
  [Terrain.LOCKED_DOOR]: () => t('Level.lockedDoorName'),
  [Terrain.PEDESTAL]: () => t('Level.pedestalName'),
  [Terrain.BARRICADE]: () => t('Level.barricadeName'),
  [Terrain.HIGH_GRASS]: () => t('Level.highGrassName'),
  [Terrain.LOCKED_EXIT]: () => t('Level.lockedExitName'),
  [Terrain.UNLOCKED_EXIT]: () => t('Level.unlockedExitName'),
  [Terrain.SIGN]: () => t('Level.signName'),
  [Terrain.WELL]: () => t('Level.wellName'),
  [Terrain.EMPTY_WELL]: () => t('Level.emptyWellName'),
  [Terrain.STATUE]: () => t('Level.statueName'),
  [Terrain.STATUE_SP]: () => t('Level.statueName'),
  [Terrain.TOXIC_TRAP]: () => t('Level.toxicTrapName'),
  [Terrain.FIRE_TRAP]: () => t('Level.fireTrapName'),
  [Terrain.PARALYTIC_TRAP]: () => t('Level.paralyticTrapName'),
  [Terrain.POISON_TRAP]: () => t('Level.poisonTrapName'),
  [Terrain.ALARM_TRAP]: () => t('Level.alarmTrapName'),
  [Terrain.LIGHTNING_TRAP]: () => t('Level.lightningTrapName'),
  [Terrain.GRIPPING_TRAP]: () => t('Level.grippingTrapName'),
  [Terrain.SUMMONING_TRAP]: () => t('Level.summoningTrapName'),
  [Terrain.INACTIVE_TRAP]: () => t('Level.inactiveTrapName'),
  [Terrain.BOOKSHELF]: () => t('Level.bookshelfName'),
  [Terrain.ALCHEMY]: () => t('Level.alchemyName'),
};

const TILE_DESCS: Readonly<Record<number, () => string>> = {
  [Terrain.CHASM]: () => t('Level.chasmDesc'),
  [Terrain.WATER]: () => t('Level.waterDesc'),
  [Terrain.ENTRANCE]: () => t('Level.entranceDesc'),
  [Terrain.EXIT]: () => t('Level.exitDesc'),
  [Terrain.UNLOCKED_EXIT]: () => t('Level.exitDesc'),
  [Terrain.EMBERS]: () => t('Level.embersDesc'),
  [Terrain.HIGH_GRASS]: () => t('Level.highGrassDesc'),
  [Terrain.LOCKED_DOOR]: () => t('Level.lockedDoorDesc'),
  [Terrain.LOCKED_EXIT]: () => t('Level.lockedExitDesc'),
  [Terrain.BARRICADE]: () => t('Level.barricadeDesc'),
  [Terrain.SIGN]: () => t('Level.signDesc'),
  [Terrain.TOXIC_TRAP]: () => t('Level.trapDesc'),
  [Terrain.FIRE_TRAP]: () => t('Level.trapDesc'),
  [Terrain.PARALYTIC_TRAP]: () => t('Level.trapDesc'),
  [Terrain.POISON_TRAP]: () => t('Level.trapDesc'),
  [Terrain.ALARM_TRAP]: () => t('Level.trapDesc'),
  [Terrain.LIGHTNING_TRAP]: () => t('Level.trapDesc'),
  [Terrain.GRIPPING_TRAP]: () => t('Level.trapDesc'),
  [Terrain.SUMMONING_TRAP]: () => t('Level.trapDesc'),
  [Terrain.INACTIVE_TRAP]: () => t('Level.inactiveTrapDesc'),
  [Terrain.STATUE]: () => t('Level.statueDesc'),
  [Terrain.STATUE_SP]: () => t('Level.statueDesc'),
  [Terrain.ALCHEMY]: () => t('Level.alchemyDesc'),
  [Terrain.EMPTY_WELL]: () => t('Level.emptyWellDesc'),
};

function newFlags(): boolean[] {
  return Array.from({ length: LENGTH }, () => false);
}

// 长度不对的地图不能用，不让它带着错误的数据继续算。
function wholeMap<T>(array: T[] | null, key: string): T[] {
  const cells = present(array, `关卡存档里的 ${key}`);
  if (cells.length !== LENGTH) {
    throw new RangeError(`关卡存档里的 ${key} 有 ${cells.length} 格，应该是 ${LENGTH} 格。`);
  }
  return cells;
}

function wrongType(key: string): TypeError {
  return new TypeError(`关卡存档的 ${key} 里有一项恢复失败，或者类型不对。`);
}

function hasFlag(terrain: number, flag: number): boolean {
  return (Terrain.flags(terrain) & flag) !== 0;
}

// 开了挑战时，被禁的物品换成等价的金币。只看第一个符合的条件，和原版的 else if 一样。
function replaceForbidden(item: Item): Item {
  const forbidden =
    (Dungeon.isChallenged(Challenges.NO_FOOD) && item instanceof Food) ||
    (Dungeon.isChallenged(Challenges.NO_ARMOR) && item instanceof Armor) ||
    (Dungeon.isChallenged(Challenges.NO_HEALING) && item instanceof classOf('PotionOfHealing')) ||
    (Dungeon.isChallenged(Challenges.NO_HERBALISM) && item instanceof classOf('SeedPouch')) ||
    // 升级卷轴仍然可以找到。
    (Dungeon.isChallenged(Challenges.NO_SCROLLS) &&
      (item instanceof Scroll || item instanceof classOf('ScrollHolder')) &&
      !(item instanceof classOf('ScrollOfUpgrade')));
  return forbidden ? new (classOf('Gold'))(item.price()) : item;
}

// 看见一格和它周围一圈。
function reveal(pos: number): void {
  for (const n of NEIGHBOURS9) {
    setAt(writableGrid.fieldOfView, pos + n, true);
  }
}

export abstract class Level implements Bundlable {
  protected static readonly TIME_TO_RESPAWN = 50;

  // 把上一层的情况带到下一层。写的时候一律写 Level.xxx，不能写子类的名字。
  protected static pitRoomNeeded = false;
  protected static weakFloorCreated = false;

  static {
    onReset(() => {
      Level.pitRoomNeeded = false;
      Level.weakFloorCreated = false;
    });
  }

  map: number[] = [];
  visited: boolean[] = [];
  mapped: boolean[] = [];

  viewDistance = Dungeon.isChallenged(Challenges.DARKNESS) ? 3 : 8;

  feeling: LevelFeeling = LevelFeeling.NONE;

  entrance = 0;
  exit = 0;

  mobs = new Set<Mob>();
  heaps = new SparseArray<Heap>();
  // 键是类。按类读取用 blobOf，放进去用 blobs.set。
  blobs = new Map<unknown, Blob>();
  plants = new SparseArray<Plant>();

  protected itemsToSpawn: Item[] = [];

  color1 = 0x004400;
  color2 = 0x88cc44;

  // 不清空 itemsToSpawn：地狱层在调用它之前已经放了一支火把。
  create(): void {
    this.map = Array.from({ length: LENGTH }, () => 0);
    this.visited = newFlags();
    this.mapped = newFlags();

    this.mobs = new Set();
    this.heaps = new SparseArray();
    this.blobs = new Map();
    this.plants = new SparseArray();

    if (!Dungeon.bossLevel()) {
      this.prepareItems();

      if (Dungeon.depth > 1) {
        this.chooseFeeling();
      }
    }

    const pitNeeded = Dungeon.depth > 1 && Level.weakFloorCreated;

    do {
      this.map.fill(this.feeling === LevelFeeling.CHASM ? Terrain.CHASM : Terrain.WALL);

      Level.pitRoomNeeded = pitNeeded;
      Level.weakFloorCreated = false;
    } while (!this.build());
    this.decorate();

    this.buildFlagMaps();
    this.cleanWalls();

    this.createMobs();
    this.createItems();
  }

  // create 的一段：一定要出现的物品。
  private prepareItems(): void {
    this.addItemToSpawn(Generator.randomOf(ItemCategory.FOOD));
    if (Dungeon.posNeeded()) {
      this.addItemToSpawn(new (classOf('PotionOfStrength'))());
      Dungeon.potionOfStrength += 1;
    }
    if (Dungeon.souNeeded()) {
      this.addItemToSpawn(new (classOf('ScrollOfUpgrade'))());
      Dungeon.scrollsOfUpgrade += 1;
    }
    if (Dungeon.soeNeeded()) {
      this.addItemToSpawn(new (classOf('ScrollOfEnchantment'))());
      Dungeon.scrollsOfEnchantment += 1;
    }
  }

  // create 的一段：这一层的特点。
  private chooseFeeling(): void {
    switch (Random.Int(10)) {
      case 0:
        if (!Dungeon.bossLevel(Dungeon.depth + 1)) {
          this.feeling = LevelFeeling.CHASM;
        }
        break;
      case 1:
        this.feeling = LevelFeeling.WATER;
        break;
      case 2:
        this.feeling = LevelFeeling.GRASS;
        break;
      default:
    }
  }

  reset(): void {
    // 遍历途中会从 mobs 里删，先复制。
    const mobs = [...this.mobs];
    for (const mob of mobs) {
      if (!mob.reset()) {
        this.mobs.delete(mob);
      }
    }
    this.createMobs();
  }

  restoreFromBundle(bundle: Bundle): void {
    this.mobs = new Set();
    this.heaps = new SparseArray();
    this.blobs = new Map();
    this.plants = new SparseArray();

    this.map = wholeMap(bundle.getIntArray(MAP), MAP);
    this.visited = wholeMap(bundle.getBooleanArray(VISITED), VISITED);
    this.mapped = wholeMap(bundle.getBooleanArray(MAPPED), MAPPED);

    this.entrance = bundle.getInt(ENTRANCE);
    this.exit = bundle.getInt(EXIT);

    Level.weakFloorCreated = false;

    for (const heap of bundle.getCollection(HEAPS)) {
      if (!(heap instanceof classOf('Heap'))) {
        throw wrongType(HEAPS);
      }
      this.heaps.put(heap.pos, heap);
    }

    for (const plant of bundle.getCollection(PLANTS)) {
      if (!(plant instanceof Plant)) {
        throw wrongType(PLANTS);
      }
      this.plants.put(plant.pos, plant);
    }

    // 只有怪物会跳过恢复失败的。
    for (const mob of bundle.getCollection(MOBS)) {
      if (mob !== null) {
        if (!(mob instanceof Mob)) {
          throw wrongType(MOBS);
        }
        this.mobs.add(mob);
      }
    }

    for (const blob of bundle.getCollection(BLOBS)) {
      if (!(blob instanceof Blob)) {
        throw wrongType(BLOBS);
      }
      this.blobs.set(blob.constructor, blob);
    }

    this.buildFlagMaps();
    this.cleanWalls();
  }

  storeInBundle(bundle: Bundle): void {
    bundle.put(MAP, this.map);
    bundle.put(VISITED, this.visited);
    bundle.put(MAPPED, this.mapped);
    bundle.put(ENTRANCE, this.entrance);
    bundle.put(EXIT, this.exit);
    bundle.put(HEAPS, this.heaps.values());
    bundle.put(PLANTS, this.plants.values());
    bundle.put(MOBS, this.mobs);
    bundle.put(BLOBS, [...this.blobs.values()]);
  }

  tunnelTile(): number {
    return this.feeling === LevelFeeling.CHASM ? Terrain.EMPTY_SP : Terrain.EMPTY;
  }

  tilesTex(): string | null {
    return null;
  }

  waterTex(): string | null {
    return null;
  }

  protected abstract build(): boolean;

  protected abstract decorate(): void;

  protected abstract createMobs(): void;

  protected abstract createItems(): void;

  nMobs(): number {
    return 0;
  }

  respawner(): Actor | null {
    return new Respawner(this, Level.TIME_TO_RESPAWN);
  }

  // 可能返回 -1，表示找不到。
  randomRespawnCell(): number {
    let cell: number;
    do {
      cell = Random.Int(LENGTH);
    } while (
      !at(LevelGrid.passable, cell) ||
      at(Dungeon.visible, cell) ||
      Actor.findChar(cell) !== null
    );
    return cell;
  }

  randomDestination(): number {
    let cell: number;
    do {
      cell = Random.Int(LENGTH);
    } while (!at(LevelGrid.passable, cell));
    return cell;
  }

  addItemToSpawn(item: Item | null): void {
    if (item !== null) {
      this.itemsToSpawn.push(item);
    }
  }

  itemToSpanAsPrize(): Item | null {
    if (Random.Int(this.itemsToSpawn.length + 1) > 0) {
      const item = present(Random.elementOfCollection(this.itemsToSpawn), 'itemsToSpawn 里的物品');
      this.itemsToSpawn.splice(this.itemsToSpawn.indexOf(item), 1);
      return item;
    }
    return null;
  }

  private buildFlagMaps(): void {
    const grid = writableGrid;

    for (let i = 0; i < LENGTH; i += 1) {
      const flags = Terrain.flags(at(this.map, i));
      grid.passable[i] = (flags & Terrain.PASSABLE) !== 0;
      grid.losBlocking[i] = (flags & Terrain.LOS_BLOCKING) !== 0;
      grid.flamable[i] = (flags & Terrain.FLAMABLE) !== 0;
      grid.secret[i] = (flags & Terrain.SECRET) !== 0;
      grid.solid[i] = (flags & Terrain.SOLID) !== 0;
      grid.avoid[i] = (flags & Terrain.AVOID) !== 0;
      grid.water[i] = (flags & Terrain.LIQUID) !== 0;
      grid.pit[i] = (flags & Terrain.PIT) !== 0;
    }

    const lastRow = LENGTH - WIDTH;
    for (let i = 0; i < WIDTH; i += 1) {
      grid.passable[i] = grid.avoid[i] = false;
      grid.passable[lastRow + i] = grid.avoid[lastRow + i] = false;
    }
    for (let i = WIDTH; i < lastRow; i += WIDTH) {
      grid.passable[i] = grid.avoid[i] = false;
      grid.passable[i + WIDTH - 1] = grid.avoid[i + WIDTH - 1] = false;
    }

    for (let i = WIDTH; i < LENGTH - WIDTH; i += 1) {
      if (at(grid.water, i)) {
        this.map[i] = this.getWaterTile(i);
      }

      if (at(grid.pit, i) && !at(grid.pit, i - WIDTH)) {
        this.map[i] = this.getChasmEdge(i);
      }
    }
  }

  // buildFlagMaps 的一段：上面一格不是坑的坑，按上面一格的地形选边缘。
  private getChasmEdge(pos: number): number {
    const c = at(this.map, pos - WIDTH);
    if (c === Terrain.EMPTY_SP || c === Terrain.STATUE_SP) {
      return Terrain.CHASM_FLOOR_SP;
    }
    // 水也有 UNSTITCHABLE 标志，要先判断。
    if (at(LevelGrid.water, pos - WIDTH)) {
      return Terrain.CHASM_WATER;
    }
    return hasFlag(c, Terrain.UNSTITCHABLE) ? Terrain.CHASM_WALL : Terrain.CHASM_FLOOR;
  }

  private getWaterTile(pos: number): number {
    let t = Terrain.WATER_TILES;
    for (const [j, n] of NEIGHBOURS4.entries()) {
      if (hasFlag(at(this.map, pos + n), Terrain.UNSTITCHABLE)) {
        t += 1 << j;
      }
    }
    return t;
  }

  destroy(pos: number): void {
    const flood =
      hasFlag(at(this.map, pos), Terrain.UNSTITCHABLE) &&
      NEIGHBOURS4.some((n) => at(LevelGrid.water, pos + n));
    this.set(pos, flood ? this.getWaterTile(pos) : Terrain.EMBERS);
  }

  // 只防止编号越出数组，不防止换行，所以左右两边的格子会看到隔壁行的另一端，和原版一样。
  private cleanWalls(): void {
    for (let i = 0; i < LENGTH; i += 1) {
      const around = NEIGHBOURS9.map((n) => i + n).filter((n) => n >= 0 && n < LENGTH);
      writableGrid.discoverable[i] =
        around.some((n) => this.map[n] !== Terrain.WALL && this.map[n] !== Terrain.WALL_DECO) &&
        around.some((n) => !at(LevelGrid.pit, n));
    }
  }

  // 原版是静态的，总是改当前关卡，所以外面写 Dungeon.level.set(…)。生成期间改地形用 Painter.set。
  // 不更新 discoverable，也不修周围的水面和坑边。
  set(cell: number, terrain: number): void {
    setAt(this.map, cell, terrain);

    const flags = Terrain.flags(terrain);
    const grid = writableGrid;
    grid.passable[cell] = (flags & Terrain.PASSABLE) !== 0;
    grid.losBlocking[cell] = (flags & Terrain.LOS_BLOCKING) !== 0;
    grid.flamable[cell] = (flags & Terrain.FLAMABLE) !== 0;
    grid.secret[cell] = (flags & Terrain.SECRET) !== 0;
    grid.solid[cell] = (flags & Terrain.SOLID) !== 0;
    grid.avoid[cell] = (flags & Terrain.AVOID) !== 0;
    grid.pit[cell] = (flags & Terrain.PIT) !== 0;
    grid.water[cell] = terrain === Terrain.WATER || terrain >= Terrain.WATER_TILES;
  }

  drop(dropped: Item, pos: number): Heap {
    const item = replaceForbidden(dropped);
    let cell = pos;

    if (at(this.map, cell) === Terrain.ALCHEMY && !(item instanceof PlantSeed)) {
      let n: number;
      do {
        n = cell + at(NEIGHBOURS8, Random.Int(8));
      } while (at(this.map, n) !== Terrain.EMPTY_SP);
      cell = n;
    }

    let heap = this.heaps.get(cell);
    if (heap === null) {
      heap = this.newHeap(item, cell);
    } else if (heap.type === HeapType.LOCKED_CHEST || heap.type === HeapType.CRYSTAL_CHEST) {
      let n: number;
      do {
        n = cell + at(NEIGHBOURS8, Random.Int(8));
      } while (!at(LevelGrid.passable, n) && !at(LevelGrid.avoid, n));
      return this.drop(item, n);
    } else {
      heap.drop(item);
    }

    // 生成关卡时还没有当前关卡，不触发踩格子。
    if (Dungeon.levelOrNull !== null) {
      this.press(cell, null);
    }

    return heap;
  }

  // drop 的一段。原版先通知画面、再放物品，这里先放，因为事件要带物品的图。
  private newHeap(item: Item, cell: number): Heap {
    const heap = new (classOf('Heap'))();
    heap.pos = cell;
    heap.drop(item);

    if (
      at(this.map, cell) === Terrain.CHASM ||
      (Dungeon.levelOrNull !== null && at(LevelGrid.pit, cell))
    ) {
      Dungeon.dropToChasm(item);
      GameScene.discardHeap(heap);
    } else {
      this.heaps.put(cell, heap);
      GameScene.addHeap(heap);
    }
    return heap;
  }

  plant(seed: PlantSeed, pos: number): Plant {
    this.plants.get(pos)?.wither();

    const plant = seed.couch(pos);
    this.plants.put(pos, plant);

    GameScene.addPlant(plant);

    return plant;
  }

  uproot(pos: number): void {
    this.plants.delete(pos);
  }

  // 原版写 blobs.get(类) 的地方用它。这一层没有这种效果时是 null。
  blobOf<T extends Blob>(c: new () => T): T | null {
    const blob = this.blobs.get(c);
    return blob instanceof c ? blob : null;
  }

  // 可能返回 -1。
  pitCell(): number {
    return this.randomRespawnCell();
  }

  // 原版只有 RegularLevel 有这个方法。别的关卡没有房间，所以返回 null。
  room(_pos: number): Room | null {
    return null;
  }

  // ch 是 null 表示物品落在上面，或者被法术触发。
  press(cell: number, ch: Char | null): void {
    const isHero = ch !== null && ch === Dungeon.heroOrNull;

    if (at(LevelGrid.pit, cell) && isHero) {
      Chasm.heroFall(cell);
      return;
    }

    const terrain = at(this.map, cell);
    const secretTrap = SECRET_TRAPS.get(terrain);
    if (secretTrap !== undefined) {
      GLog.i(() => t('Level.hiddenPlate'));
    }

    const trap = secretTrap ?? TRAPS.get(terrain);
    if (trap === undefined) {
      this.pressTerrain(terrain, cell, ch);
    } else {
      classOf(trap).trigger(cell, ch);

      notify({ kind: 'sound', name: Assets.SND_TRAP });
      if (isHero) {
        Dungeon.hero.interrupt();
      }
      this.set(cell, Terrain.INACTIVE_TRAP);
      GameScene.updateMap(cell);
    }

    this.plants.get(cell)?.activate(ch);
  }

  // press 的一段：陷阱以外的地形。
  private pressTerrain(terrain: number, cell: number, ch: Char | null): void {
    switch (terrain) {
      case Terrain.HIGH_GRASS:
        HighGrass.trample(this, cell, ch);
        break;

      case Terrain.WELL:
        WellWater.affectCell(cell);
        break;

      case Terrain.ALCHEMY:
        if (ch === null) {
          classOf('Alchemy').transmute(cell);
        }
        break;

      case Terrain.DOOR:
        Door.enter(cell);
        break;
      default:
    }
  }

  // 隐藏的陷阱不触发。
  mobPress(mob: Mob): void {
    const cell = mob.pos;

    if (at(LevelGrid.pit, cell) && !mob.flying) {
      Chasm.mobFall(mob);
      return;
    }

    const terrain = at(this.map, cell);
    const trap = TRAPS.get(terrain);
    if (trap !== undefined) {
      classOf(trap).trigger(cell, mob);

      if (at(Dungeon.visible, cell)) {
        notify({ kind: 'sound', name: Assets.SND_TRAP });
      }
      this.set(cell, Terrain.INACTIVE_TRAP);
      GameScene.updateMap(cell);
    } else if (terrain === Terrain.DOOR) {
      Door.enter(cell);
    }

    this.plants.get(cell)?.activate(mob);
  }

  // 返回的就是 LevelGrid.fieldOfView，下一次调用会改写它。
  updateFieldOfView(c: Char): readonly boolean[] {
    const cx = c.pos % WIDTH;
    const cy = Math.trunc(c.pos / WIDTH);

    const sighted =
      c.buff(classOf('Blindness')) === null && c.buff(classOf('Shadows')) === null && c.isAlive();
    if (sighted) {
      ShadowCaster.castShadow(cx, cy, writableGrid.fieldOfView, c.viewDistance);
    } else {
      writableGrid.fieldOfView.fill(false);
    }

    let sense = 1;
    if (c.isAlive()) {
      for (const b of c.buffsOf(classOf('MindVision'))) {
        sense = Math.max(b.distance, sense);
      }
    }

    if (!sighted || sense > 1) {
      this.senseAround(cx, cy, sense);
    }

    if (c.isAlive()) {
      this.revealByEffects(c);
    }

    return LevelGrid.fieldOfView;
  }

  // updateFieldOfView 的一段：看见周围的正方形。最后一步作用于整张图，投影看见的也会去掉。
  private senseAround(cx: number, cy: number, sense: number): void {
    const ax = Math.max(0, cx - sense);
    const bx = Math.min(cx + sense, WIDTH - 1);
    const ay = Math.max(0, cy - sense);
    const by = Math.min(cy + sense, HEIGHT - 1);

    const { fieldOfView } = writableGrid;
    for (let y = ay; y <= by; y += 1) {
      fieldOfView.fill(true, ax + y * WIDTH, bx + y * WIDTH + 1);
    }

    for (let i = 0; i < LENGTH; i += 1) {
      fieldOfView[i] = at(fieldOfView, i) && at(LevelGrid.discoverable, i);
    }
  }

  // updateFieldOfView 的一段：灵视、女猎手、觉察。
  private revealByEffects(c: Char): void {
    if (c.buff(classOf('MindVision')) !== null) {
      for (const mob of this.mobs) {
        reveal(mob.pos);
      }
    } else if (c.isHero() && c === Dungeon.heroOrNull && c.heroClass === HeroClass.HUNTRESS) {
      for (const mob of this.mobs) {
        if (LevelGrid.distance(c.pos, mob.pos) === 2) {
          reveal(mob.pos);
        }
      }
    }
    if (c.buff(classOf('Awareness')) !== null) {
      for (const heap of this.heaps.values()) {
        reveal(heap.pos);
      }
    }
  }

  // WATER 自己也不小于 WATER_TILES，所以没有覆盖水的名字的关卡（只有死路层）会一直递归到栈溢出，照原版。
  tileName(tile: number): string {
    if (tile >= Terrain.WATER_TILES) {
      return this.tileName(Terrain.WATER);
    }

    if (tile !== Terrain.CHASM && hasFlag(tile, Terrain.PIT)) {
      return this.tileName(Terrain.CHASM);
    }

    return TILE_NAMES[tile]?.() ?? '???';
  }

  tileDesc(tile: number): string {
    const desc = TILE_DESCS[tile]?.();
    if (desc !== undefined) {
      return desc;
    }
    if (tile >= Terrain.WATER_TILES) {
      return this.tileDesc(Terrain.WATER);
    }
    if (hasFlag(tile, Terrain.PIT)) {
      return this.tileDesc(Terrain.CHASM);
    }
    return '';
  }
}

// 原版是 respawner 里的匿名类。不进存档，每次换层、读档都新建。
class Respawner extends Actor {
  private readonly level: Level;
  private readonly delay: number;

  constructor(level: Level, delay: number) {
    super();
    this.level = level;
    this.delay = delay;
  }

  override act(): boolean {
    // nMobs 每次都取随机数，不能存下来。
    if (this.level.mobs.size < this.level.nMobs()) {
      const mob = Bestiary.mutable(Dungeon.depth);
      mob.state = mob.WANDERING;
      mob.pos = this.level.randomRespawnCell();
      if (Dungeon.hero.isAlive() && mob.pos !== -1) {
        GameScene.addMob(mob);
        if (Statistics.amuletObtained) {
          mob.beckon(Dungeon.hero.pos);
        }
      }
    }
    this.spend(Dungeon.nightMode || Statistics.amuletObtained ? this.delay / 2 : this.delay);
    return true;
  }
}
