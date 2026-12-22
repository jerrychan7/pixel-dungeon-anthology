// 对应 [Albino.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Albino.java#Albino,die,attackProc)。

import type { Char } from '@logic/actors/Char';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Buff } from '@logic/actors/buffs/Buff';
import { Rat } from '@logic/actors/mobs/Rat';
import { Badges } from '@logic/Badges';
import { Random } from '@logic/outside';

export class Albino extends Rat {
  constructor() {
    super();
    this.name = 'albino rat';
    this.spriteId = 'AlbinoSprite';

    this.HP = this.HT = 15;
  }

  override die(cause: object | null): void {
    super.die(cause);
    Badges.validateRare(this);
  }

  override attackProc(enemy: Char, damage: number): number {
    if (Random.Int(2) === 0) {
      Buff.affect(enemy, Bleeding).set(damage);
    }

    return damage;
  }
}
