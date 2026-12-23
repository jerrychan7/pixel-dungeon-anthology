// 对应 [Paralysis.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Paralysis.java#Paralysis,DURATION,attachTo,detach,icon,toString,duration,unfreeze)。

import { t } from '@logic/actors/buffs/i18n';
import type { Char } from '@logic/actors/Char';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { Frost } from '@logic/actors/buffs/Frost';
import { Resistance } from '@logic/items/rings/RingOfElements';
import { BuffIcon } from '@content/BuffIcon';

const DURATION = 10;

export class Paralysis extends FlavourBuff {
  override attachTo(target: Char): boolean {
    if (super.attachTo(target)) {
      target.paralysed = true;
      return true;
    }
    return false;
  }

  override detach(): void {
    // 先去掉自己，否则 unfreeze 会查到它。
    super.detach();
    Paralysis.unfreeze(this.target);
  }

  override icon(): number {
    return BuffIcon.PARALYSIS;
  }

  override toString(): string {
    return t('Paralysis.name');
  }

  static duration(ch: Char): number {
    const r = ch.buff(Resistance);
    return r !== null ? r.durationFactor() * DURATION : DURATION;
  }

  // 麻痹和冰冻都没有了，才恢复行动。
  static unfreeze(ch: Char): void {
    if (ch.buff(Paralysis) === null && ch.buff(Frost) === null) {
      ch.paralysed = false;
    }
  }
}
