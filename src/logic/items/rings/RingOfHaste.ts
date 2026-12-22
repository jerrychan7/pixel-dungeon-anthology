// 对应 [RingOfHaste.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHaste.java#RingOfHaste,buff,desc,Haste)。

import { Ring, RingBuff } from '@logic/items/rings/Ring';

export class RingOfHaste extends Ring {
  constructor() {
    super();
    this.nameValue = 'Ring of Haste';
  }

  protected override buff(): RingBuff {
    return new Haste(this);
  }

  override desc(): string {
    return this.isKnown()
      ? "This ring accelerates the wearer's flow of time, allowing one to perform all actions a little faster."
      : super.desc();
  }
}

export class Haste extends RingBuff {}
