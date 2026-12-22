// 对应 [Awareness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Awareness.java#Awareness,DURATION,detach)。

import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { Dungeon } from '@logic/Dungeon';

export class Awareness extends FlavourBuff {
  static readonly DURATION = 2;

  override detach(): void {
    // 先去掉自己，更新视野时才查不到它。
    super.detach();
    Dungeon.observe();
  }
}
