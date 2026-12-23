// 对应 [RingOfHaste.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHaste.java#RingOfHaste,buff,desc,Haste)。

import { Ring, RingBuff } from '@logic/items/rings/Ring';
import { t } from '@logic/items/rings/i18n';

const NAME = () => t('RingOfHaste.name');

export class RingOfHaste extends Ring {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override buff(): RingBuff {
    return new Haste(this);
  }

  override desc(): string {
    return this.isKnown() ? t('RingOfHaste.info') : super.desc();
  }
}

export class Haste extends RingBuff {}
