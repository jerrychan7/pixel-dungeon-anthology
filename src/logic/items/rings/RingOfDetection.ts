// 对应 [RingOfDetection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfDetection.java#RingOfDetection,doEquip,buff,desc,Detection)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Dungeon } from '@logic/Dungeon';
import { Ring, RingBuff } from '@logic/items/rings/Ring';

export class RingOfDetection extends Ring {
  constructor() {
    super();
    this.nameValue = 'Ring of Detection';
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
    return this.isKnown()
      ? 'Wearing this ring will allow the wearer to notice hidden secrets - ' +
          'traps and secret doors - without taking time to search. Degraded rings of detection ' +
          'will dull your senses, making it harder to notice secrets even when actively searching for them.'
      : super.desc();
  }
}

export class Detection extends RingBuff {}
