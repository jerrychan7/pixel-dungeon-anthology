// 对应 [Shuriken.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Shuriken.java#Shuriken,min,max,desc,random,price)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { MissileWeapon } from '@logic/items/weapon/missiles/MissileWeapon';
import { Random } from '@logic/outside';

export class Shuriken extends MissileWeapon {
  constructor(number = 1) {
    super();
    this.nameValue = 'shuriken';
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
    return (
      'Star-shaped pieces of metal with razor-sharp blades do significant damage when they hit ' +
      'a target. They can be thrown at very high rate.'
    );
  }

  override random(): this {
    this.quantityValue = Random.Int(5, 15);
    return this;
  }

  override price(): number {
    return 15 * this.quantityValue;
  }
}
