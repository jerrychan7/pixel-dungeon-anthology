// 对应 [RingOfDetection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfDetection.java#RingOfDetection,doEquip,buff,desc,Detection)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Dungeon } from '@logic/Dungeon';
import { Ring, RingBuff } from '@logic/items/rings/Ring';
import { t } from '@logic/items/rings/i18n';

const NAME = () => t('RingOfDetection.name');

export class RingOfDetection extends Ring {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override buff(): RingBuff {
    return new Detection(this);
  }

  // 两格都满时先返回假；玩家选好摘哪个以后，父类再调用一次这个方法，那时才搜索。
  override doEquip(hero: Hero): boolean {
    if (super.doEquip(hero)) {
      Dungeon.hero.search(false);
      return true;
    }
    return false;
  }

  override desc(): string {
    return this.isKnown() ? t('RingOfDetection.info') : super.desc();
  }
}

export class Detection extends RingBuff {}
