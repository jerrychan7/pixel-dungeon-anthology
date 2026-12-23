// 对应 [Levitation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Levitation.java#Levitation,DURATION,attachTo,detach,icon,toString)。

import { t } from '@logic/actors/buffs/i18n';
import type { Char } from '@logic/actors/Char';
import { Buff } from '@logic/actors/buffs/Buff';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { Roots } from '@logic/actors/buffs/Roots';
import { Dungeon } from '@logic/Dungeon';
import { BuffIcon } from '@content/BuffIcon';

export class Levitation extends FlavourBuff {
  static readonly DURATION = 20;

  override attachTo(target: Char): boolean {
    if (super.attachTo(target)) {
      target.flying = true;
      Buff.detach(target, Roots);
      return true;
    }
    return false;
  }

  override detach(): void {
    const target = this.target;
    // 先落地触发脚下的格子，再去掉自己。
    target.flying = false;
    Dungeon.level.press(target.pos, target);
    super.detach();
  }

  override icon(): number {
    return BuffIcon.LEVITATION;
  }

  override toString(): string {
    return t('Levitation.name');
  }
}
