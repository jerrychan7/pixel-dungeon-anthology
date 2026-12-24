// 对应 [ScrollOfEnchantment.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfEnchantment.java#ScrollOfEnchantment,TXT_GLOWS,onItemSelected,desc)。

import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Armor } from '@logic/items/armor/Armor';
import { Item } from '@logic/items/Item';
import { InventoryScroll } from '@logic/items/scrolls/InventoryScroll';
import { ScrollOfRemoveCurse } from '@logic/items/scrolls/ScrollOfRemoveCurse';
import { Weapon } from '@logic/items/weapon/Weapon';
import { t } from '@logic/items/scrolls/i18n';

const NAME = () => t('ScrollOfEnchantment.name');
const TITLE = () => t('ScrollOfEnchantment.title');

export class ScrollOfEnchantment extends InventoryScroll {
  constructor() {
    super();
    this.nameText = NAME;
    this.inventoryTitle = TITLE;
    this.mode = 'enchantable';
  }

  protected override onItemSelected(item: Item): void {
    ScrollOfRemoveCurse.uncurse(Dungeon.hero, item);

    if (item instanceof Weapon) {
      item.enchant();
    } else if (item instanceof Armor) {
      item.inscribe();
    } else {
      throw new TypeError(`附魔卷轴：${item.name()} 不是武器，也不是护甲。`);
    }

    item.fix();

    const { sprite } = Item.curUser;
    sprite.start('light', 0.1, 5);
    sprite.enchanting(item.look());
    GLog.w(() => t('ScrollOfEnchantment.glows', { item: item.name() }));
  }

  override desc(): string {
    return t('ScrollOfEnchantment.info');
  }
}
