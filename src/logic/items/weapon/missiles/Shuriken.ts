// 对应 [Shuriken.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Shuriken.java#Shuriken,min,max,desc,random,price)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MissileWeapon } from '@logic/items/weapon/missiles/MissileWeapon';
import { Random } from '@logic/outside';
import { t } from '@logic/items/weapon/missiles/i18n';

const NAME = () => t('Shuriken.name');

export class Shuriken extends MissileWeapon {
  constructor(number = 1) {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.SHURIKEN;

    this.STR = 13;

    this.DLY = 0.5;

    this.quantityValue = number;
  }

  override min(): number {
    return 2;
  }

  override max(): number {
    return 6;
  }

  override desc(): string {
    return t('Shuriken.info');
  }

  override random(): this {
    this.quantityValue = Random.Int(5, 15);
    return this;
  }

  override price(): number {
    return 15 * this.quantityValue;
  }
}
