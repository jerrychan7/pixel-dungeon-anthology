// 对应 [Viscosity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Viscosity.java#Viscosity,TXT_VISCOSITY,PURPLE,proc,name,glowing,DeferedDamage,damage,DAMAGE,storeInBundle,restoreFromBundle,attachTo,prolong,icon,toString,act)。

import { en } from '@content/i18n/en';
import type { Char } from '@logic/actors/Char';
import type { Bundle } from '@logic/Bundlable';
import type { Armor } from '@logic/items/armor/Armor';
import type { Glowing } from '@logic/items/Item';
import { BuffIcon } from '@content/BuffIcon';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Glyph } from '@logic/items/armor/Armor';
import { Random } from '@logic/outside';
import { Utils } from '@shared/Utils';
import { t } from '@logic/items/armor/glyphs/i18n';

const PURPLE: Glowing = { color: 0x8844cc, period: 1 };

export class Viscosity extends Glyph {
  override proc(armor: Armor, _attacker: Char, defender: Char, damage: number): number {
    if (damage === 0) {
      return 0;
    }

    const level = Math.max(0, armor.effectiveLevel());

    if (Random.Int(level + 7) >= 6) {
      let debuff = defender.buff(DeferedDamage);
      if (debuff === null) {
        debuff = new DeferedDamage();
        debuff.attachTo(defender);
      }
      debuff.prolong(damage);

      defender.sprite.showStatus('warning', t('Viscosity.status', { damage }));

      return 0;
    }
    return damage;
  }

  override name(weaponName: string): string {
    return t('Viscosity.name', { item: weaponName });
  }

  override glowing(): Glowing {
    return PURPLE;
  }
}

const DAMAGE = 'damage';

export class DeferedDamage extends Buff {
  protected damage = 0;

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(DAMAGE, this.damage);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.damage = bundle.getInt(DAMAGE);
  }

  override attachTo(target: Char): boolean {
    if (super.attachTo(target)) {
      this.postpone(Actor.TICK);
      return true;
    }
    return false;
  }

  prolong(damage: number): void {
    this.damage += damage;
  }

  override icon(): number {
    return BuffIcon.DEFERRED;
  }

  override toString(): string {
    return t('Viscosity.deferred', { damage: this.damage });
  }

  override act(): boolean {
    const target = this.target;
    if (target.isAlive()) {
      target.damage(1, this);
      if (target === Dungeon.hero && !target.isAlive()) {
        Dungeon.fail(
          Utils.format(ResultDescriptions.GLYPH, en.ResultDescriptions.viscosity, Dungeon.depth),
        );
        GLog.n(() => t('Viscosity.killed'));

        Badges.validateDeathFromGlyph();
      }
      this.spend(Actor.TICK);

      this.damage -= 1;
      if (this.damage <= 0) {
        this.detach();
      }
    } else {
      this.detach();
    }
    return true;
  }
}
