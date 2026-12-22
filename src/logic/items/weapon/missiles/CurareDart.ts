// 对应 [CurareDart.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/CurareDart.java#CurareDart,DURATION,min,max,proc,desc,random,price)。

import type { Char } from '@logic/actors/Char';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Buff } from '@logic/actors/buffs/Buff';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { MissileWeapon } from '@logic/items/weapon/missiles/MissileWeapon';
import { Random } from '@logic/outside';

export class CurareDart extends MissileWeapon {
  static readonly DURATION = 3;

  constructor(number = 1) {
    super();
    this.nameValue = 'curare dart';
    this.imageValue = ItemSpriteSheet.CURARE_DART;

    this.STR = 14;

    this.quantityValue = number;
  }

  override min(): number {
    return 1;
  }

  override max(): number {
    return 3;
  }

  override proc(attacker: Char, defender: Char, damage: number): void {
    Buff.prolong(defender, Paralysis, CurareDart.DURATION);
    super.proc(attacker, defender, damage);
  }

  override desc(): string {
    return (
      "These little evil darts don't do much damage but they can paralyze the target leaving " +
      'it helpless and motionless for some time.'
    );
  }

  override random(): this {
    this.quantityValue = Random.Int(2, 5);
    return this;
  }

  override price(): number {
    return 12 * this.quantityValue;
  }
}
