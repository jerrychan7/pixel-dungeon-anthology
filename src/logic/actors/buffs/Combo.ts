// 对应 [Combo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Combo.java#Combo,TXT_COMBO,count,icon,toString,hit,act)。

import { t } from '@logic/actors/buffs/i18n';
import type { Char } from '@logic/actors/Char';
import { Buff } from '@logic/actors/buffs/Buff';
import { Badges } from '@logic/Badges';
import { GLog } from '@logic/GLog';
import { BuffIcon } from '@content/BuffIcon';

export class Combo extends Buff {
  // 和原版一样不存，读档后从 0 重新数。
  count = 0;

  override icon(): number {
    return BuffIcon.COMBO;
  }

  override toString(): string {
    return t('Combo.name');
  }

  // 返回要加的伤害。
  hit(_enemy: Char, damage: number): number {
    this.count += 1;

    if (this.count >= 3) {
      Badges.validateMasteryCombo(this.count);

      GLog.p(() => t('Combo.hit', { count: this.count }));
      this.postpone(1.41 - this.count / 10);
      return Math.trunc((damage * (this.count - 2)) / 5);
    }

    this.postpone(1.1);
    return 0;
  }

  override act(): boolean {
    this.detach();
    return true;
  }
}
