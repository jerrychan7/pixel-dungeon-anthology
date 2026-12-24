// 对应 [Hunger.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Hunger.java#Hunger,STEP,HUNGRY,STARVING,TXT_HUNGRY,TXT_STARVING,TXT_DEATH,level,LEVEL,storeInBundle,restoreFromBundle,act,satisfy,isStarving,icon,toString,onDeath)。

import { t } from '@logic/actors/buffs/i18n';
import type { Doom } from '@logic/actors/hero/HeroDeath';
import type { Bundle } from '@logic/Bundlable';
import { Buff } from '@logic/actors/buffs/Buff';
import { Shadows } from '@logic/actors/buffs/Shadows';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Satiety } from '@logic/items/rings/RingOfSatiety';
import { notify, Random } from '@logic/outside';
import { BuffIcon } from '@content/BuffIcon';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { Utils } from '@shared/Utils';

const STEP = 10;

const LEVEL = 'level';

export class Hunger extends Buff implements Doom {
  static readonly HUNGRY = 260;
  static readonly STARVING = 360;

  // 越大越饿。戒指能让它在 act 里减到负数。
  private level = 0;

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(LEVEL, this.level);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.level = bundle.getFloat(LEVEL);
  }

  override act(): boolean {
    const hero = this.target;
    if (hero.isAlive()) {
      if (!hero.isHero()) {
        throw new TypeError('饥饿挂在了不是英雄的角色身上。');
      }

      if (this.isStarving()) {
        if (Random.Float() < 0.3 && (hero.HP > 1 || !hero.paralysed)) {
          GLog.n(() => t('Hunger.starving'));
          hero.damage(1, this);

          hero.interrupt();
        }
      } else {
        let bonus = 0;
        for (const buff of hero.buffsOf(Satiety)) {
          bonus += buff.level;
        }

        const newLevel = this.level + STEP - bonus;
        let statusUpdated = false;
        if (newLevel >= Hunger.STARVING) {
          GLog.n(() => t('Hunger.starving'));
          statusUpdated = true;

          hero.interrupt();
        } else if (newLevel >= Hunger.HUNGRY && this.level < Hunger.HUNGRY) {
          GLog.w(() => t('Hunger.hungry'));
          statusUpdated = true;
        }
        this.level = newLevel;

        if (statusUpdated) {
          notify({ kind: 'heroBuffsChanged' });
        }
      }

      const step = hero.heroClass === HeroClass.ROGUE ? STEP * 1.2 : STEP;
      this.spend(hero.buff(Shadows) === null ? step : step * 1.5);
    } else {
      this.diactivate();
    }

    return true;
  }

  // energy 可以是负数，表示变饿。
  satisfy(energy: number): void {
    this.level -= energy;
    if (this.level < 0) {
      this.level = 0;
    } else if (this.level > Hunger.STARVING) {
      this.level = Hunger.STARVING;
    }

    notify({ kind: 'heroBuffsChanged' });
  }

  isStarving(): boolean {
    return this.level >= Hunger.STARVING;
  }

  override icon(): number {
    if (this.level < Hunger.HUNGRY) {
      return BuffIcon.NONE;
    }
    if (this.level < Hunger.STARVING) {
      return BuffIcon.HUNGER;
    }
    return BuffIcon.STARVATION;
  }

  override toString(): string {
    return this.level < Hunger.STARVING ? t('Hunger.hungryName') : t('Hunger.starvingName');
  }

  onDeath(): void {
    Badges.validateDeathFromHunger();

    Dungeon.fail(Utils.format(ResultDescriptions.HUNGER, Dungeon.depth));
    GLog.n(() => t('Hunger.death'));
  }
}
