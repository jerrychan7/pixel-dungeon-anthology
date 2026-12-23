// 对应 [Dagger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/Dagger.java#Dagger,desc)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';
import { t } from '@logic/items/weapon/melee/i18n';

const NAME = () => t('Dagger.name');

export class Dagger extends MeleeWeapon {
  constructor() {
    super(1, 1.2, 1);
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.DAGGER;
  }

  override desc(): string {
    return t('Dagger.info');
  }
}
