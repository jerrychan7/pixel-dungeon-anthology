// 对应 [RingOfShadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfShadows.java#RingOfShadows,buff,desc,Shadows)。
// 效果的类原名 Shadows，和状态 actors.buffs.Shadows 重名，所以改叫 RingShadows。

import { Ring, RingBuff } from '@logic/items/rings/Ring';

export class RingOfShadows extends Ring {
  constructor() {
    super();
    this.nameValue = 'Ring of Shadows';
  }

  protected override buff(): RingBuff {
    return new RingShadows(this);
  }

  override desc(): string {
    return this.isKnown()
      ? 'Enemies will be less likely to notice you if you wear this ring. Degraded rings ' +
          'of shadows will alert enemies who might otherwise not have noticed your presence.'
      : super.desc();
  }
}

export class RingShadows extends RingBuff {}
