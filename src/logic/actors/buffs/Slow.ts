// 对应 [Slow.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Slow.java#Slow,DURATION,icon,toString,duration)。

import { t } from '@logic/actors/buffs/i18n';
import type { Char } from '@logic/actors/Char';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { Resistance } from '@logic/items/rings/RingOfElements';
import { BuffIcon } from '@content/BuffIcon';

const DURATION = 10;

export class Slow extends FlavourBuff {
  override icon(): number {
    return BuffIcon.SLOW;
  }

  override toString(): string {
    return t('Slow.name');
  }

  static duration(ch: Char): number {
    const r = ch.buff(Resistance);
    return r !== null ? r.durationFactor() * DURATION : DURATION;
  }
}
