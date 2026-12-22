// 对应 [FlavourBuff.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/FlavourBuff.java#FlavourBuff,act)。

import { Buff } from '@logic/actors/buffs/Buff';

// 到时间就消失的状态。
export class FlavourBuff extends Buff {
  override act(): boolean {
    this.detach();
    return true;
  }
}
