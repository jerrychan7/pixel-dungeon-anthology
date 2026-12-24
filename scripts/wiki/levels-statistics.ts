// 关卡统计：用固定的一批种子从第 1 层连着往下生成整局，数每层有什么。
// 力量药水、升级卷轴、任务角色等按整局已经出过几个来决定，所以不能单独生成某一层。

import { HeroClass } from '@logic/actors/hero/HeroClass';
import { GhostQuest } from '@logic/actors/mobs/npcs/Ghost';
import { ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { WandmakerQuest } from '@logic/actors/mobs/npcs/Wandmaker';
import { idOfClass } from '@logic/class-ids';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSetup } from '@logic/DungeonSetup';
import { GameScene } from '@logic/GameScene';
import { Generator } from '@logic/items/Generator';
import { HeapType } from '@logic/items/HeapType';
import type { Item } from '@logic/items/Item';
import { buyPrice } from '@logic/items/trade';
import type { Level } from '@logic/levels/Level';
import { LevelGrid } from '@logic/levels/LevelGrid';
import type { Room } from '@logic/levels/Room';
import { RoomType } from '@logic/levels/RoomType';
import { Terrain } from '@logic/levels/Terrain';
import { ANCHORS, SAME_AS } from '../../src/wiki/core/anchors';
import { openScene } from '../../src/wiki/core/scene';
import type { EntryId, FoundOnFloor, Range } from '../../src/wiki/core/types';
import type { Statistics } from '../../src/wiki/levels/statistics';

export const RUNS = 1000;
const LAST_DEPTH = 26;
// 第 21 层的商店要先做完小恶魔的任务才有，统计按做完算。
const LAST_SHOP_DEPTH = 21;
const REGION_ENDS = [5, 10, 15, 20, 25];

// 页面上按区域数总量的物品。
const COUNTED: readonly EntryId[] = [
  'items.potions.PotionOfStrength',
  'items.scrolls.ScrollOfUpgrade',
  'items.scrolls.ScrollOfEnchantment',
];

// 特殊房间靠这些东西打开或通过。
const OPENERS: readonly EntryId[] = [
  'items.keys.IronKey',
  'items.keys.GoldenKey',
  'items.potions.PotionOfLiquidFlame',
  'items.potions.PotionOfLevitation',
  'items.potions.PotionOfInvisibility',
];

const TRAPS: ReadonlyMap<number, string> = new Map<number, string>([
  [Terrain.TOXIC_TRAP, 'ToxicTrap'],
  [Terrain.SECRET_TOXIC_TRAP, 'ToxicTrap'],
  [Terrain.FIRE_TRAP, 'FireTrap'],
  [Terrain.SECRET_FIRE_TRAP, 'FireTrap'],
  [Terrain.PARALYTIC_TRAP, 'ParalyticTrap'],
  [Terrain.SECRET_PARALYTIC_TRAP, 'ParalyticTrap'],
  [Terrain.POISON_TRAP, 'PoisonTrap'],
  [Terrain.SECRET_POISON_TRAP, 'PoisonTrap'],
  [Terrain.ALARM_TRAP, 'AlarmTrap'],
  [Terrain.SECRET_ALARM_TRAP, 'AlarmTrap'],
  [Terrain.LIGHTNING_TRAP, 'LightningTrap'],
  [Terrain.SECRET_LIGHTNING_TRAP, 'LightningTrap'],
  [Terrain.GRIPPING_TRAP, 'GrippingTrap'],
  [Terrain.SECRET_GRIPPING_TRAP, 'GrippingTrap'],
  [Terrain.SUMMONING_TRAP, 'SummoningTrap'],
  [Terrain.SECRET_SUMMONING_TRAP, 'SummoningTrap'],
]);

// 房间页列出的房间。
const LISTED_ROOMS: ReadonlySet<string> = new Set(
  Object.keys(ANCHORS)
    .filter((id) => id.startsWith('rooms.'))
    .map((id) => id.slice('rooms.'.length)),
);

class Counter<K> {
  readonly counts = new Map<K, number>();

  add(key: K, n = 1): void {
    this.counts.set(key, (this.counts.get(key) ?? 0) + n);
  }

  get(key: K): number {
    return this.counts.get(key) ?? 0;
  }

  /** 按键排好，输出的次序和生成的次序无关。 */
  entries(): [K, number][] {
    return [...this.counts].toSorted(([a], [b]) =>
      String(a).localeCompare(String(b), 'en', { numeric: true }),
    );
  }
}

function group<K, V>(map: Map<K, V>, key: K, make: () => V): V {
  const found = map.get(key) ?? make();
  map.set(key, found);
  return found;
}

interface RoomCount {
  instances: number;
  /** 房间里的物品堆数和怪物数。 */
  piles: Range | undefined;
  creatures: Range | undefined;
  readonly floors: Counter<number>;
  runs: number;
  readonly items: Counter<EntryId>;
  readonly kinds: Counter<string>;
  readonly heaps: Counter<string>;
  readonly mobs: Counter<EntryId>;
  readonly doors: Counter<string>;
  readonly openers: Counter<EntryId>;
}

interface ShopCount {
  n: number;
  price: Range;
  quantity: Range;
}

interface Counts {
  /** 键是「层 编号」。 */
  readonly found: Counter<string>;
  readonly inRoom: Map<string, Counter<RoomType>>;
  readonly forSale: Counter<string>;
  readonly shops: Map<string, ShopCount>;
  readonly rooms: Map<RoomType, RoomCount>;
  readonly trapFloors: Counter<string>;
  readonly trapTotals: Counter<string>;
  readonly feelings: Counter<string>;
  readonly npcs: Counter<string>;
  readonly totals: Map<string, number[]>;
  /** 键是「哪一项 结果」。 */
  readonly quests: Counter<string>;
}

/** 条目的编号；没有条目的东西是 null。 */
function entryOf(value: object): EntryId | null {
  const id = idOfClass(value.constructor);
  const to = SAME_AS[id] ?? id;
  return ANCHORS[to] === undefined ? null : to;
}

function widen(range: Range | undefined, value: number): Range {
  return range === undefined
    ? { min: value, max: value }
    : { min: Math.min(range.min, value), max: Math.max(range.max, value) };
}

function roomsOf(level: Level): Set<Room> {
  const rooms = new Set<Room>();
  for (let cell = 0; cell < LevelGrid.LENGTH; cell += 1) {
    const room = level.room(cell);
    if (room !== null && LISTED_ROOMS.has(room.type)) {
      rooms.add(room);
    }
  }
  return rooms;
}

const TERRAIN_NAMES: ReadonlyMap<number, string> = new Map(
  (
    ['DOOR', 'SECRET_DOOR', 'LOCKED_DOOR', 'BARRICADE', 'BOOKSHELF', 'EMPTY', 'EMPTY_SP'] as const
  ).map((name) => [Terrain[name], name]),
);

function countTotal(id: EntryId, depth: number, counts: Counts): void {
  if (!COUNTED.includes(id)) {
    return;
  }
  const region = REGION_ENDS.find((end) => depth <= end);
  const total = counts.totals.get(`${String(region)} ${id}`);
  if (total !== undefined) {
    total[total.length - 1] = (total.at(-1) ?? 0) + 1;
  }
}

function countForSale(item: Item, id: EntryId, depth: number, counts: Counts): void {
  const key = `${depth} ${id}`;
  const shop = counts.shops.get(key);
  counts.shops.set(key, {
    n: shop?.n ?? 0,
    price: widen(shop?.price, buyPrice(item)),
    quantity: widen(shop?.quantity, item.quantity()),
  });
}

/** 一层里的物品：放下的物品堆，和从上一层掉下来的。 */
interface FloorItems {
  readonly found: Set<EntryId>;
  readonly sale: Set<EntryId>;
  /** 房间类型 → 在这种房间里的物品。 */
  readonly inRoom: Map<RoomType, Set<EntryId>>;
}

function gather(level: Level, depth: number, counts: Counts): FloorItems {
  const floor: FloorItems = { found: new Set(), sale: new Set(), inRoom: new Map() };
  const add = (item: Item, sold: boolean, room: Room | null): void => {
    const id = entryOf(item);
    if (id === null) {
      return;
    }
    floor.found.add(id);
    countTotal(id, depth, counts);
    if (sold) {
      floor.sale.add(id);
      countForSale(item, id, depth, counts);
    } else if (room !== null && LISTED_ROOMS.has(room.type)) {
      group(floor.inRoom, room.type, () => new Set<EntryId>()).add(id);
    }
  };
  for (const heap of level.heaps.values()) {
    for (const item of heap.items) {
      add(item, heap.type === HeapType.FOR_SALE, level.room(heap.pos));
    }
  }
  for (const item of Dungeon.droppedItems.get(depth) ?? []) {
    add(item, false, null);
  }
  Dungeon.droppedItems.remove(depth);
  return floor;
}

function countItems(level: Level, depth: number, counts: Counts): Set<EntryId> {
  const { found, sale, inRoom } = gather(level, depth, counts);
  for (const id of found) {
    counts.found.add(`${depth} ${id}`);
  }
  for (const id of sale) {
    counts.forSale.add(`${depth} ${id}`);
    const shop = counts.shops.get(`${depth} ${id}`);
    if (shop !== undefined) {
      shop.n += 1;
    }
  }
  for (const [room, ids] of inRoom) {
    for (const id of ids) {
      group(counts.inRoom, `${depth} ${id}`, () => new Counter<RoomType>()).add(room);
    }
  }
  return found;
}

/** 一个房间里有什么。 */
function roomContents(level: Level, room: Room) {
  const items = new Set<EntryId>();
  const heaps = new Set<string>();
  const mobs = new Set<EntryId>();
  let piles = 0;
  let creatures = 0;
  for (const heap of level.heaps.values()) {
    if (room.containsCell(heap.pos)) {
      piles += 1;
      heaps.add(heap.type);
      for (const item of heap.items) {
        const id = entryOf(item);
        if (id !== null) {
          items.add(id);
        }
      }
    }
  }
  for (const mob of level.mobs) {
    const id = entryOf(mob);
    if (id !== null && room.containsCell(mob.pos)) {
      creatures += 1;
      mobs.add(id);
    }
  }
  return { items, heaps, mobs, piles, creatures };
}

function doorNames(level: Level, room: Room): Set<string> {
  const names = new Set<string>();
  for (const door of room.connected.values()) {
    if (door !== null) {
      // 门的位置在生成时被水或草盖过的不计。
      const name = TERRAIN_NAMES.get(level.map[door.x + door.y * LevelGrid.WIDTH] ?? 0);
      if (name !== undefined) {
        names.add(name);
      }
    }
  }
  return names;
}

function addAll<K>(counter: Counter<K>, keys: Iterable<K>): void {
  for (const key of keys) {
    counter.add(key);
  }
}

function countRoom(level: Level, room: Room, floorItems: Set<EntryId>, count: RoomCount): void {
  const { items, heaps, mobs, piles, creatures } = roomContents(level, room);
  count.instances += 1;
  count.piles = widen(count.piles, piles);
  count.creatures = widen(count.creatures, creatures);
  addAll(count.items, items);
  addAll(count.kinds, new Set([...items].map((id) => ANCHORS[id]?.[0] ?? '')));
  addAll(count.heaps, heaps);
  addAll(count.mobs, mobs);
  addAll(count.doors, doorNames(level, room));
  addAll(
    count.openers,
    OPENERS.filter((id) => floorItems.has(id)),
  );
}

function countFloor(level: Level, depth: number, counts: Counts, seen: Set<RoomType>): void {
  const floorItems = countItems(level, depth, counts);

  const types = new Set<RoomType>();
  for (const room of roomsOf(level)) {
    const count = group(counts.rooms, room.type, () => ({
      instances: 0,
      piles: undefined,
      creatures: undefined,
      floors: new Counter<number>(),
      runs: 0,
      items: new Counter<EntryId>(),
      kinds: new Counter<string>(),
      heaps: new Counter<string>(),
      mobs: new Counter<EntryId>(),
      doors: new Counter<string>(),
      openers: new Counter<EntryId>(),
    }));
    types.add(room.type);
    countRoom(level, room, floorItems, count);
  }
  for (const type of types) {
    const count = counts.rooms.get(type);
    count?.floors.add(depth);
    if (count !== undefined && !seen.has(type)) {
      count.runs += 1;
      seen.add(type);
    }
  }

  const traps = new Counter<string>();
  for (const terrain of level.map) {
    const trap = TRAPS.get(terrain);
    if (trap !== undefined) {
      traps.add(trap);
    }
  }
  for (const [trap, n] of traps.counts) {
    counts.trapFloors.add(`${depth} ${trap}`);
    counts.trapTotals.add(`${depth} ${trap}`, n);
  }

  if (level.feeling !== 'NONE') {
    counts.feelings.add(`${depth} ${level.feeling}`);
  }
  for (const mob of level.mobs) {
    const id = entryOf(mob);
    if (id?.startsWith('actors.mobs.npcs.') === true) {
      counts.npcs.add(`${depth} ${id}`);
    }
  }
}

// 幽灵和老杖匠的任务在整局生成完以后还没交，出现时定下的东西都在。这里只读，不取随机数。
function countQuests(counts: Counts): void {
  const { weapon, armor } = GhostQuest;
  const { type } = WandmakerQuest;
  if (weapon === null || armor === null || type === null) {
    throw new Error('生成到最后一层时幽灵或老杖匠还没有出现。');
  }
  for (const [quest, value] of [
    ['ghostWeapon', idOfClass(weapon.constructor)],
    ['ghostWeaponLevel', weapon.level()],
    ['ghostWeaponEnchanted', weapon.glowing() !== null],
    ['ghostArmor', idOfClass(armor.constructor)],
    ['ghostArmorLevel', armor.level()],
    ['ghostArmorInscribed', armor.glyph !== null],
    ['wandmakerType', type],
  ] as const) {
    counts.quests.add(`${quest} ${String(value)}`);
  }
}

function generate(seed: number, counts: Counts): void {
  const scene = openScene({ seed });
  DungeonSetup.init(HeroClass.WARRIOR, 0);
  GameScene.isOpen = false;
  for (const total of counts.totals.values()) {
    total.push(0);
  }
  const seen = new Set<RoomType>();
  for (let depth = 1; depth <= LAST_DEPTH; depth += 1) {
    if (depth === LAST_SHOP_DEPTH) {
      ImpQuest.complete();
    }
    Generator.reset();
    const level = DungeonSetup.newLevel();
    DungeonSetup.switchLevel(level, level.entrance);
    countFloor(level, depth, counts, seen);
    scene.events.length = 0;
  }
  countQuests(counts);
}

function split(key: string): [number, string] {
  const [depth = '', rest = ''] = key.split(' ');
  return [Number(depth), rest];
}

function result(runs: number, counts: Counts): Statistics {
  const ratio = (n: number): number => Math.round((n / runs) * 10_000) / 10_000;

  const floors: FoundOnFloor[] = counts.found.entries().map(([key, n]) => {
    const [depth, item] = split(key);
    return {
      item,
      depth,
      chance: ratio(n),
      rooms: (counts.inRoom.get(key)?.entries() ?? []).map(([room, m]) => ({
        room,
        chance: ratio(m),
      })),
      shopChance: ratio(counts.forSale.get(key)),
    };
  });

  const rooms = [...counts.rooms]
    .toSorted(([a], [b]) => a.localeCompare(b, 'en'))
    .map(([room, count]) => {
      const shares = <K>(counter: Counter<K>): [K, number][] =>
        counter
          .entries()
          .map(([key, n]) => [key, Math.round((n / count.instances) * 10_000) / 10_000]);
      return {
        room,
        piles: count.piles ?? { min: 0, max: 0 },
        creatures: count.creatures ?? { min: 0, max: 0 },
        floors: count.floors.entries().map(([depth, n]) => ({ depth, chance: ratio(n) })),
        perRun: ratio(count.runs),
        items: shares(count.items).map(([item, share]) => ({ item, share })),
        kinds: shares(count.kinds).map(([kind, share]) => ({ kind, share })),
        heaps: shares(count.heaps).map(([heap, share]) => ({ heap, share })),
        mobs: shares(count.mobs).map(([mob, share]) => ({ mob, share })),
        doors: shares(count.doors).map(([door, share]) => ({ door, share })),
        openers: shares(count.openers).map(([item, share]) => ({ item, share })),
      };
    });

  return {
    runs,
    floors,
    rooms,
    traps: counts.trapFloors.entries().map(([key, n]) => {
      const [depth, trap] = split(key);
      return {
        trap,
        depth,
        chance: ratio(n),
        average: Math.round((counts.trapTotals.get(key) / runs) * 100) / 100,
      };
    }),
    shops: [...counts.shops]
      .toSorted(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }))
      .map(([key, shop]) => {
        const [depth, item] = split(key);
        return { depth, item, chance: ratio(shop.n), price: shop.price, quantity: shop.quantity };
      }),
    totals: [...counts.totals].map(([key, values]) => {
      const [region, item] = split(key);
      return {
        item,
        region,
        min: Math.min(...values),
        max: Math.max(...values),
        average: Math.round((values.reduce((a, b) => a + b, 0) / runs) * 100) / 100,
      };
    }),
    feelings: counts.feelings.entries().map(([key, n]) => {
      const [depth, feeling] = split(key);
      return { depth, feeling, chance: ratio(n) };
    }),
    npcs: counts.npcs.entries().map(([key, n]) => {
      const [depth, mob] = split(key);
      return { depth, mob, chance: ratio(n) };
    }),
    quests: counts.quests.entries().map(([key, n]) => {
      const [quest = '', value = ''] = key.split(' ');
      return { quest, value, chance: ratio(n) };
    }),
  };
}

export function collectStatistics(runs = RUNS): Statistics {
  const counts: Counts = {
    found: new Counter(),
    inRoom: new Map(),
    forSale: new Counter(),
    shops: new Map(),
    rooms: new Map(),
    trapFloors: new Counter(),
    trapTotals: new Counter(),
    feelings: new Counter(),
    npcs: new Counter(),
    totals: new Map(
      REGION_ENDS.flatMap((region) =>
        COUNTED.map((id): [string, number[]] => [`${region} ${id}`, []]),
      ),
    ),
    quests: new Counter(),
  };
  // 画师半路抛错（原版也会，例如花园里两株植物抽到同一格）时规则代码只写到控制台，这里不让它刷屏。
  const report = console.error;
  console.error = () => {};
  try {
    for (let run = 1; run <= runs; run += 1) {
      generate(run, counts);
    }
  } finally {
    console.error = report;
  }
  return result(runs, counts);
}

/** 存进 statistics.txt 的文字：一条记录一行，改动在差异里看得清。 */
export function statisticsText(statistics: Statistics): string {
  const parts = Object.entries(statistics).map(([key, value]) =>
    Array.isArray(value)
      ? `"${key}": [\n${value.map((one) => JSON.stringify(one)).join(',\n')}\n]`
      : `"${key}": ${JSON.stringify(value)}`,
  );
  return `{\n${parts.join(',\n')}\n}\n`;
}
