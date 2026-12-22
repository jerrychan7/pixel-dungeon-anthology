// 对应 [Javelin.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Javelin.java#Javelin,min,max,proc,desc,random,price)。

import type { Char } from '@logic/actors/Char';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Buff } from '@logic/actors/buffs/Buff';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { MissileWeapon } from '@logic/items/weapon/missiles/MissileWeapon';
import { Random } from '@logic/outside';

export class Javelin extends MissileWeapon {
  constructor(number = 1) {
    super();
    this.nameValue = 'javelin';
    this.imageValue = ItemSpriteSheet.JAVELIN;

    this.STR = 15;

    this.quantityValue = number;
  }

  override min(): number {
    return 2;
  }

  override max(): number {
    return 15;
  }

  override proc(attacker: Char, defender: Char, damage: number): void {
    super.proc(attacker, defender, damage);
    Buff.prolong(defender, Cripple, Cripple.DURATION);
  }

  override desc(): string {
    return (
      'This length of metal is weighted to keep the spike at its tip foremost as it sails ' +
      'through the air.'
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
