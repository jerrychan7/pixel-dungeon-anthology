// 对应 [Knuckles.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Knuckles.java#Knuckles,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';
import { t } from '@logic/items/weapon/melee/i18n';

const NAME = () => t('Knuckles.name');

export class Knuckles extends MeleeWeapon {
  constructor() {
    super(1, 1, 0.5);
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.KNUCKLEDUSTER;
  }

  override desc(): string {
    return t('Knuckles.info');
  }
}
