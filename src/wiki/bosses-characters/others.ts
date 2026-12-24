// 店主、鼠王、蜜蜂、镜像。

import { Bee } from '@logic/actors/mobs/npcs/Bee';
import { MirrorImage } from '@logic/actors/mobs/npcs/MirrorImage';
import { idOfClass } from '@logic/class-ids';
import { Dungeon } from '@logic/Dungeon';
import { Challenges } from '@content/Challenges';
import type { Item } from '@logic/items/Item';
import { Gold } from '@logic/items/Gold';
import { buyPrice } from '@logic/items/trade';
import { ScrollOfMirrorImage } from '@logic/items/scrolls/ScrollOfMirrorImage';
import { Armor } from '@logic/items/armor/Armor';
import { Weapon } from '@logic/items/weapon/Weapon';
import { Room, RoomDoor } from '@logic/levels/Room';
import { paint as paintRatKing } from '@logic/levels/painters/RatKingPainter';
import { paint } from '@logic/levels/painters/ShopPainter';
import { seededRandom, withRandom } from '../core/random';
import { openScene, place, settle } from '../core/scene';
import { storedStatistics } from '../levels/statistics';
import { bounds, sample } from '../core/walk';
import { DEPTHS } from '../core/measure';
import { numberField, round } from './tools';

function shopRoom(): Room {
  const room = Object.assign(new Room(), { left: 4, top: 4, right: 14, bottom: 14 });
  room.connected.set(new Room(), new RoomDoor(4, 9));
  return room;
}

// 一层商店里每种东西有几件。
function stockOnce(depth: number, seed: number, challenges = 0): Record<string, number> {
  const { level } = openScene({ depth, seed });
  Dungeon.depth = depth;
  Dungeon.challenges = challenges;
  paint(level, shopRoom());
  const counts: Record<string, number> = {};
  for (const heap of level.heaps.values()) {
    for (const item of heap.items) {
      const id = idOfClass(item.constructor);
      counts[id] = (counts[id] ?? 0) + item.quantity();
    }
  }
  return counts;
}

const SEEDS = Array.from({ length: 40 }, (_, i) => i + 1);

// 开了挑战以后哪些货不见了。同一个种子摆出的货相同，少掉的就是被换掉的。
function replacedBy(challenge: number, depths: readonly number[]): string[] {
  const ids = new Set<string>();
  for (const depth of depths) {
    for (const seed of SEEDS) {
      const plain = stockOnce(depth, seed);
      const changed = stockOnce(depth, seed, challenge);
      for (const [id, count] of Object.entries(plain)) {
        if ((changed[id] ?? 0) < count) {
          ids.add(id);
        }
      }
    }
  }
  return [...ids].toSorted((a, b) => a.localeCompare(b, 'en'));
}

// 换上去的那堆金币的买价。
function replacedPrice(challenge: number, depth: number): number {
  const { level } = openScene({ depth });
  Dungeon.depth = depth;
  Dungeon.challenges = challenge;
  paint(level, shopRoom());
  const prices = [...level.heaps.values()].flatMap((heap) =>
    heap.items.filter((item) => item instanceof Gold).map((item) => buyPrice(item)),
  );
  return Math.max(...prices);
}

function shopkeeper() {
  const depths = DEPTHS.filter((depth) => {
    openScene({ depth });
    Dungeon.depth = depth;
    return Dungeon.shopOnLevel();
  });
  // 第 21 层的店要做完小恶魔的任务才开。
  const all = [...depths, 21];
  const challenges = Challenges.MASKS.map((mask) => ({
    mask,
    items: replacedBy(mask, all),
  })).filter(({ items }) => items.length > 0);
  return {
    floors: all,
    challenges,
    replacedPrice: Math.max(...challenges.map(({ mask }) => replacedPrice(mask, depths[0] ?? 0))),
  };
}

// 箱子里的东西由 addChest 开头那次 Int(n) 决定，它也是画这个房间时第一次取整数。逐个指定它的结果，看箱子里是哪一类。
function chestOnce(kind: number): { sides: number; items: Item[] } {
  const { level } = openScene({ depth: 5 });
  let sides = 0;
  const forced = new Proxy(seededRandom(1), {
    get: (target, method) => {
      const real: unknown = Reflect.get(target, method);
      return (...args: unknown[]): unknown => {
        const [n] = args;
        if (method === 'Int' && args.length === 1 && typeof n === 'number') {
          sides ||= n;
          if (n === sides && kind < n) {
            return kind;
          }
        }
        if (typeof real !== 'function') {
          throw new TypeError(`随机数来源没有 ${String(method)}。`);
        }
        return Reflect.apply(real, target, args);
      };
    },
  });
  const room = Object.assign(new Room(), { left: 4, top: 4, right: 12, bottom: 12 });
  room.connected.set(new Room(), new RoomDoor(4, 8));
  withRandom(forced, () => {
    paintRatKing(level, room);
  });
  return { sides, items: [...level.heaps.values()].flatMap((heap) => heap.items) };
}

function ratKing() {
  const { sides } = chestOnce(0);
  const chests = Array.from({ length: sides }, (_, kind) => chestOnce(kind).items);
  const share = (test: (item: Item) => boolean): number =>
    round(chests.filter(([item]) => item !== undefined && test(item)).length / sides);
  const gold = chests.flat().flatMap((item) => (item instanceof Gold ? [item.quantity()] : []));
  const floor = storedStatistics().npcs.find((one) => one.mob === 'actors.mobs.npcs.RatKing');
  if (floor === undefined) {
    throw new Error('statistics.txt 里没有鼠王。');
  }
  return {
    depth: floor.depth,
    chance: floor.chance,
    runs: storedStatistics().runs,
    weapon: share((item) => item instanceof Weapon),
    armor: share((item) => item instanceof Armor),
    gold: share((item) => item instanceof Gold),
    goldRange: { min: Math.min(...gold), max: Math.max(...gold) },
  };
}

function bee(depth: number) {
  openScene({ depth });
  const mob = new Bee();
  mob.spawn(depth);
  return {
    depth,
    health: mob.HT,
    damage: bounds(
      () => mob,
      (one) => one.damageRoll(),
    ),
  };
}

// 每行动一次失去多少生命。
function beeDrain(): number {
  const { value } = sample(
    () => {
      const scene = openScene();
      const mob = place(new Bee(), scene.center + 3);
      mob.spawn(1);
      mob.HP = mob.HT;
      return mob;
    },
    (mob) => {
      mob.act();
      return mob.HT - mob.HP;
    },
    { runs: 1 },
  ).outcomes[0] ?? { value: 0 };
  return value;
}

function mirrorImage() {
  const scene = openScene({ equipped: true });
  const scroll = new ScrollOfMirrorImage();
  scroll.collect(scene.hero.belongings.backpack);
  scroll.execute(scene.hero, 'READ');
  settle(scene);
  const images = [...scene.level.mobs].filter((mob) => mob instanceof MirrorImage);
  const [image] = images;
  if (image === undefined) {
    throw new Error('镜像卷轴没有造出镜像。');
  }
  const health = image.HT;
  const defense = numberField(image, 'defenseSkillValue');
  // 打中一次以后还在不在。
  image.attackProc(scene.hero, 1);
  const vanishes = !scene.level.mobs.has(image);
  return { count: images.length, health, defense, vanishes };
}

export function collectOthers() {
  return {
    'actors.mobs.npcs.Shopkeeper': shopkeeper(),
    'actors.mobs.npcs.RatKing': ratKing(),
    'actors.mobs.npcs.Bee': {
      depths: DEPTHS.map(bee),
      drain: beeDrain(),
      view: new Bee().viewDistance,
    },
    'actors.mobs.npcs.MirrorImage': mirrorImage(),
  };
}
