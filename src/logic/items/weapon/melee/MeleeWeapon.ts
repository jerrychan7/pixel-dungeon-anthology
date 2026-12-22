// 对应 [MeleeWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/melee/MeleeWeapon.java#MeleeWeapon,tier,min0,max0,min,max,upgrade,safeUpgrade,degrade,typicalSTR,info,price,random)。

import { Dungeon } from '@logic/Dungeon';
import { Weapon, WeaponImbue } from '@logic/items/weapon/Weapon';
import { Random } from '@logic/outside';
import { Utils } from '@shared/Utils';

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
  // [容易写错的地方](/docs/research/weapons-and-armor.md#容易写错的地方)。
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
      `This ${this.nameValue} is ${Utils.indefinite(this.quality())} tier-${this.tier} melee weapon. ` +
      this.damageInfo() +
      this.balanceInfo() +
      (this.enchantment === null ? '' : 'It is enchanted.') +
      this.strengthInfo() +
      this.equippedInfo()
    );
  }

  // 下面五个方法是原版 info() 拆出来的，次序和 info() 里相同。
  private quality(): string {
    const lvl = this.visiblyUpgraded();
    if (lvl === 0) {
      return '';
    }
    if (lvl < 0) {
      return 'degraded';
    }
    return this.isBroken() ? 'broken' : 'upgraded';
  }

  private damageInfo(): string {
    if (this.levelKnown) {
      const min = this.min();
      const max = this.max();
      return `Its average damage is ${min + Math.trunc((max - min) / 2)} points per hit. `;
    }
    const min = this.min0();
    const max = this.max0();
    return (
      `Its typical average damage is ${min + Math.trunc((max - min) / 2)} points per hit ` +
      `and usually it requires ${this.typicalSTR()} points of strength. ` +
      (this.typicalSTR() > Dungeon.hero.STR() ? 'Probably this weapon is too heavy for you. ' : '')
    );
  }

  private balanceInfo(): string {
    let info = '';
    const accuracy = this.ACU > 1 ? 'accurate' : 'inaccurate';
    if (this.DLY !== 1) {
      info += `This is a rather ${this.DLY < 1 ? 'fast' : 'slow'}`;
      if (this.ACU !== 1) {
        info += this.ACU > 1 === this.DLY < 1 ? ' and ' : ' but ';
        info += accuracy;
      }
      info += ' weapon. ';
    } else if (this.ACU !== 1) {
      info += `This is a rather ${accuracy} weapon. `;
    }
    switch (this.imbue) {
      case WeaponImbue.SPEED:
        info += 'It was balanced to make it faster. ';
        break;
      case WeaponImbue.ACCURACY:
        info += 'It was balanced to make it more accurate. ';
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
      return (
        `${P}Because of your inadequate strength the accuracy and speed ` +
        `of your attack with this ${this.nameValue} is decreased.`
      );
    }
    if (this.STR < Dungeon.hero.STR()) {
      return (
        `${P}Because of your excess strength the damage ` +
        `of your attack with this ${this.nameValue} is increased.`
      );
    }
    return '';
  }

  private equippedInfo(): string {
    if (this.isEquipped(Dungeon.hero)) {
      return (
        `${P}You hold the ${this.nameValue} at the ready` +
        (this.cursed ? ', and because it is cursed, you are powerless to let go.' : '.')
      );
    }
    if (this.cursedKnown && this.cursed) {
      return `${P}You can feel a malevolent magic lurking within ${this.nameValue}.`;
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
