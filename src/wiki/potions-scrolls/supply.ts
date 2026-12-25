// 从哪里来：各区域一定出现的数量、商店固定卖的、种子炼出来的。

import { Heap } from '@logic/items/Heap';
import { HeapType } from '@logic/items/HeapType';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSetup } from '@logic/DungeonSetup';
import { GameScene } from '@logic/GameScene';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Potion } from '@logic/items/potions/Potion';
import { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { classOfId, idOfClass } from '@logic/class-ids';
import { PlantSeed } from '@logic/plants/Plant';
import { Room, RoomDoor } from '@logic/levels/Room';
import { paintRoom } from '@logic/levels/painters/room-painters';
import { RoomType } from '@logic/levels/RoomType';
import { Random } from '@platform/Random';
import { ANCHORS } from '../core/anchors';
import { seededRandom, withRandom } from '../core/random';
import { openScene } from '../core/scene';
import type { Range } from '../core/types';
import { chanceThat, walk } from '../core/walk';
import { POTION_IDS, SHOP_DEPTHS } from './potions';
import { SCROLL_IDS } from './scrolls';

export const REGIONS: readonly (readonly [from: number, to: number])[] = [
  [1, 4],
  [6, 9],
  [11, 14],
  [16, 19],
  [21, 24],
];

const LAST_DEPTH = 26;

/** 传送卷轴取落脚点的次数，原版 teleportHero 最多取这么多次。 */
const TELEPORT_TRIES = 11;

/**
 * 把每一层都生成一遍，看两件事：哪些层安排了力量药剂却没有放到地上（discarding），
 * 哪些层取不到传送的落脚点（noTeleport）。
 */
export function floorFacts() {
  openScene();
  const discarding: number[] = [];
  const noTeleport: number[] = [];
  withRandom(seededRandom(1), () => {
    DungeonSetup.init(HeroClass.WARRIOR, 0);
    // 生成时不通知画面：这时还没有当前关卡。
    GameScene.isOpen = false;
    for (let depth = 1; depth <= LAST_DEPTH; depth += 1) {
      Dungeon.depth = depth - 1;
      // 计数器压到很低，有必出物品的层一定会安排一瓶力量药剂。
      const counted = -100;
      Dungeon.potionOfStrength = counted;
      const level = DungeonSetup.newLevel();
      DungeonSetup.switchLevel(level, level.entrance);
      const placed = [...level.heaps.values()].some((heap) =>
        heap.items.some((item) => item instanceof PotionOfStrength),
      );
      if (Dungeon.potionOfStrength > counted && !placed) {
        discarding.push(depth);
      }
      const cells = Array.from({ length: TELEPORT_TRIES }, () => level.randomRespawnCell());
      if (cells.every((cell) => cell === -1)) {
        noTeleport.push(depth);
      }
    }
  });
  return { discarding, noTeleport };
}

// 规则代码只用 Float 或 Int 和一个数比大小，所以二分出分界的位置就是概率。
function threshold(test: () => boolean): number {
  let low = 0;
  let high = 1;
  for (let i = 0; i < 40; i += 1) {
    const mid = (low + high) / 2;
    if (withRandom(new Random(() => mid), test)) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return Math.round(low * 1e9) / 1e9;
}

export type Quota = 'strength' | 'upgrade' | 'enchantment';

function chanceAt(kind: Quota, depth: number, already: number): number {
  Dungeon.depth = depth;
  Dungeon.potionOfStrength = already;
  Dungeon.scrollsOfUpgrade = already;
  Dungeon.scrollsOfEnchantment = already;
  return threshold(() =>
    kind === 'strength'
      ? Dungeon.posNeeded()
      : kind === 'upgrade'
        ? Dungeon.souNeeded()
        : Dungeon.soeNeeded(),
  );
}

interface State {
  /** 整局里已经安排过的个数（规则代码的计数器）。 */
  readonly counted: number;
  /** 当前区域里真正放到地上的个数。 */
  readonly here: number;
  readonly p: number;
}

function add(into: Map<string, State>, counted: number, here: number, p: number): void {
  const key = `${counted},${here}`;
  into.set(key, { counted, here, p: (into.get(key)?.p ?? 0) + p });
}

/** 从第 1 层连着往下走，各区域放到地上的个数的分布。首领层不准备必出物品。 */
export function quota(kind: Quota, discarding: readonly number[]) {
  openScene();
  let states: State[] = [{ counted: 0, here: 0, p: 1 }];
  return REGIONS.map(([from, to]) => {
    states = states.map((state) => ({ ...state, here: 0 }));
    // 每一层放到地上一份的概率。
    const floors: number[] = [];
    for (let depth = from; depth <= to; depth += 1) {
      const next = new Map<string, State>();
      let onFloor = 0;
      for (const { counted, here, p } of states) {
        const chance = chanceAt(kind, depth, counted);
        if (chance > 0) {
          const placed = discarding.includes(depth) ? here : here + 1;
          add(next, counted + 1, placed, p * chance);
          onFloor += p * chance;
        }
        if (chance < 1) {
          add(next, counted, here, p * (1 - chance));
        }
      }
      states = [...next.values()];
      if (!discarding.includes(depth)) {
        floors.push(Math.round(onFloor * 1e4) / 1e4);
      }
    }
    const counts = states.filter(({ p }) => p > 1e-9).map(({ here }) => here);
    return {
      from,
      to,
      floorChance: { min: Math.min(...floors), max: Math.max(...floors) },
      min: Math.min(...counts),
      max: Math.max(...counts),
      mean: Math.round(states.reduce((sum, { here, p }) => sum + here * p, 0) * 100) / 100,
      none:
        Math.round(states.reduce((sum, { here, p }) => sum + (here === 0 ? p : 0), 0) * 1e4) / 1e4,
    };
  });
}

/** 每家商店里一定有的药水和卷轴：把各层的商店房间画很多次，每种取最少的个数。 */
export function shopStock() {
  const shops = SHOP_DEPTHS.flatMap((depth) =>
    Array.from({ length: 40 }, (_, seed) => ({ depth, seed })),
  );
  const perRun = shops.map(({ depth, seed }) => {
    const scene = openScene({ depth });
    const room = new Room();
    room.set(2, 2, 14, 12);
    room.type = RoomType.SHOP;
    room.connected.set(new Room(), new RoomDoor(2, 5));
    withRandom(seededRandom(seed), () => {
      paintRoom(scene.level, room);
    });
    const found = new Map<string, number>();
    for (const heap of scene.level.heaps.values()) {
      const item = heap.peek();
      if (item !== null && heap.type === HeapType.FOR_SALE) {
        const id = idOfClass(item.constructor);
        found.set(id, (found.get(id) ?? 0) + item.quantity());
      }
    }
    return found;
  });
  const of = (ids: readonly string[]) => {
    const each = ids.map((id) => ({
      id,
      count: Math.min(...perRun.map((found) => found.get(id) ?? 0)),
    }));
    const [first = new Map<string, number>()] = perRun;
    const all = ids.reduce((sum, id) => sum + (first.get(id) ?? 0), 0);
    const fixed = each.reduce((sum, { count }) => sum + count, 0);
    return { each, random: all - fixed };
  };
  return { potions: of(POTION_IDS), scrolls: of(SCROLL_IDS) };
}

const SEED_IDS = Object.keys(ANCHORS).filter((id) => /^plants\.\w+\.Seed$/.test(id));

function seed(id: string): PlantSeed {
  const cl = classOfId(id);
  const made: unknown = cl === null ? null : Reflect.construct(cl, []);
  if (!(made instanceof PlantSeed)) {
    throw new TypeError(`${id} 不是种子。`);
  }
  return made;
}

/** 这种房间里会放几瓶药剂或几张卷轴：画很多次房间，数物品堆。 */
export function roomPrizes(type: RoomType, kind: typeof Potion | typeof Scroll): Range {
  const counts = Array.from({ length: 40 }, (_, seed) => {
    const scene = openScene({ depth: 7 });
    const room = new Room();
    room.set(2, 2, 10, 10);
    room.type = type;
    room.connected.set(new Room(), new RoomDoor(2, 5));
    withRandom(seededRandom(seed), () => {
      paintRoom(scene.level, room);
    });
    return [...scene.level.heaps.values()].filter((heap) => heap.peek() instanceof kind).length;
  });
  return { min: Math.min(...counts), max: Math.max(...counts) };
}

/** 炼金釜：同一种种子投满时，炼出它对应那种药水的概率。 */
export function alchemy() {
  openScene();
  const full = [2, 3, 4].find((count) => {
    const scene = openScene();
    const heap = scene.level.drop(seed(SEED_IDS[0] ?? ''), scene.center + 2);
    heap.peek()?.setQuantity(count);
    return withRandom(seededRandom(1), () => heap.transmute()) !== null;
  });
  if (full === undefined) {
    throw new Error('找不到炼药要几颗种子。');
  }
  return {
    seeds: full,
    // 腐莓之种整局只有任务给的一颗，另外两颗用别的种子凑。
    single: singleSeed('plants.Rotberry.Seed', 'plants.Sungrass.Seed', full),
    bySeed: SEED_IDS.map((id) => {
      const made = walk(
        () => {
          const scene = openScene();
          const heap: Heap = scene.level.drop(seed(id), scene.center + 2);
          heap.peek()?.setQuantity(full);
          return { heap, target: seed(id).alchemyClass };
        },
        ({ heap, target }) => {
          const result = heap.transmute();
          return target !== null && result !== null && result.constructor === target;
        },
      );
      const target = seed(id).alchemyClass;
      if (target === null) {
        throw new Error(`${id} 没有对应的药水。`);
      }
      return { seed: id, potion: idOfClass(target), chance: chanceThat(made, (hit) => hit) };
    }),
  };
}

/** 一颗 id 这种种子配上别的种子凑满一锅，炼出它那种药水的概率。 */
function singleSeed(id: string, filler: string, full: number) {
  const made = walk(
    () => {
      const scene = openScene();
      const heap: Heap = scene.level.drop(seed(id), scene.center + 2);
      const others = scene.level.drop(seed(filler), scene.center + 2);
      others.items[0]?.setQuantity(full - 1);
      return { heap, target: seed(id).alchemyClass };
    },
    ({ heap, target }) => {
      const result = heap.transmute();
      return target !== null && result !== null && result.constructor === target;
    },
  );
  return { seed: id, chance: chanceThat(made, (hit) => hit) };
}
