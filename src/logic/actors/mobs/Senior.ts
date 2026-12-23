// 对应 [Senior.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Senior.java#Senior,damageRoll,attackProc,die)。

import { t } from '@logic/actors/mobs/i18n';
import type { Char } from '@logic/actors/Char';
import { Buff } from '@logic/actors/buffs/Buff';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Monk } from '@logic/actors/mobs/Monk';
import { Badges } from '@logic/Badges';
import { Random } from '@logic/outside';

const NAME = () => t('Senior.name');

export class Senior extends Monk {
  constructor() {
    super();
    this.nameText = NAME;
    this.spriteId = 'SeniorSprite';
  }

  override damageRoll(): number {
    return Random.NormalIntRange(12, 20);
  }

  override attackProc(enemy: Char, damage: number): number {
    if (Random.Int(10) === 0) {
      Buff.prolong(enemy, Paralysis, 1.1);
    }
    return super.attackProc(enemy, damage);
  }

  override die(cause: object | null): void {
    super.die(cause);
    Badges.validateRare(this);
  }
}
