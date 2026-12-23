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
import { t } from '@logic/items/scrolls/i18n';
import { capitalizeShown } from '@shared/i18n';

// 是不是靠这次阅读才知道是哪种卷轴。
let identifiedByUse = false;

onReset(() => {
  identifiedByUse = false;
});

const TITLE = () => t('InventoryScroll.title');

export abstract class InventoryScroll extends Scroll {
  protected inventoryTitle = TITLE;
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
    ask({ kind: 'item', mode: this.mode, title: this.inventoryTitle() }, (answer) => {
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
      {
        title: capitalizeShown(this.name()),
        text: t('InventoryScroll.warning'),
        options: [t('InventoryScroll.yes'), t('InventoryScroll.no')],
        closable: false,
      },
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
