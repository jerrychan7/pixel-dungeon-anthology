// 对应 [Frost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Frost.java#Frost,DURATION,attachTo,detach,icon,toString,duration)。

import { t } from '@logic/actors/buffs/i18n';
import type { Char } from '@logic/actors/Char';
import { BuffIcon } from '@content/BuffIcon';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Dungeon } from '@logic/Dungeon';
import { FrozenCarpaccio } from '@logic/items/food/FrozenCarpaccio';
import { MysteryMeat } from '@logic/items/food/MysteryMeat';
import { Resistance } from '@logic/items/rings/RingOfElements';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';

const DURATION = 5;

export class Frost extends FlavourBuff {
  override attachTo(target: Char): boolean {
    if (!super.attachTo(target)) {
      return false;
    }

    // 目标的 add 可能什么也没做，和原版一样，照样设成不能行动。
    target.paralysed = true;
    Buff.detach(target, Burning);

    if (target.isHero()) {
      const backpack = target.belongings.backpack;
      const item = target.belongings.randomUnequipped();
      if (item instanceof MysteryMeat) {
        item.detach(backpack);
        const carpaccio = new FrozenCarpaccio();
        if (!carpaccio.collect(backpack)) {
          Dungeon.level.drop(carpaccio, target.pos).dropped();
        }
      }
    }

    return true;
  }

  override detach(): void {
    super.detach();
    Paralysis.unfreeze(this.target);
  }

  override icon(): number {
    return BuffIcon.FROST;
  }

  override toString(): string {
    return t('Frost.name');
  }

  static duration(ch: Char): number {
    const resistance = ch.buff(Resistance);
    return resistance !== null ? resistance.durationFactor() * DURATION : DURATION;
  }
}
