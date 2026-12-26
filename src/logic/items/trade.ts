// 对应 [WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#WndTradeItem,hide,createDescription,sell,sellOne,price,buy,TXT_SALE,TXT_BUY,TXT_SELL,TXT_SELL_1,TXT_SELL_ALL,TXT_CANCEL,TXT_SOLD,TXT_BOUGHT)和 [Shopkeeper.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Shopkeeper.java#sell,itemSelector)。先后次序见 [卖](/docs/research/original/rules-in-windows-and-scenes.md#卖) 和
// [买](/docs/research/original/rules-in-windows-and-scenes.md#买)。查看货物时没有按钮的那种窗口由界面自己显示，价格用 buyPrice。
// 对应 [WndTradeItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndTradeItem.java#owner)。

import { capitalizeShown } from '@shared/i18n';
import type { QuestionId } from '@logic/GameEvent';
import type { Heap } from '@logic/items/Heap';
import type { Item } from '@logic/items/Item';
import { classOf } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { itemOf } from '@logic/item-refs';
import { EquipableItem } from '@logic/items/EquipableItem';
import { ask, withdraw } from '@logic/questions';
import { present } from '@shared/at';
import { t } from '@logic/items/i18n';

// 原版的 price(Item)。卖出时不用它，用物品自己的 price()。
export function buyPrice(item: Item): number {
  const price = item.price() * 5 * (Math.trunc(Dungeon.depth / 5) + 1);
  return Dungeon.hero.buff(classOf('Haggling')) !== null && price >= 2
    ? Math.trunc(price / 2)
    : price;
}

function earn(item: Item, price: number): void {
  new (classOf('Gold'))(price).doPickUp(Dungeon.hero);
  GLog.i(() => t('Trade.sold', { item: item.name(), price }));
}

// 整堆卖掉。穿着的卸不下来时什么也不做。
export function sell(item: Item): void {
  const { hero } = Dungeon;

  if (item.isEquipped(hero)) {
    if (!(item instanceof EquipableItem)) {
      throw new TypeError(`${item.name()} 穿在身上，却不是能穿戴的物品。`);
    }
    if (!item.doUnequip(hero, false)) {
      return;
    }
  }
  item.detachAll(hero.belongings.backpack);

  earn(item, item.price());
}

export function sellOne(item: Item): void {
  if (item.quantity() <= 1) {
    sell(item);
  } else {
    const one = present(item.detach(Dungeon.hero.belongings.backpack), '卖掉的那一件');
    earn(one, one.price());
  }
}

// 不检查金币够不够，那由提问时的选项管。
export function buy(heap: Heap): void {
  const { hero } = Dungeon;
  const item = heap.pickUp();

  const price = buyPrice(item);
  Dungeon.gold -= price;

  GLog.i(() => t('Trade.bought', { item: item.name(), price }));

  if (!item.doPickUp(hero)) {
    Dungeon.level.drop(item, heap.pos).dropped();
  }
}

type TitleTone = 'degraded' | 'upgraded' | 'broken';

function titleTone(item: Item): { readonly titleTone?: TitleTone } {
  if (!item.levelKnown || item.level() === 0) {
    return {};
  }
  if (item.level() < 0) {
    return { titleTone: 'degraded' };
  }
  return { titleTone: item.isBroken() ? 'broken' : 'upgraded' };
}

interface Choice {
  readonly label: string;
  readonly enabled: boolean;
  readonly run: () => void;
}

// 问怎么处理一件物品，最后总有一个「算了」。after 在选完以后执行，不管选了什么、有没有选。
function askTrade(item: Item, title: string, choices: readonly Choice[], after: () => void): void {
  const options = choices.map(({ label, enabled }) => ({ label, enabled }));
  options.push({ label: t('Trade.cancel'), enabled: true });
  ask(
    {
      kind: 'dialog',
      icon: { item: item.look() },
      title,
      ...titleTone(item),
      text: item.info(),
      options,
      closable: true,
    },
    (answer) => {
      if (answer !== null && !('option' in answer)) {
        throw new TypeError('选按钮的问题，回答里没有按钮。');
      }
      if (answer !== null) {
        choices[answer.option]?.run();
      }
      after();
    },
  );
}

function askHowMany(item: Item, choosing: QuestionId): void {
  const all = item.price();
  const choices: Choice[] = [];
  if (item.quantity() === 1) {
    choices.push({
      label: t('Trade.sell', { price: all }),
      enabled: true,
      run: () => {
        sell(item);
      },
    });
  } else {
    choices.push(
      {
        label: t('Trade.sellOne', { price: Math.trunc(all / item.quantity()) }),
        enabled: true,
        run: () => {
          sellOne(item);
        },
      },
      {
        label: t('Trade.sellAll', { price: all }),
        enabled: true,
        run: () => {
          sell(item);
        },
      },
    );
  }
  askTrade(item, capitalizeShown(item.toString()), choices, () => {
    // 关掉下面那个选物品的窗口，再重新打开，接着卖。
    withdraw(choosing);
    askToSell();
  });
}

// 原版的 Shopkeeper.sell()。选中一件以后，先重新问一次选物品，再在上面问这一件卖几个。
export function askToSell(): QuestionId {
  return ask({ kind: 'item', mode: 'forSale', title: t('Trade.selectItem') }, (answer) => {
    if (answer !== null && !('item' in answer)) {
      throw new TypeError('选物品的问题，回答里没有物品。');
    }
    const item = answer === null ? null : itemOf(answer.item);
    if (item !== null) {
      askHowMany(item, askToSell());
    }
  });
}

// 原版的 new WndTradeItem(heap, true)。金币不够时不能选「买」。
export function askToBuy(heap: Heap): void {
  const item = present(heap.peek(), '要买的物品');
  const price = buyPrice(item);
  const buyIt: Choice = {
    label: t('Trade.buy', { price }),
    enabled: price <= Dungeon.gold,
    run: () => {
      buy(heap);
    },
  };
  askTrade(item, t('Trade.sale', { item: item.toString(), price }), [buyIt], () => {});
}
