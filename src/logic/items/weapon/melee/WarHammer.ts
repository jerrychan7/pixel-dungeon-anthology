// 对应 [WarHammer.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/WarHammer.java#WarHammer,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';
import { t } from '@logic/items/weapon/melee/i18n';

const NAME = () => t('WarHammer.name');

export class WarHammer extends MeleeWeapon {
  constructor() {
    super(5, 1.2, 1);
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.WAR_HAMMER;
  }

  override desc(): string {
    return t('WarHammer.info');
  }
}
