// 对应 [RingOfMending.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfMending.java#RingOfMending,buff,desc,Rejuvenation)。

import { Ring, RingBuff } from '@logic/items/rings/Ring';
import { t } from '@logic/items/rings/i18n';

const NAME = () => t('RingOfMending.name');

export class RingOfMending extends Ring {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override buff(): RingBuff {
    return new Rejuvenation(this);
  }

  override desc(): string {
    return this.isKnown() ? t('RingOfMending.info') : super.desc();
  }
}

export class Rejuvenation extends RingBuff {}
