// 对应 [RingOfHerbalism.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHerbalism.java#RingOfHerbalism,buff,desc,Herbalism)。

import { Ring, RingBuff } from '@logic/items/rings/Ring';
import { t } from '@logic/items/rings/i18n';

const NAME = () => t('RingOfHerbalism.name');

export class RingOfHerbalism extends Ring {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override buff(): RingBuff {
    return new Herbalism(this);
  }

  override desc(): string {
    return this.isKnown() ? t('RingOfHerbalism.info') : super.desc();
  }
}

export class Herbalism extends RingBuff {}
