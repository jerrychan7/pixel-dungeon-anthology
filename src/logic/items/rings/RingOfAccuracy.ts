// 对应 [RingOfAccuracy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfAccuracy.java#RingOfAccuracy,buff,desc,Accuracy)。

import { Ring, RingBuff } from '@logic/items/rings/Ring';
import { t } from '@logic/items/rings/i18n';

const NAME = () => t('RingOfAccuracy.name');

export class RingOfAccuracy extends Ring {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override buff(): RingBuff {
    return new Accuracy(this);
  }

  override desc(): string {
    return this.isKnown() ? t('RingOfAccuracy.info') : super.desc();
  }
}

export class Accuracy extends RingBuff {}
