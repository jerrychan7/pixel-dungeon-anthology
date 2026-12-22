// 对应 [Tamahawk.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Tamahawk.java#Tamahawk,min,max,proc,desc,random,price)。

import type { Char } from '@logic/actors/Char';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Buff } from '@logic/actors/buffs/Buff';
import { MissileWeapon } from '@logic/items/weapon/missiles/MissileWeapon';
import { Random } from '@logic/outside';

export class Tamahawk extends MissileWeapon {
  constructor(number = 1) {
    super();
    this.nameValue = 'tomahawk';
    this.imageValue = ItemSpriteSheet.TOMAHAWK;

    this.STR = 17;

    this.quantityValue = number;
  }

  override min(): number {
    return 4;
  }

  override max(): number {
    return 20;
  }

  override proc(attacker: Char, defender: Char, damage: number): void {
    super.proc(attacker, defender, damage);
    Buff.affect(defender, Bleeding).set(damage);
  }

  override desc(): string {
    return (
      'This throwing axe is not that heavy, but it still requires significant strength to be ' +
      'used effectively.'
    );
  }

  override random(): this {
    this.quantityValue = Random.Int(5, 12);
    return this;
  }

  override price(): number {
    return 20 * this.quantityValue;
  }
}
