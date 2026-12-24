// 覆盖：[ItemSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ItemSlot.java#item)、[LootIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/LootIndicator.java#update)、[Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#informer)、[WndInfoItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndInfoItem.java#WndInfoItem)、[WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#updateList)、[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#placeItems)。

import type { ItemWorld } from '@logic/testing/item-world';
import { Actor } from '@logic/actors/Actor';
import { Light } from '@logic/actors/buffs/Light';
import { HeroActionMove } from '@logic/actors/hero/HeroAction';
import { CharSprite } from '@logic/actors/CharSprite';
import { Rat } from '@logic/actors/mobs/Rat';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GameQueries } from '@logic/GameQueries';
import { itemRef } from '@logic/item-refs';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { Heap } from '@logic/items/Heap';
import { HeapType } from '@logic/items/HeapType';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { Potion } from '@logic/items/potions/Potion';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { Javelin } from '@logic/items/weapon/missiles/Javelin';
import { Pickaxe } from '@logic/items/quest/Pickaxe';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { Journal } from '@logic/Journal';
import { Random } from '@logic/outside';
import { QuickSlot } from '@logic/QuickSlot';
import { Rankings } from '@logic/Rankings';
import { registerAll } from '@logic/register-all';
import { HERO_CELL, newItemWorld } from '@logic/testing/item-world';
import { present } from '@shared/at';
import { beforeEach, describe, expect, test, vi } from 'vitest';

let world: ItemWorld;

beforeEach(() => {
  world = newItemWorld();
  registerAll();
  Potion.initColors();
  Scroll.initLabels();
  world.level.visited = world.level.map.map(() => false);
  world.level.mapped = world.level.map.map(() => false);
  world.level.visited[HERO_CELL] = true;
  world.level.visited[HERO_CELL + 1] = true;
});

function heapAt(cell: number, type: HeapType, ...items: PotionOfHealing[]): Heap {
  const heap = new Heap();
  heap.pos = cell;
  heap.type = type;
  items.forEach((item) => heap.items.push(item));
  world.level.heaps.put(cell, heap);
  return heap;
}

function ratAt(cell: number): Rat {
  const rat = new Rat();
  rat.pos = cell;
  rat.spriteOrNull = new CharSprite(rat);
  Actor.add(rat);
  return rat;
}

describe('物品', () => {
  test('没鉴定的武器写常见的力量要求，鉴定以后写实际的', () => {
    const sword = new ShortSword();
    sword.collectToBackpack();
    const view = () => GameQueries.itemDetails(itemRef(sword));
    expect(view()?.item.strength).toEqual({ text: `${sword.typicalSTR()}?`, tone: 'warning' });
    expect(view()?.item.mark).toBe('unidentified');
    expect(view()?.item.durability).toBeNull();
    expect(view()?.item.level).toBeNull();

    sword.identify();
    sword.STR = Dungeon.hero.STR() + 1;
    expect(view()?.item.strength).toEqual({ text: `:${sword.STR}`, tone: 'degraded' });
    expect(view()?.item.mark).toBeNull();
    expect(view()?.item.durability).toBe(1);
    expect(view()?.titleTone).toBe('normal');
    expect(view()?.item.plainName).toBe(sword.name());

    sword.upgrade();
    expect(view()?.item.level).toEqual({ text: '+1', tone: 'upgraded' });
    expect(view()?.titleTone).toBe('upgraded');
    sword.degrade();
    sword.degrade();
    sword.cursed = true;
    expect(view()?.item.level).toEqual({ text: '-1', tone: 'degraded' });
    expect(view()?.item.mark).toBe('cursed');
  });

  // 原版 ItemSlot：投掷武器不用鉴定就写实际的力量要求；力量要求大于英雄的力量才变色。
  test('没鉴定的投掷武器写实际的力量要求，刚好够时不变色', () => {
    const javelin = new Javelin();
    javelin.collectToBackpack();
    javelin.STR = Dungeon.hero.STR();
    const view = GameQueries.itemDetails(itemRef(javelin));
    expect(view?.item.strength).toEqual({ text: `:${javelin.STR}`, tone: 'normal' });
  });

  // 矿镐不是近战武器类，没鉴定等级也写实际的力量要求。
  test('矿镐写实际的力量要求', () => {
    const pickaxe = new Pickaxe();
    pickaxe.collectToBackpack();
    const view = GameQueries.itemDetails(itemRef(pickaxe));
    expect(view?.item.strength?.text).toBe(`:${pickaxe.STR}`);
  });

  test('知道有诅咒的 0 级写 +0；坏掉的升级装备用警告色', () => {
    const sword = new ShortSword();
    sword.collectToBackpack();
    sword.identify();
    sword.cursed = true;
    const view = () => GameQueries.itemDetails(itemRef(sword))?.item.level;
    expect(view()).toEqual({ text: '+0', tone: 'degraded' });
    sword.upgrade();
    vi.spyOn(sword, 'isBroken').mockReturnValue(true);
    expect(view()?.tone).toBe('warning');
  });

  test('编号失效返回 null；英雄死了没有动作', () => {
    const armor = new ClothArmor();
    expect(GameQueries.itemDetails(itemRef(armor))).toBeNull();
    armor.collectToBackpack();
    expect(GameQueries.itemDetails(itemRef(armor))?.actions).toContain('EQUIP');
    armor.identify();
    Dungeon.hero.HP = 0;
    expect(GameQueries.itemDetails(itemRef(armor))?.actions).toEqual([]);
    // 死后物品窗口照样画耐久条。
    expect(GameQueries.itemDetails(itemRef(armor))?.item.durability).toBe(1);
  });

  test('背包：四格装备、身上的包、金币', () => {
    Dungeon.gold = 42;
    const armor = new ClothArmor();
    Dungeon.hero.belongings.armor = armor;
    new ShortSword().collectToBackpack();
    const view = GameQueries.bags();
    expect(view.equipped.map((item) => item?.ref ?? null)).toEqual([
      null,
      itemRef(armor),
      null,
      null,
    ]);
    expect(view.bags.map((bag) => bag.kind)).toEqual(['backpack']);
    expect(view.bags[0]?.title).toBe('Backpack');
    expect(view.bags[0]?.items).toHaveLength(1);
    expect(view.gold).toBe(42);
    expect(view.goldDetails).toMatchObject({ actions: [], defaultAction: null });
    expect(view.goldDetails.info).toContain('A pile of 42 gold coins.');
    expect(GameQueries.isSelectable(view.goldDetails.item.ref, 'all')).toBe(false);
    expect(view.ownerAlive).toBe(true);
    Dungeon.hero.HP = 0;
    expect(GameQueries.bags().ownerAlive).toBe(false);
  });

  test('快捷栏里用完的物品数量是 0，不能用', () => {
    QuickSlot.primaryValue = PotionOfHealing;
    const { first, second } = GameQueries.quickslots();
    expect(first.item?.topLeft).toBe('0');
    expect(first.usable).toBe(false);
    expect(second.item).toBeNull();
  });
});

describe('地牢界面', () => {
  test('脚下的物品堆：箱子只给外面，水晶箱给里面，隐藏的不给', () => {
    const potion = new PotionOfHealing();
    const heap = heapAt(HERO_CELL, HeapType.CHEST, potion);
    const chest = GameQueries.hud().loot;
    expect(chest?.key).toBe(`heap:${HeapType.CHEST}`);
    expect(chest?.look.image).toBe(heap.image());
    heap.type = HeapType.CRYSTAL_CHEST;
    expect(GameQueries.hud().loot?.look.image).toBe(potion.image());
    heap.type = HeapType.HIDDEN;
    expect(GameQueries.hud().loot).toBeNull();
  });

  test('出口去过或者画出来才知道', () => {
    world.level.exit = HERO_CELL + 40;
    expect(GameQueries.hud().exit.known).toBe(false);
    world.level.mapped[world.level.exit] = true;
    expect(GameQueries.hud().exit.known).toBe(true);
  });

  test('状态图标不含没有图标的；没有敌人时给 null', () => {
    const light = new Light();
    light.attachTo(Dungeon.hero);
    expect(GameQueries.heroBuffs()).toEqual([{ icon: light.icon(), name: light.toString() }]);
    expect(GameQueries.visibleEnemy(3)).toBeNull();
    expect(GameQueries.adjacentEnemies()).toEqual([]);
  });

  test('敌人按个数取余，相邻的才给攻击按钮', () => {
    const near = ratAt(HERO_CELL + 1);
    const far = ratAt(HERO_CELL + 3);
    vi.spyOn(Dungeon.hero, 'visibleEnemies').mockReturnValue(2);
    vi.spyOn(Dungeon.hero, 'visibleEnemy').mockImplementation((i) => (i % 2 === 0 ? near : far));
    expect(GameQueries.adjacentEnemies().map((enemy) => enemy.char)).toEqual([near.sprite.ref]);
    expect(GameQueries.visibleEnemy(5)).toBe(far.sprite.ref);
  });
});

describe('查看一格', () => {
  test('地图外、没去过的不知道；看不见的只说地形', () => {
    expect(GameQueries.describeCell(-1).kind).toBe('unknown');
    expect(GameQueries.describeCell(world.level.map.length).kind).toBe('unknown');
    expect(GameQueries.describeCell(HERO_CELL + 2).kind).toBe('unknown');
    ratAt(HERO_CELL + 1);
    Dungeon.visible[HERO_CELL + 1] = false;
    expect(GameQueries.describeCell(HERO_CELL + 1).kind).toBe('terrain');
  });

  test('没去过但被地图画出来的格子也能查看', () => {
    world.level.mapped[HERO_CELL + 2] = true;
    expect(GameQueries.describeCell(HERO_CELL + 2).kind).toBe('terrain');
  });

  test('有被打断的动作时才能继续', () => {
    expect(GameQueries.hud().canResume).toBe(false);
    Dungeon.hero.lastAction = new HeroActionMove(HERO_CELL + 1);
    expect(GameQueries.hud().canResume).toBe(true);
  });

  test('英雄、怪物、卖的东西、物品堆的次序', () => {
    const cell = HERO_CELL + 1;
    expect(GameQueries.describeCell(HERO_CELL).kind).toBe('hero');
    const heap = heapAt(cell, HeapType.FOR_SALE, new PotionOfHealing());
    const sale = GameQueries.describeCell(cell);
    expect(sale.kind).toBe('forSale');
    expect('title' in sale ? sale.title : '').toMatch(/^FOR SALE: .+ - \d+g$/);
    heap.items.push(new PotionOfHealing());
    expect(GameQueries.describeCell(cell).kind).toBe('heap');
    heap.type = HeapType.TOMB;
    expect(GameQueries.describeCell(cell)).toMatchObject({ kind: 'heap', title: 'Tomb' });
    heap.type = HeapType.HIDDEN;
    expect(GameQueries.describeCell(cell).kind).toBe('terrain');
    const rat = ratAt(cell);
    rat.HP = rat.HT / 2;
    expect(GameQueries.describeCell(cell)).toMatchObject({
      kind: 'mob',
      health: 0.5,
      text: `${rat.description()}\n\n${rat.state.status()}.`,
    });
  });
});

describe('窗口和页面', () => {
  test('图鉴：认识的在前，不认识的写真名、用问号图', () => {
    const potion = new PotionOfHealing();
    potion.setKnown();
    const list = GameQueries.catalogue('potions');
    expect(list).toHaveLength(12);
    expect(list[0]).toMatchObject({ known: true, name: potion.name() });
    expect(list[1]).toMatchObject({ known: false, image: 127, details: null });
    expect(list[1]?.name.startsWith('Potion of')).toBe(true);
    expect(GameQueries.catalogue('scrolls')).toHaveLength(12);
  });

  test('图鉴：认识而且身上有的带第一叠的数量，不认识的不带', () => {
    const { backpack } = Dungeon.hero.belongings;
    const potion = new PotionOfHealing();
    potion.setQuantity(3);
    potion.collect(backpack);
    const held = () =>
      GameQueries.catalogue('potions').find((one) => one.name === potion.trueName());
    expect(held()?.held).toBeNull();
    potion.setKnown();
    expect(held()?.held).toEqual({ ref: GameQueries.bags().bags[0]?.items[0]?.ref, quantity: 3 });
    expect(GameQueries.catalogue('potions').filter((one) => one.held !== null)).toHaveLength(1);
  });

  test('图鉴里认识的排到前面，即使登记的次序靠后', () => {
    const last = Potion.allClasses().at(-1);
    const potion = new (present(last, '药水的类'))();
    potion.setKnown();
    expect(GameQueries.catalogue('potions')[0]).toMatchObject({ known: true, name: potion.name() });
  });

  test('徽章页分全部的和这一局的', () => {
    const filtered = vi.spyOn(Badges, 'filtered');
    GameQueries.badges('global');
    GameQueries.badges('local');
    expect(filtered.mock.calls).toEqual([[true], [false]]);
  });

  test('日志簿给排好的副本，不改原来的次序', () => {
    Journal.add('ALCHEMY');
    Dungeon.depth = 3;
    Journal.add('GARDEN');
    expect(GameQueries.journal()).toEqual([
      { text: 'Garden', depth: 3, current: true },
      { text: 'Alchemy pot', depth: 1, current: false },
    ]);
    expect(Journal.records[0]?.feature).toBe('ALCHEMY');
  });

  test('没有存档、徽章、排行榜时的页面查询', () => {
    expect(GameQueries.savedGame('MAGE')).toBeNull();
    expect(GameQueries.isBadgeUnlocked('BOSS_SLAIN_3')).toBe(false);
    expect(GameQueries.badges('global')).toEqual([]);
    expect(GameQueries.classInfo('MAGE')).toMatchObject({ title: 'Mage', masteryUnlocked: false });
    Badges.validateMastery();
    expect(GameQueries.rankings()).toMatchObject({ records: [], showTotal: false });
    Rankings.totalNumber = Rankings.TABLE_SIZE;
    expect(GameQueries.rankings().showTotal).toBe(true);
  });

  test('查询不取随机数', () => {
    heapAt(HERO_CELL, HeapType.HEAP, new PotionOfHealing());
    const spies = [vi.spyOn(Random, 'Float'), vi.spyOn(Random, 'Int')];
    GameQueries.hud();
    GameQueries.describeCell(HERO_CELL);
    GameQueries.catalogue('potions');
    GameQueries.bags();
    GameQueries.heroSheet();
    GameQueries.currentGame();
    for (const spy of spies) {
      expect(spy).not.toHaveBeenCalled();
    }
  });
});
