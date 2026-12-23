// 对应 [Mace.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Mace.java#Mace,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';
import { t } from '@logic/items/weapon/melee/i18n';

const NAME = () => t('Mace.name');

export class Mace extends MeleeWeapon {
  constructor() {
    super(3, 1, 0.8);
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.MACE;
  }

  override desc(): string {
    return t('Mace.info');
  }
}
