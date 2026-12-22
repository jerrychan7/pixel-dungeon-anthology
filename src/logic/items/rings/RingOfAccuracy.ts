// 对应 [RingOfAccuracy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfAccuracy.java#RingOfAccuracy,buff,desc,Accuracy)。

import { Ring, RingBuff } from '@logic/items/rings/Ring';

export class RingOfAccuracy extends Ring {
  constructor() {
    super();
    this.nameValue = 'Ring of Accuracy';
  }

  protected override buff(): RingBuff {
    return new Accuracy(this);
  }

  override desc(): string {
    return this.isKnown() ? 'This ring increases your chance to hit the enemy.' : super.desc();
  }
}

export class Accuracy extends RingBuff {}
