// 对应 [RingOfPower.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfPower.java#RingOfPower,buff,desc,Power)。

import { Ring, RingBuff } from '@logic/items/rings/Ring';
import { t } from '@logic/items/rings/i18n';

const NAME = () => t('RingOfPower.name');

export class RingOfPower extends Ring {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override buff(): RingBuff {
    return new Power(this);
  }

  override desc(): string {
    return this.isKnown() ? t('RingOfPower.info') : super.desc();
  }
}

export class Power extends RingBuff {}
