// 店主、鼠王、蜜蜂、镜像。

import { Bee } from '@logic/actors/mobs/npcs/Bee';
import { MirrorImage } from '@logic/actors/mobs/npcs/MirrorImage';
import { idOfClass } from '@logic/class-ids';
import { Dungeon } from '@logic/Dungeon';
import { itemChances } from '@content/item-chances';
import { buyPrice } from '@logic/items/trade';
import { Item } from '@logic/items/Item';
import { ScrollOfMirrorImage } from '@logic/items/scrolls/ScrollOfMirrorImage';
import { Room, RoomDoor } from '@logic/levels/Room';
import { paint } from '@logic/levels/painters/ShopPainter';
import { itemOf, objectOf } from '../core/game';
import { openScene, place, settle } from '../core/scene';
import type { Range } from '../core/types';
import { bounds, sample } from '../core/walk';
import { DEPTHS } from '../core/measure';
import { numberField } from './tools';

function shopRoom(): Room {
  const room = Object.assign(new Room(), { left: 4, top: 4, right: 14, bottom: 14 });
  room.connected.set(new Room(), new RoomDoor(4, 9));
  return room;
}

// 一层商店里每种东西有几件。
function stockOnce(depth: number, seed: number): Record<string, number> {
  const { level } = openScene({ depth, seed });
  Dungeon.depth = depth;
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

const listed = (id: string): 'POTION' | 'SCROLL' | null =>
  itemChances.POTION.some((one) => one.id === id)
    ? 'POTION'
    : itemChances.SCROLL.some((one) => one.id === id)
      ? 'SCROLL'
      : null;

// 买价：不认得这种药水或卷轴时和认得以后可能不同。
function priceOf(id: string): Range {
  const item = objectOf(id);
  if (!(item instanceof Item)) {
    throw new TypeError(`${id} 不是物品。`);
  }
  const before = buyPrice(item);
  const after = buyPrice(itemOf(id));
  return { min: Math.min(before, after), max: Math.max(before, after) };
}

function randomPrice(category: 'POTION' | 'SCROLL', depth: number): Range {
  openScene({ depth });
  Dungeon.depth = depth;
  const prices = itemChances[category]
    .filter(({ chance }) => chance > 0)
    .map(({ id }) => priceOf(id));
  return {
    min: Math.min(...prices.map(({ min }) => min)),
    max: Math.max(...prices.map(({ max }) => max)),
  };
}

function sellPrice(id: string): number {
  return itemOf(id).price();
}

function shopOn(depth: number) {
  const runs = Array.from({ length: 40 }, (_, i) => i);
  // paint 里的随机数取自场面的种子，换种子才会换货。
  const stocks = runs.map((i) => stockOnce(depth, i + 1));
  const ids = [...new Set(stocks.flatMap((stock) => Object.keys(stock)))].toSorted((a, b) =>
    a.localeCompare(b, 'en'),
  );
  const least = (id: string): number => Math.min(...stocks.map((stock) => stock[id] ?? 0));
  const fixed = ids.filter((id) => least(id) > 0);
  const oneOf = ids.filter((id) => least(id) === 0 && listed(id) === null);
  const first = stocks[0] ?? {};
  const randomCount = (category: 'POTION' | 'SCROLL'): number =>
    Object.entries(first)
      .filter(([id]) => listed(id) === category)
      .reduce((sum, [id, count]) => sum + count - least(id), 0);
  const row = (id: string, count: number) => {
    openScene({ depth });
    Dungeon.depth = depth;
    return { item: id, count, buy: priceOf(id), sell: sellPrice(id) };
  };
  return {
    depth,
    fixed: fixed.map((id) => row(id, least(id))),
    oneOf: oneOf.map((id) => row(id, 1)),
    potions: { count: randomCount('POTION'), buy: randomPrice('POTION', depth) },
    scrolls: { count: randomCount('SCROLL'), buy: randomPrice('SCROLL', depth) },
  };
}

function shopkeeper() {
  const depths = DEPTHS.filter((depth) => {
    openScene({ depth });
    Dungeon.depth = depth;
    return Dungeon.shopOnLevel();
  });
  // 第 21 层的店要做完小恶魔的任务才开。
  return { shops: [...depths, 21].map(shopOn) };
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
    'actors.mobs.npcs.Bee': { depths: DEPTHS.map(bee), drain: beeDrain() },
    'actors.mobs.npcs.MirrorImage': mirrorImage(),
  };
}
