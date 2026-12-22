// 对应 [RingOfEvasion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfEvasion.java#RingOfEvasion,buff,desc,Evasion)。

import { Ring, RingBuff } from '@logic/items/rings/Ring';

export class RingOfEvasion extends Ring {
  constructor() {
    super();
    this.nameValue = 'Ring of Evasion';
  }

  protected override buff(): RingBuff {
    return new Evasion(this);
  }

  override desc(): string {
    return this.isKnown() ? 'This ring increases your chance to dodge enemy attack.' : super.desc();
  }
}

export class Evasion extends RingBuff {}
