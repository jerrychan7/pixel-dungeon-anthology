// 对应 [Roots.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Roots.java#Roots,attachTo,detach,icon,toString)。

import { t } from '@logic/actors/buffs/i18n';
import type { Char } from '@logic/actors/Char';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { BuffIcon } from '@content/BuffIcon';

export class Roots extends FlavourBuff {
  override attachTo(target: Char): boolean {
    if (!target.flying && super.attachTo(target)) {
      target.rooted = true;
      return true;
    }
    return false;
  }

  override detach(): void {
    this.target.rooted = false;
    super.detach();
  }

  override icon(): number {
    return BuffIcon.ROOTS;
  }

  override toString(): string {
    return t('Roots.name');
  }
}
