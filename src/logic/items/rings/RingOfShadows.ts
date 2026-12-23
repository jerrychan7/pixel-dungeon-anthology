// 对应 [RingOfShadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfShadows.java#RingOfShadows,buff,desc,Shadows)。
// 效果的类原名 Shadows，和状态 actors.buffs.Shadows 重名，所以改叫 RingShadows。

import { Ring, RingBuff } from '@logic/items/rings/Ring';
import { t } from '@logic/items/rings/i18n';

const NAME = () => t('RingOfShadows.name');

export class RingOfShadows extends Ring {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override buff(): RingBuff {
    return new RingShadows(this);
  }

  override desc(): string {
    return this.isKnown() ? t('RingOfShadows.info') : super.desc();
  }
}

export class RingShadows extends RingBuff {}
