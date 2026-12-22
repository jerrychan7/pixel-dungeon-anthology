// 对应 [ScrollOfUpgrade.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfUpgrade.java#ScrollOfUpgrade,TXT_LOOKS_BETTER,onItemSelected,upgrade,desc)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { InventoryScroll } from '@logic/items/scrolls/InventoryScroll';
import { ScrollOfRemoveCurse } from '@logic/items/scrolls/ScrollOfRemoveCurse';

const TXT_LOOKS_BETTER = 'your %s certainly looks better now';

export class ScrollOfUpgrade extends InventoryScroll {
  constructor() {
    super();
    this.nameValue = 'Scroll of Upgrade';
    this.inventoryTitle = 'Select an item to upgrade';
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
    GLog.p(TXT_LOOKS_BETTER, item.name());

    Badges.validateItemLevelAquired(item);
  }

  // 只放粒子，和升级物品的实例方法 upgrade() 无关。
  static upgrade(hero: Hero): void {
    hero.sprite.start('up', 0.2, 3);
  }

  override desc(): string {
    return (
      'This scroll will upgrade a single item, improving its quality. A wand will ' +
      'increase in power and in number of charges; a weapon will inflict more damage ' +
      'or find its mark more frequently; a suit of armor will deflect additional blows; ' +
      'the effect of a ring on its wearer will intensify. Weapons and armor will also ' +
      'require less strength to use, and any curses on the item will be lifted.'
    );
  }
}
