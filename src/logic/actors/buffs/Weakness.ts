// 对应 [Weakness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Weakness.java#Weakness,DURATION,icon,toString,attachTo,detach,duration)。

import { t } from '@logic/actors/buffs/i18n';
import type { Char } from '@logic/actors/Char';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { Resistance } from '@logic/items/rings/RingOfElements';
import { BuffIcon } from '@content/BuffIcon';

const DURATION = 40;

export class Weakness extends FlavourBuff {
  override icon(): number {
    return BuffIcon.WEAKNESS;
  }

  override toString(): string {
    return t('Weakness.name');
  }

  override attachTo(target: Char): boolean {
    if (super.attachTo(target)) {
      if (!target.isHero()) {
        throw new TypeError('虚弱挂在了不是英雄的角色身上。');
      }
      target.weakened = true;
      target.belongings.discharge();

      return true;
    }
    return false;
  }

  override detach(): void {
    super.detach();
    const target = this.target;
    if (!target.isHero()) {
      throw new TypeError('虚弱挂在了不是英雄的角色身上。');
    }
    target.weakened = false;
  }

  static duration(ch: Char): number {
    const r = ch.buff(Resistance);
    return r !== null ? r.durationFactor() * DURATION : DURATION;
  }
}
