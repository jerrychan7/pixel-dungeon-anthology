// 对应 [RingOfHaggler.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/RingOfHaggler.java#RingOfHaggler,random,doPickUp,isUpgradable,use,buff,desc,Haggling)。

import type { Hero } from '@logic/actors/hero/Hero';
import { Badges } from '@logic/Badges';
import { Ring, RingBuff } from '@logic/items/rings/Ring';
import { t } from '@logic/items/rings/i18n';

const NAME = () => t('RingOfHaggler.name');

export class RingOfHaggler extends Ring {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override buff(): RingBuff {
    return new Haggling(this);
  }

  override random(): this {
    this.setLevel(+1);
    return this;
  }

  // 背包放不下时，也已经鉴定、检查过徽章。
  override doPickUp(hero: Hero): boolean {
    this.identify();
    Badges.validateRingOfHaggler();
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
    return this.isKnown() ? t('RingOfHaggler.info') : super.desc();
  }
}

export class Haggling extends RingBuff {}
