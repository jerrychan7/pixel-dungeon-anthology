// 对应 [RingOfMending.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfMending.java#RingOfMending,buff,desc,Rejuvenation)。

import { Ring, RingBuff } from '@logic/items/rings/Ring';

export class RingOfMending extends Ring {
  constructor() {
    super();
    this.nameValue = 'Ring of Mending';
  }

  protected override buff(): RingBuff {
    return new Rejuvenation(this);
  }

  override desc(): string {
    return this.isKnown()
      ? "This ring increases the body's regenerative properties, allowing " +
          'one to recover lost health at an accelerated rate. Degraded rings will ' +
          "decrease or even halt one's natural regeneration."
      : super.desc();
  }
}

export class Rejuvenation extends RingBuff {}
