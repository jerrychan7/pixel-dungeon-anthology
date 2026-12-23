// 对应 [Dart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Dart.java#Dart,min,max,desc,random,price)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MissileWeapon } from '@logic/items/weapon/missiles/MissileWeapon';
import { Random } from '@logic/outside';
import { t } from '@logic/items/weapon/missiles/i18n';

const NAME = () => t('Dart.name');

export class Dart extends MissileWeapon {
  constructor(number = 1) {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.DART;

    this.quantityValue = number;
  }

  override min(): number {
    return 1;
  }

  override max(): number {
    return 4;
  }

  override desc(): string {
    return t('Dart.info');
  }

  override random(): this {
    this.quantityValue = Random.Int(5, 15);
    return this;
  }

  override price(): number {
    return 2 * this.quantityValue;
  }
}
