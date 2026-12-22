// 对应 [RingOfHerbalism.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHerbalism.java#RingOfHerbalism,buff,desc,Herbalism)。

import { Ring, RingBuff } from '@logic/items/rings/Ring';

export class RingOfHerbalism extends Ring {
  constructor() {
    super();
    this.nameValue = 'Ring of Herbalism';
  }

  protected override buff(): RingBuff {
    return new Herbalism(this);
  }

  override desc(): string {
    return this.isKnown()
      ? 'This ring increases your chance to gather dew and seeds from trampled grass.'
      : super.desc();
  }
}

export class Herbalism extends RingBuff {}
