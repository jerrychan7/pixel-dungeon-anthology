// 对应 [RingOfThorns.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfThorns.java#RingOfThorns,random,doPickUp,isUpgradable,use,buff,desc,Thorns)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Badges } from '@logic/Badges';
import { Ring, RingBuff } from '@logic/items/rings/Ring';

export class RingOfThorns extends Ring {
  constructor() {
    super();
    this.nameValue = 'Ring of Thorns';
  }

  protected override buff(): RingBuff {
    return new Thorns(this);
  }

  override random(): this {
    this.setLevel(+1);
    return this;
  }

  // 背包放不下时，也已经鉴定、检查过徽章。
  override doPickUp(hero: Hero): boolean {
    this.identify();
    Badges.validateRingOfThorns();
    Badges.validateItemLevelAquired(this);
    return super.doPickUp(hero);
  }

  override isUpgradable(): boolean {
    return false;
  }

  override use(): void {
    // 不会损坏，什么也不做。
  }

  override desc(): string {
    return this.isKnown()
      ? "Though this ring doesn't provide real thorns, an enemy that attacks you " +
          'will itself be wounded by a fraction of the damage that it inflicts. ' +
          "Upgrading this ring won't give any additional bonuses."
      : super.desc();
  }
}

export class Thorns extends RingBuff {}
