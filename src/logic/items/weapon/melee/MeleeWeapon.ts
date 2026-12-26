// 对应 [MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#MeleeWeapon,tier,min0,max0,min,max,upgrade,safeUpgrade,degrade,typicalSTR,info,price,random)。

import { Dungeon } from '@logic/Dungeon';
import { Weapon, WeaponImbue } from '@logic/items/weapon/Weapon';
import { Random } from '@logic/outside';
import { t } from '@logic/items/weapon/melee/i18n';

const P = '\n\n';

export abstract class MeleeWeapon extends Weapon {
  private readonly tier: number;

  constructor(tier: number, acu: number, dly: number) {
    super();

    this.tier = tier;

    this.ACU = acu;
    this.DLY = dly;

    this.STR = this.typicalSTR();
  }

  protected min0(): number {
    return this.tier;
  }

  // 照原版用单精度算。双精度下战锤会从 24 变成 25，见
  // [容易写错的地方](/docs/research/original/weapons-and-armor.md#容易写错的地方)。
  protected max0(): number {
    const base = this.tier * this.tier - this.tier + 10;
    return Math.trunc(
      Math.fround(Math.fround(base / Math.fround(this.ACU)) * Math.fround(this.DLY)),
    );
  }

  override min(): number {
    return this.isBroken() ? this.min0() : this.min0() + this.level();
  }

  override max(): number {
    return this.isBroken() ? this.max0() : this.max0() + this.level() * this.tier;
  }

  // 原版标成 final，子类不能覆盖。
  override upgrade(): this {
    return this.upgradeWithEnchantment(false);
  }

  override upgradeWithEnchantment(enchant: boolean): this {
    this.STR -= 1;
    return super.upgradeWithEnchantment(enchant);
  }

  // 保留附魔的升级。
  safeUpgrade(): this {
    return this.upgradeWithEnchantment(this.enchantment !== null);
  }

  override degrade(): this {
    this.STR += 1;
    return super.degrade();
  }

  typicalSTR(): number {
    return 8 + this.tier * 2;
  }

  override info(): string {
    return (
      this.desc() +
      P +
      this.qualityInfo() +
      this.damageInfo() +
      this.balanceInfo() +
      (this.enchantment === null ? '' : t('MeleeWeapon.enchanted')) +
      this.strengthInfo() +
      this.equippedInfo()
    );
  }

  // 下面五个方法是原版 info() 拆出来的，次序和 info() 里相同。
  private qualityInfo(): string {
    const words = { name: this.nameValue, tier: this.tier };
    const lvl = this.visiblyUpgraded();
    if (lvl === 0) {
      return t('MeleeWeapon.intro.plain', words);
    }
    if (lvl < 0) {
      return t('MeleeWeapon.intro.degraded', words);
    }
    return this.isBroken()
      ? t('MeleeWeapon.intro.broken', words)
      : t('MeleeWeapon.intro.upgraded', words);
  }

  private damageInfo(): string {
    if (this.levelKnown) {
      const min = this.min();
      const max = this.max();
      return t('MeleeWeapon.damage', { damage: min + Math.trunc((max - min) / 2) });
    }
    const min = this.min0();
    const max = this.max0();
    const info = t('MeleeWeapon.typicalDamage', {
      damage: min + Math.trunc((max - min) / 2),
      str: this.typicalSTR(),
    });
    return info + (this.typicalSTR() > Dungeon.hero.STR() ? t('MeleeWeapon.tooHeavy') : '');
  }

  private balanceInfo(): string {
    let info = '';
    const accurate = this.ACU > 1;
    if (this.DLY !== 1) {
      const fast = this.DLY < 1;
      if (this.ACU === 1) {
        info += fast ? t('MeleeWeapon.balance.fast') : t('MeleeWeapon.balance.slow');
      } else if (fast) {
        info += accurate
          ? t('MeleeWeapon.balance.fastAccurate')
          : t('MeleeWeapon.balance.fastInaccurate');
      } else {
        info += accurate
          ? t('MeleeWeapon.balance.slowAccurate')
          : t('MeleeWeapon.balance.slowInaccurate');
      }
    } else if (this.ACU !== 1) {
      info += accurate ? t('MeleeWeapon.balance.accurate') : t('MeleeWeapon.balance.inaccurate');
    }
    switch (this.imbue) {
      case WeaponImbue.SPEED:
        info += t('MeleeWeapon.balancedSpeed');
        break;
      case WeaponImbue.ACCURACY:
        info += t('MeleeWeapon.balancedAccuracy');
        break;
      case WeaponImbue.NONE:
    }
    return info;
  }

  private strengthInfo(): string {
    if (!this.levelKnown || !Dungeon.hero.belongings.backpack.items.includes(this)) {
      return '';
    }
    if (this.STR > Dungeon.hero.STR()) {
      return t('MeleeWeapon.encumbered', { name: this.nameValue });
    }
    if (this.STR < Dungeon.hero.STR()) {
      return t('MeleeWeapon.strong', { name: this.nameValue });
    }
    return '';
  }

  private equippedInfo(): string {
    if (this.isEquipped(Dungeon.hero)) {
      const words = { name: this.nameValue };
      return this.cursed ? t('MeleeWeapon.heldCursed', words) : t('MeleeWeapon.held', words);
    }
    if (this.cursedKnown && this.cursed) {
      return t('MeleeWeapon.lurking', { name: this.nameValue });
    }
    return '';
  }

  override price(): number {
    let price = 20 * (1 << (this.tier - 1));
    if (this.enchantment !== null) {
      price = Math.trunc(price * 1.5);
    }
    return this.considerState(price);
  }

  override random(): this {
    super.random();

    if (Random.Int(10 + this.level()) === 0) {
      this.enchant();
    }

    return this;
  }
}
