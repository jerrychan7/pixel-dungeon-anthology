// 对应 [RingOfPower.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfPower.java#RingOfPower,buff,desc,Power)。

import { Ring, RingBuff } from '@logic/items/rings/Ring';

export class RingOfPower extends Ring {
  constructor() {
    super();
    this.nameValue = 'Ring of Power';
  }

  protected override buff(): RingBuff {
    return new Power(this);
  }

  override desc(): string {
    return this.isKnown()
      ? 'Your wands will become more powerful in the energy field ' +
          'that radiates from this ring. Degraded rings of power will instead weaken your wands.'
      : super.desc();
  }
}

export class Power extends RingBuff {}
