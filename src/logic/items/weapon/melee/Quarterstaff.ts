// 对应 [Quarterstaff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Quarterstaff.java#Quarterstaff,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';
import { t } from '@logic/items/weapon/melee/i18n';

const NAME = () => t('Quarterstaff.name');

export class Quarterstaff extends MeleeWeapon {
  constructor() {
    super(2, 1, 1);
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.QUARTERSTAFF;
  }

  override desc(): string {
    return t('Quarterstaff.info');
  }
}
