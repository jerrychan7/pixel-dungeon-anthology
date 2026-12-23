// 对应 [Invisibility.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Invisibility.java#Invisibility,DURATION,attachTo,detach,icon,toString,dispel)。

import { t } from '@logic/actors/buffs/i18n';
import type { Char } from '@logic/actors/Char';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { Dungeon } from '@logic/Dungeon';
import { BuffIcon } from '@content/BuffIcon';

export class Invisibility extends FlavourBuff {
  static readonly DURATION = 15;

  override attachTo(target: Char): boolean {
    if (super.attachTo(target)) {
      target.invisible += 1;
      return true;
    }
    return false;
  }

  override detach(): void {
    // Char.remove 看减过以后的层数，决定要不要关掉隐身的效果，所以先减。
    this.target.invisible -= 1;
    super.detach();
  }

  override icon(): number {
    return BuffIcon.INVISIBLE;
  }

  override toString(): string {
    return t('Invisibility.name');
  }

  // 附近有敌人时去掉英雄的一个隐身。阴影是子类，也会被查到。
  static dispel(): void {
    const buff = Dungeon.hero.buff(Invisibility);
    if (buff !== null && Dungeon.hero.visibleEnemies() > 0) {
      buff.detach();
    }
  }
}
