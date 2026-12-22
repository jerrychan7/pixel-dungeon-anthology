// 对应 [RingOfSatiety.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfSatiety.java#RingOfSatiety,buff,desc,Satiety)。

import { Ring, RingBuff } from '@logic/items/rings/Ring';

export class RingOfSatiety extends Ring {
  constructor() {
    super();
    this.nameValue = 'Ring of Satiety';
  }

  protected override buff(): RingBuff {
    return new Satiety(this);
  }

  override desc(): string {
    return this.isKnown()
      ? 'Wearing this ring you can go without food longer. Degraded rings of satiety will cause the opposite effect.'
      : super.desc();
  }
}

export class Satiety extends RingBuff {}
