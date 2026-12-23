// 对应 [RingOfSatiety.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfSatiety.java#RingOfSatiety,buff,desc,Satiety)。

import { Ring, RingBuff } from '@logic/items/rings/Ring';
import { t } from '@logic/items/rings/i18n';

const NAME = () => t('RingOfSatiety.name');

export class RingOfSatiety extends Ring {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override buff(): RingBuff {
    return new Satiety(this);
  }

  override desc(): string {
    return this.isKnown() ? t('RingOfSatiety.info') : super.desc();
  }
}

export class Satiety extends RingBuff {}
