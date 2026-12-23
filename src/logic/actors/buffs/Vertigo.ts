// 对应 [Vertigo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Vertigo.java#Vertigo,DURATION,icon,toString,duration)。

import { t } from '@logic/actors/buffs/i18n';
import type { Char } from '@logic/actors/Char';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { Resistance } from '@logic/items/rings/RingOfElements';
import { BuffIcon } from '@content/BuffIcon';

export class Vertigo extends FlavourBuff {
  static readonly DURATION = 10;

  override icon(): number {
    return BuffIcon.VERTIGO;
  }

  override toString(): string {
    return t('Vertigo.name');
  }

  static duration(ch: Char): number {
    const r = ch.buff(Resistance);
    return r !== null ? r.durationFactor() * Vertigo.DURATION : Vertigo.DURATION;
  }
}
