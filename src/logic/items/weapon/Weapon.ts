// 对应 [Weapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/Weapon.java#Weapon,HITS_TO_KNOW,TXT_IDENTIFY,TXT_INCOMPATIBLE,TXT_TO_STRING,TXT_BROKEN,STR,ACU,DLY,Imbue,NONE,SPEED,ACCURACY,imbue,hitsToKnow,enchantment,proc,UNFAMILIRIARITY,ENCHANTMENT,IMBUE,storeInBundle,restoreFromBundle,acuracyFactor,speedFactor,damageRoll,upgrade,maxDurability,toString,name,random,enchant,isEnchanted,glowing,Enchantment)。
// 原版的 enchants、chances 两张表在 src/content/enchantments.ts。

import type { EnchantmentId } from '@content/enchantments';
import type { Char } from '@logic/actors/Char';
import type { Hero } from '@logic/actors/hero/Hero';
import type { Bundlable, Bundle } from '@logic/Bundlable';
import type { DegradationKind, Glowing } from '@logic/items/Item';
import { enchantmentChances } from '@content/enchantments';
import { ItemCategory } from '@content/ItemCategory';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Badges } from '@logic/Badges';
import { GLog } from '@logic/GLog';
import { KindOfWeapon } from '@logic/items/KindOfWeapon';
import { Random } from '@logic/outside';
import { onReset } from '@logic/reset';
import { at } from '@shared/at';
import { NotRegisteredError } from '@shared/NotRegisteredError';
import { Utils } from '@shared/Utils';

// 按原版的声明次序排列。
const weaponImbueNames = {
  NONE: 'NONE',
  SPEED: 'SPEED',
  ACCURACY: 'ACCURACY',
} as const;

export type WeaponImbue = keyof typeof weaponImbueNames;

const weaponImbueValues: readonly WeaponImbue[] = Object.values(weaponImbueNames);

export const WeaponImbue = { ...weaponImbueNames, values: weaponImbueValues };

const HITS_TO_KNOW = 20;

const TXT_IDENTIFY = 'You are now familiar enough with your %s to identify it. It is %s.';
const TXT_INCOMPATIBLE =
  'Interaction of different types of magic has negated the enchantment on this weapon!';

const TXT_TO_STRING = '%s :%d';
const TXT_BROKEN = 'broken %s :%d';

const UNFAMILIRIARITY = 'unfamiliarity';
const ENCHANTMENT = 'enchantment';
const IMBUE = 'imbue';

const WHITE: Glowing = { color: 0xffffff, period: 0.6 };

type EnchantmentClasses = Readonly<Record<EnchantmentId, new () => Enchantment>>;

let enchantments: EnchantmentClasses | null = null;

onReset(() => {
  enchantments = null;
});

export abstract class Enchantment implements Bundlable {
  // 启动时登记一次。
  static register(classes: EnchantmentClasses): void {
    enchantments = classes;
  }

  // 返回有没有触发，原版没有用这个返回值。
  abstract proc(weapon: Weapon, attacker: Char, defender: Char, damage: number): boolean;

  name(weaponName: string): string {
    return weaponName;
  }

  restoreFromBundle(_bundle: Bundle): void {
    // 默认没有要读的。
  }

  storeInBundle(_bundle: Bundle): void {
    // 默认没有要存的。
  }

  glowing(): Glowing {
    return WHITE;
  }

  static random(): Enchantment {
    if (enchantments === null) {
      throw new NotRegisteredError('Enchantment.random：还没有登记附魔。');
    }
    const index = Random.chances(enchantmentChances.map(({ chance }) => chance));
    return new enchantments[at(enchantmentChances, index).id]();
  }
}

export abstract class Weapon extends KindOfWeapon {
  STR = 10;
  ACU = 1;
  DLY = 1;

  imbue: WeaponImbue = WeaponImbue.NONE;

  private hitsToKnow = HITS_TO_KNOW;

  protected enchantment: Enchantment | null = null;

  // 代替原版的 instanceof MissileWeapon，由 MissileWeapon 覆盖。
  isMissile(): boolean {
    return false;
  }

  override category(): ItemCategory {
    return ItemCategory.WEAPON;
  }

  protected override degradationKind(): DegradationKind {
    return 'weapon';
  }

  override proc(attacker: Char, defender: Char, damage: number): void {
    if (this.enchantment !== null) {
      this.enchantment.proc(this, attacker, defender, damage);
    }

    if (!this.levelKnown) {
      this.hitsToKnow -= 1;
      if (this.hitsToKnow <= 0) {
        this.levelKnown = true;
        GLog.i(TXT_IDENTIFY, this.name(), this.toString());
        Badges.validateItemLevelAquired(this);
      }
    }

    this.use();
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(UNFAMILIRIARITY, this.hitsToKnow);
    bundle.put(ENCHANTMENT, this.enchantment);
    bundle.putEnum(IMBUE, this.imbue);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.hitsToKnow = bundle.getInt(UNFAMILIRIARITY);
    if (this.hitsToKnow === 0) {
      this.hitsToKnow = HITS_TO_KNOW;
    }
    const enchantment = bundle.get(ENCHANTMENT);
    if (enchantment !== null && !(enchantment instanceof Enchantment)) {
      throw new TypeError('存档里武器的 enchantment 不是附魔。');
    }
    this.enchantment = enchantment;
    this.imbue = bundle.getEnum(IMBUE, WeaponImbue.values);
  }

  override acuracyFactor(hero: Hero): number {
    let encumbrance = this.STR - hero.STR();

    if (this.isMissile()) {
      if (hero.heroClass === HeroClass.WARRIOR) {
        encumbrance += 3;
      } else if (hero.heroClass === HeroClass.HUNTRESS) {
        encumbrance -= 2;
      }
    }

    return (
      (encumbrance > 0 ? this.ACU / 1.5 ** encumbrance : this.ACU) *
      (this.imbue === WeaponImbue.ACCURACY ? 1.5 : 1)
    );
  }

  // 返回攻击要花的时间，越大越慢。
  override speedFactor(hero: Hero): number {
    let encumbrance = this.STR - hero.STR();
    if (this.isMissile() && hero.heroClass === HeroClass.HUNTRESS) {
      encumbrance -= 2;
    }

    return (
      (encumbrance > 0 ? this.DLY * 1.2 ** encumbrance : this.DLY) *
      (this.imbue === WeaponImbue.SPEED ? 0.6 : 1)
    );
  }

  override damageRoll(hero: Hero): number {
    let damage = super.damageRoll(hero);

    // 女猎手只有投掷时加，其他职业只有近战时加。
    if ((hero.rangedWeapon !== null) === (hero.heroClass === HeroClass.HUNTRESS)) {
      const exStr = hero.STR() - this.STR;
      if (exStr > 0) {
        damage += Random.IntRange(0, exStr);
      }
    }

    return damage;
  }

  // 原版的 upgrade( boolean enchant )。
  upgradeWithEnchantment(enchant: boolean): this {
    if (this.enchantment !== null) {
      if (!enchant && Random.Int(this.level()) > 0) {
        GLog.w(TXT_INCOMPATIBLE);
        this.enchantWith(null);
      }
    } else if (enchant) {
      this.enchant();
    }

    // 要用 Item 的升级。写成 this.upgrade() 会绕回子类，无限递归。
    return super.upgrade();
  }

  override maxDurabilityAt(lvl: number): number {
    return 5 * (lvl < 16 ? 16 - lvl : 1);
  }

  override toString(): string {
    return this.levelKnown
      ? Utils.format(this.isBroken() ? TXT_BROKEN : TXT_TO_STRING, super.toString(), this.STR)
      : super.toString();
  }

  override name(): string {
    return this.enchantment === null ? super.name() : this.enchantment.name(super.name());
  }

  override random(): this {
    if (Random.Float() < 0.4) {
      let n = 1;
      if (Random.Int(3) === 0) {
        n += 1;
        if (Random.Int(3) === 0) {
          n += 1;
        }
      }
      if (Random.Int(2) === 0) {
        this.upgradeBy(n);
      } else {
        this.degradeBy(n);
        this.cursed = true;
      }
    }
    return this;
  }

  // 随机换一个，和现在的不是同一种。
  enchant(): this {
    const old = this.enchantment?.constructor ?? null;
    let ench = Enchantment.random();
    while (ench.constructor === old) {
      ench = Enchantment.random();
    }
    return this.enchantWith(ench);
  }

  // 原版的 enchant( Enchantment ench )，null 表示去掉附魔。
  enchantWith(ench: Enchantment | null): this {
    this.enchantment = ench;
    return this;
  }

  isEnchanted(): boolean {
    return this.enchantment !== null;
  }

  override glowing(): Glowing | null {
    return this.enchantment === null ? null : this.enchantment.glowing();
  }
}
