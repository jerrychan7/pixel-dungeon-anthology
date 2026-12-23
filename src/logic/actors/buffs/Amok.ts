// 对应 [Amok.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Amok.java#Amok,icon,toString)。

import { t } from '@logic/actors/buffs/i18n';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { BuffIcon } from '@content/BuffIcon';

export class Amok extends FlavourBuff {
  override icon(): number {
    return BuffIcon.AMOK;
  }

  override toString(): string {
    return t('Amok.name');
  }
}
