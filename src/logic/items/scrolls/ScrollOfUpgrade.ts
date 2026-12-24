// 对应 [ScrollOfUpgrade.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfUpgrade.java#ScrollOfUpgrade,TXT_LOOKS_BETTER,onItemSelected,upgrade,desc)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { InventoryScroll } from '@logic/items/scrolls/InventoryScroll';
import { ScrollOfRemoveCurse } from '@logic/items/scrolls/ScrollOfRemoveCurse';
import { t } from '@logic/items/scrolls/i18n';

const NAME = () => t('ScrollOfUpgrade.name');
const TITLE = () => t('ScrollOfUpgrade.title');

export class ScrollOfUpgrade extends InventoryScroll {
  constructor() {
    super();
    this.nameText = NAME;
    this.inventoryTitle = TITLE;
    this.mode = 'upgradeable';
  }

  protected override onItemSelected(item: Item): void {
    ScrollOfRemoveCurse.uncurse(Dungeon.hero, item);
    if (item.isBroken()) {
      item.fix();
    } else {
      item.upgrade();
    }

    ScrollOfUpgrade.upgrade(Item.curUser);
    GLog.p(() => t('ScrollOfUpgrade.looksBetter', { item: item.name() }));

    Badges.validateItemLevelAquired(item);
  }

  // 只放粒子，和升级物品的实例方法 upgrade() 无关。
  static upgrade(hero: Hero): void {
    hero.sprite.start('up', 0.2, 3);
  }

  override desc(): string {
    return t('ScrollOfUpgrade.info');
  }
}
