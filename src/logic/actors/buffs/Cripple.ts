// 对应 [Cripple.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Cripple.java#Cripple,DURATION,icon,toString)。

import { t } from '@logic/actors/buffs/i18n';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { BuffIcon } from '@content/BuffIcon';

export class Cripple extends FlavourBuff {
  static readonly DURATION = 10;

  override icon(): number {
    return BuffIcon.CRIPPLE;
  }

  override toString(): string {
    return t('Cripple.name');
  }
}
