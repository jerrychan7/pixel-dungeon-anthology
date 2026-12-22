// 对应 [InventoryScroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/InventoryScroll.java#InventoryScroll,inventoryTitle,mode,TXT_WARNING,TXT_YES,TXT_NO,doRead,confirmCancelation,onItemSelected,identifiedByUse,itemSelector)。

import type { BagMode } from '@logic/questions';
import { Assets } from '@content/Assets';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { itemOf } from '@logic/item-refs';
import { askOptions } from '@logic/items/ask-options';
import { Item } from '@logic/items/Item';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { notify } from '@logic/outside';
import { ask } from '@logic/questions';
import { onReset } from '@logic/reset';
import { present } from '@shared/at';

const TXT_WARNING = 'Do you really want to cancel this scroll usage? It will be consumed anyway.';
const TXT_YES = "Yes, I'm positive";
const TXT_NO = 'No, I changed my mind';

// 是不是靠这次阅读才知道是哪种卷轴。
let identifiedByUse = false;

onReset(() => {
  identifiedByUse = false;
});

export abstract class InventoryScroll extends Scroll {
  protected inventoryTitle = 'Select an item';
  protected mode: BagMode = 'all';

  protected override doRead(): void {
    if (this.isKnown()) {
      identifiedByUse = false;
    } else {
      this.setKnown();
      identifiedByUse = true;
    }

    this.selectItem();
  }

  private selectItem(): void {
    ask({ kind: 'item', mode: this.mode, title: this.inventoryTitle }, (answer) => {
      if (answer === null) {
        InventoryScroll.itemSelector(null);
      } else if ('item' in answer) {
        InventoryScroll.itemSelector(present(itemOf(answer.item), '选中的物品'));
      } else {
        throw new TypeError('选物品的问题，回答里没有物品。');
      }
    });
  }

  protected confirmCancelation(): void {
    askOptions(
      { title: this.name(), text: TXT_WARNING, options: [TXT_YES, TXT_NO], closable: false },
      (index) => {
        if (index === 0) {
          Item.curUser.spendAndNext(Scroll.TIME_TO_READ);
          identifiedByUse = false;
        } else {
          this.selectItem();
        }
      },
    );
  }

  protected abstract onItemSelected(item: Item): void;

  // 原版的监听者 itemSelector。正在读的那一张是 curItem，不一定是 doRead 所在的对象。
  private static itemSelector(item: Item | null): void {
    const scroll = Item.curItem;
    if (!(scroll instanceof InventoryScroll)) {
      throw new TypeError('正在读的物品不是要选物品的卷轴。');
    }
    if (item !== null) {
      scroll.onItemSelected(item);
      scroll.readAnimation();

      notify({ kind: 'sound', name: Assets.SND_READ });
      Invisibility.dispel();
    } else if (identifiedByUse) {
      scroll.confirmCancelation();
    } else {
      scroll.collect(Item.curUser.belongings.backpack);
    }
  }
}
