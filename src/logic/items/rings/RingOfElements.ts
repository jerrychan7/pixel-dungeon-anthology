// 对应 [RingOfElements.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfElements.java#RingOfElements,buff,desc,EMPTY,FULL,Resistance,resistances,durationFactor)。

import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Burning } from '@logic/actors/buffs/Burning';
import { Poison } from '@logic/actors/buffs/Poison';
import { Eye } from '@logic/actors/mobs/Eye';
import { Warlock } from '@logic/actors/mobs/Warlock';
import { BurningFist } from '@logic/actors/mobs/Yog';
import { classSet } from '@logic/classes';
import { Ring, RingBuff } from '@logic/items/rings/Ring';
import { Electricity } from '@logic/levels/traps/LightningTrap';
import { Random } from '@logic/outside';

const EMPTY: ReadonlySet<unknown> = new Set();
const FULL = classSet(() => [Burning, ToxicGas, Poison, Electricity, Warlock, Eye, BurningFist]);

export class RingOfElements extends Ring {
  constructor() {
    super();
    this.nameValue = 'Ring of Elements';
  }

  protected override buff(): RingBuff {
    return new Resistance(this);
  }

  override desc(): string {
    return this.isKnown()
      ? 'This ring provides resistance to different elements, such as fire, ' +
          'electricity, gases etc. Also it decreases duration of negative effects.'
      : super.desc();
  }
}

export class Resistance extends RingBuff {
  // 每次调用都重新取随机数，不能缓存结果，也不能多调用一次。
  resistances(): ReadonlySet<unknown> {
    return Random.Int(this.level + 3) >= 3 ? FULL() : EMPTY;
  }

  // 负面状态持续时间的倍率。
  durationFactor(): number {
    return this.level < 0 ? 1 : (2 + 0.5 * this.level) / (2 + this.level);
  }
}
