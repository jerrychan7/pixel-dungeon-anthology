// 对应 [RingOfEvasion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfEvasion.java#RingOfEvasion,buff,desc,Evasion)。

import { Ring, RingBuff } from '@logic/items/rings/Ring';
import { t } from '@logic/items/rings/i18n';

const NAME = () => t('RingOfEvasion.name');

export class RingOfEvasion extends Ring {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override buff(): RingBuff {
    return new Evasion(this);
  }

  override desc(): string {
    return this.isKnown() ? t('RingOfEvasion.info') : super.desc();
  }
}

export class Evasion extends RingBuff {}
