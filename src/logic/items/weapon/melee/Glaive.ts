// 对应 [Glaive.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Glaive.java#Glaive,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';
import { t } from '@logic/items/weapon/melee/i18n';

const NAME = () => t('Glaive.name');

export class Glaive extends MeleeWeapon {
  constructor() {
    super(5, 1, 1);
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.GLAIVE;
  }

  override desc(): string {
    return t('Glaive.info');
  }
}
