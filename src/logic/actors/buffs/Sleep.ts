// 对应 [Sleep.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Sleep.java#Sleep,SWS)。

import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';

// 挂上时不给时长，所以同一时刻就到期。让怪物睡着的是 Mob.add，去掉时不叫醒。
export class Sleep extends FlavourBuff {
  // 怪物睡着后，下一次行动至少推迟这么久。
  static readonly SWS = 1.5;
}
