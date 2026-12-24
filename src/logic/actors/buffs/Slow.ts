// 对应 [Slow.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Slow.java#Slow,DURATION,icon,toString,duration)。
// 1.9.2a 的改动见 [Slow.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/actors/buffs/Slow.java#timeScale,duration)。

import { t } from '@logic/actors/buffs/i18n';
import type { Char } from '@logic/actors/Char';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { BuffIcon } from '@content/BuffIcon';

const DURATION = 10;

export class Slow extends FlavourBuff {
  override icon(): number {
    return BuffIcon.SLOW;
  }

  override toString(): string {
    return t('Slow.name');
  }

  // 花的时间要除以它：剩得越多越慢，快结束时接近正常。
  timeScale(): number {
    return 1 / (1 + this.cooldown() / 5);
  }

  static duration(ch: Char): number {
    return FlavourBuff.durationFactor(ch) * DURATION;
  }
}
