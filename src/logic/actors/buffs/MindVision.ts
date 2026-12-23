// 对应 [MindVision.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/MindVision.java#MindVision,DURATION,distance,detach,icon,toString)。

import { t } from '@logic/actors/buffs/i18n';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { Dungeon } from '@logic/Dungeon';
import { BuffIcon } from '@content/BuffIcon';

export class MindVision extends FlavourBuff {
  static readonly DURATION = 20;

  // 自己周围这么多格以内，隔着墙也看得见。
  distance = 2;

  override icon(): number {
    return BuffIcon.MIND_VISION;
  }

  override toString(): string {
    return t('MindVision.name');
  }

  override detach(): void {
    // 先去掉自己，更新视野时才查不到它。
    super.detach();
    Dungeon.observe();
  }
}
