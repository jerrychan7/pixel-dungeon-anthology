// 游戏里的 wiki 链接不能说出玩家还不知道的事。新写的，对应的功能原版没有。

import { Item } from '@logic/items/Item';
import type { ItemWorld } from '@logic/testing/item-world';
import { CharSprite } from '@logic/actors/CharSprite';
import { Actor } from '@logic/actors/Actor';
import { Badges } from '@logic/Badges';
import { Mimic } from '@logic/actors/mobs/Mimic';
import { GameQueries } from '@logic/GameQueries';
import { Heap } from '@logic/items/Heap';
import { HeapType } from '@logic/items/HeapType';
import { Potion } from '@logic/items/potions/Potion';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { ScrollOfWipeOut } from '@logic/items/scrolls/ScrollOfWipeOut';
import { Sheep } from '@logic/items/wands/WandOfFlock';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { Terrain } from '@logic/levels/Terrain';
import { detailsOf } from '@logic/queries/item-view';
import { registerAll, storedClasses } from '@logic/register-all';
import { HERO_CELL, newItemWorld } from '@logic/testing/item-world';
import { present } from '@shared/at';
import links from 'virtual:wiki-links';
import { beforeEach, describe, expect, test } from 'vitest';
import { wikiUrl } from './wiki-href';

const CELL = HERO_CELL + 1;
const KINDS = ['potions', 'scrolls', 'wands', 'rings'] as const;

let world: ItemWorld;

beforeEach(() => {
  world = newItemWorld();
  registerAll();
  Potion.initColors();
  Scroll.initLabels();
  // 认出全部种类时会发徽章。
  Badges.loadGlobal();
  world.level.visited = world.level.map.map(() => true);
});

const isItemClass = (cl: new () => unknown): cl is new () => Item => cl.prototype instanceof Item;

const itemsUnder = (prefix: string): (new () => Item)[] =>
  storedClasses()
    .flatMap((entry) =>
      entry.restorable &&
      entry.id.startsWith(`items.${prefix}.`) &&
      entry.id.split('.').length === 3
        ? [entry.cl]
        : [],
    )
    .filter(isItemClass);

// 和物品窗口拿到的是同一份。背包装不下全部种类，这里不往背包里放。
const details = detailsOf;

function heapAt(type: HeapType, item: Item): void {
  const heap = new Heap();
  heap.pos = CELL;
  heap.type = type;
  heap.items.push(item);
  world.level.heaps.put(CELL, heap);
}

function cellUrl(cell = CELL): string | null {
  const view = GameQueries.describeCell(cell);
  return view.kind === 'hero' || view.kind === 'unknown' ? null : wikiUrl(view.subject);
}

describe('药剂、卷轴、法杖和戒指', () => {
  test.each(KINDS)('认出种类以前 %s 只链到这一类的整页，认出以后链到自己的条目', (kind) => {
    const classes = itemsUnder(kind);
    expect(classes.length).toBeGreaterThan(10);
    // 先查全部没认出的：只剩一种没认出时会自动认出它。
    // 魔法飞弹法杖一开始就是认识的；抹除卷轴不参加外观分配，游戏里得不到。两者的名字都直接显示。
    const items = classes
      .filter((cl) => cl !== WandOfMagicMissile && cl !== ScrollOfWipeOut)
      .map((cl) => new cl());
    for (const item of items) {
      const before = details(item);
      expect(before.subject).toBe(kind);
      expect(wikiUrl(before.subject)).toBe(`/wiki/original/${kind}/`);
    }
    for (const item of items) {
      item.identify();
      const after = wikiUrl(details(item).subject);
      expect(after).toMatch(new RegExp(`^/wiki/original/${kind}/#[a-z0-9-]+$`));
    }
  });

  test('地上和要价出售的没认出的药剂也只链到药剂页', () => {
    const cl = present(itemsUnder('potions')[0], '药剂类');
    for (const type of [HeapType.HEAP, HeapType.FOR_SALE]) {
      heapAt(type, new cl());
      expect(cellUrl()).toBe('/wiki/original/potions/');
    }
  });
});

test('诅咒、等级和附魔不改变链接', () => {
  const plain = wikiUrl(details(new ShortSword()).subject);
  expect(plain).toBe('/wiki/original/weapons/#short-sword');
  const sword = new ShortSword();
  sword.upgrade();
  sword.enchant();
  sword.cursed = true;
  expect(wikiUrl(details(sword).subject)).toBe(plain);
  sword.identify();
  expect(wikiUrl(details(sword).subject)).toBe(plain);
});

test('箱子、坟墓和遗骨不放链接，宝箱怪和普通箱子一样', () => {
  const cl = present(itemsUnder('wands')[0], '法杖类');
  for (const type of [
    HeapType.CHEST,
    HeapType.MIMIC,
    HeapType.LOCKED_CHEST,
    HeapType.CRYSTAL_CHEST,
    HeapType.TOMB,
    HeapType.SKELETON,
  ]) {
    heapAt(type, new cl());
    expect([type, cellUrl()]).toEqual([type, null]);
  }
});

test('现了形的宝箱怪和羊群法杖的绵羊链到自己讲到的地方', () => {
  const mimic = new Mimic();
  const sheep = new Sheep();
  for (const [mob, url] of [
    [mimic, '/wiki/original/monsters/#mimic'],
    [sheep, '/wiki/original/wands/#wand-of-flock'],
  ] as const) {
    mob.pos = CELL;
    mob.spriteOrNull = new CharSprite(mob);
    Actor.add(mob);
    expect(cellUrl()).toBe(url);
    Actor.remove(mob);
  }
});

test('没发现的陷阱和暗门不放链接，现了形的陷阱链到楼层页上的那一节', () => {
  const secret = Object.entries(Terrain).filter(([name]) => name.startsWith('SECRET_'));
  expect(secret.length).toBeGreaterThan(8);
  for (const [name, tile] of secret) {
    world.level.map[CELL] = Number(tile);
    expect([name, cellUrl()]).toEqual([name, null]);
  }
  world.level.map[CELL] = Terrain.TOXIC_TRAP;
  expect(cellUrl()).toBe('/wiki/original/floors/#trap-toxic');
  world.level.map[CELL] = Terrain.INACTIVE_TRAP;
  expect(cellUrl()).toBeNull();
});

test('图鉴里不认识的种类点不开，认识的链到自己的条目', () => {
  const first = present(Potion.allClasses()[0], '药剂类');
  new first().identify();
  for (const entry of GameQueries.catalogue('potions')) {
    expect(entry.details !== null).toBe(entry.known);
    if (entry.details !== null) {
      expect(wikiUrl(entry.details.subject)).toMatch(/\/potions\/#/);
    }
  }
});

// 基类、地上的物品堆、法杖和戒指内部用的状态，都没有自己的窗口。
const NO_WINDOW = /^items\.(bags\.Bag|Heap|rings\.RingOf\w+\.\w+|wands\.Wand\.Charger)$/;

test('物品、怪物和植物的每个类要么有链接，要么没有自己的窗口', () => {
  const missing = storedClasses()
    .map(({ id }) => id)
    .filter((id) => /^(items|plants|actors\.mobs)\./.test(id) && links[id] === undefined)
    .filter((id) => !/^items\.(weapon\.enchantments|armor\.glyphs)\./.test(id))
    .filter((id) => !NO_WINDOW.test(id));
  expect(missing).toEqual([]);
});
