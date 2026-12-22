// 覆盖：[WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#WndTradeItem:55-113,WndTradeItem:115-160,hide,createDescription,sell,sellOne,price,buy,TXT_SALE,TXT_BUY,TXT_SELL,TXT_SELL_1,TXT_SELL_ALL,TXT_CANCEL,TXT_SOLD,TXT_BOUGHT)、[Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#sell,itemSelector)。

import type { Hero } from '@logic/actors/hero/Hero';
import type { Question } from '@logic/questions';
import type { ItemWorld } from '@logic/testing/item-world';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { itemRef } from '@logic/item-refs';
import { EquipableItem } from '@logic/items/EquipableItem';
import { Heap } from '@logic/items/Heap';
import { Item } from '@logic/items/Item';
import { Haggling, RingOfHaggler } from '@logic/items/rings/RingOfHaggler';
import { askToBuy, askToSell, buy, buyPrice, sell, sellOne } from '@logic/items/trade';
import { answerQuestion } from '@logic/questions';
import { Statistics } from '@logic/Statistics';
import { newItemWorld } from '@logic/testing/item-world';
import { beforeEach, describe, expect, test } from 'vitest';

class Ware extends Item {
  constructor() {
    super();
    this.nameValue = 'ware';
    this.stackable = true;
  }

  override price(): number {
    return 3 * this.quantityValue;
  }

  override info(): string {
    return 'about ware';
  }
}

class Coat extends EquipableItem {
  worn = true;

  constructor() {
    super();
    this.nameValue = 'coat';
  }

  override isEquipped(): boolean {
    return this.worn;
  }

  override doEquip(_hero: Hero): boolean {
    return true;
  }

  override price(): number {
    return 10;
  }
}

let world: ItemWorld;
let texts: string[];
beforeEach(() => {
  world = newItemWorld();
  texts = [];
  GLog.update.removeAll();
  GLog.update.add({
    onSignal: ({ text }) => {
      texts.push(text);
    },
  });
});

function ware(quantity: number): Ware {
  const item = new Ware();
  item.setQuantity(quantity);
  return item;
}

function haggle(): void {
  new Haggling(new RingOfHaggler()).attachTo(world.hero);
  // 生效时会认出这枚戒指、记一条日志，和买卖无关。
  texts = [];
}

describe('卖', () => {
  test('整堆卖掉，累计金币也增加', () => {
    const item = ware(4);
    item.collectToBackpack();
    haggle();
    sell(item);
    expect(world.hero.belongings.backpack.items).toEqual([]);
    expect([Dungeon.gold, Statistics.goldCollected]).toEqual([12, 12]);
    expect(texts).toEqual(["You've sold your ware for 12g"]);
  });

  test('只卖一件；只剩一件时等于全卖', () => {
    const item = ware(2);
    item.collectToBackpack();
    sellOne(item);
    expect([item.quantity(), Dungeon.gold]).toEqual([1, 3]);
    sellOne(item);
    expect(Dungeon.gold).toBe(6);
    expect(world.hero.belongings.backpack.items).toEqual([]);
  });

  test('穿着的先脱下，脱不下来就不卖', () => {
    const coat = new Coat();
    coat.cursed = true;
    sell(coat);
    expect(Dungeon.gold).toBe(0);
    coat.cursed = false;
    sell(coat);
    expect(Dungeon.gold).toBe(10);
    expect(world.hero.belongings.backpack.items).toEqual([]);
  });
});

describe('买', () => {
  test('价格按深度翻倍，议价戒指减半再截断', () => {
    const item = ware(1);
    Dungeon.depth = 4;
    expect(buyPrice(item)).toBe(15);
    Dungeon.depth = 5;
    expect(buyPrice(item)).toBe(30);
    haggle();
    Dungeon.depth = 4;
    expect(buyPrice(item)).toBe(7);
    expect(buyPrice(new Item())).toBe(0);
  });

  function shelf(item: Item): Heap {
    const heap = world.level.drop(item, 200);
    heap.type = 'FOR_SALE';
    return heap;
  }

  test('付钱以后放进背包', () => {
    Dungeon.gold = 20;
    const item = ware(1);
    buy(shelf(item));
    expect(Dungeon.gold).toBe(5);
    expect(world.hero.belongings.backpack.items).toEqual([item]);
    expect(world.level.heaps.get(200)).toBeNull();
    expect(texts).toEqual(["You've bought ware for 15g"]);
  });

  test('背包满了也收钱，东西放回原地变成普通的一堆', () => {
    Dungeon.gold = 20;
    world.hero.belongings.backpack.size = 0;
    const item = ware(1);
    buy(shelf(item));
    expect(Dungeon.gold).toBe(5);
    expect(world.level.heaps.get(200)).toMatchObject({ type: 'HEAP', pos: 200 });
  });

  test('提问：金币不够时不能选「买」，选「算了」不成交', () => {
    const heap = shelf(ware(1));
    Dungeon.gold = 14;
    askToBuy(heap);
    expect(world.view.questions).toEqual([
      {
        kind: 'dialog',
        id: 1,
        icon: { item: { image: 0, glowing: null } },
        title: 'FOR SALE: ware - 15g',
        text: 'about ware',
        options: [
          { label: 'Buy for 15g', enabled: false },
          { label: 'Never mind', enabled: true },
        ],
        closable: true,
      },
    ]);
    answerQuestion(1, { option: 1 });
    expect(heap.size()).toBe(1);

    Dungeon.gold = 15;
    askToBuy(heap);
    answerQuestion(2, { option: 0 });
    expect(Dungeon.gold).toBe(0);
  });
});

describe('卖东西的提问', () => {
  const last = (): Question | undefined => world.view.questions.at(-1);

  function choose(item: Item): void {
    askToSell();
    answerQuestion(1, { item: itemRef(item) });
  }

  test('选中一件以后，先重新问选物品，再问怎么卖；卖完收回下面那个，再重新问', () => {
    const item = ware(3);
    item.collectToBackpack();
    choose(item);
    expect(world.view.questions.map(({ kind, id }) => [kind, id])).toEqual([
      ['item', 1],
      ['item', 2],
      ['dialog', 3],
    ]);
    expect(world.view.questions[0]).toEqual({
      kind: 'item',
      id: 1,
      mode: 'forSale',
      title: 'Select an item to sell',
    });
    expect(last()).toMatchObject({
      title: 'Ware x3',
      options: [
        { label: 'Sell 1 for 3g', enabled: true },
        { label: 'Sell all for 9g', enabled: true },
        { label: 'Never mind', enabled: true },
      ],
    });
    answerQuestion(3, { option: 0 });
    expect(Dungeon.gold).toBe(3);
    expect(world.view.withdrawn).toEqual([2]);
    expect(last()).toMatchObject({ kind: 'item', id: 4 });
  });

  test('全卖；只有一件时只有一个选项', () => {
    const item = ware(3);
    item.collectToBackpack();
    choose(item);
    answerQuestion(3, { option: 1 });
    expect(Dungeon.gold).toBe(9);

    const single = ware(1);
    single.collectToBackpack();
    answerQuestion(4, { item: itemRef(single) });
    expect(last()).toMatchObject({ options: [{ label: 'Sell for 3g' }, { label: 'Never mind' }] });
    answerQuestion(6, { option: 0 });
    expect(Dungeon.gold).toBe(12);
  });

  test('不选就关掉时不卖，但照样重新问', () => {
    const item = ware(1);
    item.collectToBackpack();
    choose(item);
    answerQuestion(3, null);
    expect(Dungeon.gold).toBe(0);
    expect(last()).toMatchObject({ kind: 'item', id: 4 });
    answerQuestion(4, null);
    expect(world.view.questions).toHaveLength(4);
  });

  test('编号失效时当成没有选', () => {
    choose(ware(1));
    expect(world.view.questions).toHaveLength(1);
  });

  test('标题的颜色看知道的等级和损坏', () => {
    const tone = (level: number, known: boolean, broken = false): unknown => {
      const heap = new Heap();
      const item = new Coat();
      item.setLevel(level);
      item.levelKnown = known;
      if (broken) {
        item.use();
      }
      heap.drop(item);
      askToBuy(heap);
      const question = last();
      return question?.kind === 'dialog' ? question.titleTone : question;
    };
    expect(tone(1, false)).toBeUndefined();
    expect(tone(0, true)).toBeUndefined();
    expect(tone(-1, true)).toBe('degraded');
    expect(tone(1, true)).toBe('upgraded');
    expect(tone(1, true, true)).toBe('broken');
  });
});
