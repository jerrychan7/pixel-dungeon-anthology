// 对应 [Blindness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Blindness.java#Blindness,detach,icon,toString)。

import { t } from '@logic/actors/buffs/i18n';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { Dungeon } from '@logic/Dungeon';
import { BuffIcon } from '@content/BuffIcon';

export class Blindness extends FlavourBuff {
  override detach(): void {
    // 先去掉自己，更新视野时才查不到它。
    super.detach();
    Dungeon.observe();
  }

  override icon(): number {
    return BuffIcon.BLINDNESS;
  }

  override toString(): string {
    return t('Blindness.name');
  }
}
