// 对应 [Speed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Speed.java#Speed,DURATION)。

import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';

// 原版没有任何地方挂它，只有 Char.spend 会查。
export class Speed extends FlavourBuff {
  static readonly DURATION = 10;
}
