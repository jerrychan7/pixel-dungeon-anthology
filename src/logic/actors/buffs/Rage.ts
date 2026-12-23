// 对应 [Rage.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Rage.java#Rage,icon,toString)。

import { t } from '@logic/actors/buffs/i18n';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { BuffIcon } from '@content/BuffIcon';

export class Rage extends FlavourBuff {
  override icon(): number {
    return BuffIcon.RAGE;
  }

  override toString(): string {
    return t('Rage.name');
  }
}
