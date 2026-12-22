// 对应 [Armor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/Armor.java#Armor,HITS_TO_KNOW,TXT_EQUIP_CURSED,TXT_IDENTIFY,TXT_TO_STRING,TXT_BROKEN,TXT_INCOMPATIBLE,tier,STR,hitsToKnow,glyph,UNFAMILIRIARITY,GLYPH,storeInBundle,restoreFromBundle,actions,doEquip,time2equip,doUnequip,isEquipped,DR,upgrade,safeUpgrade,degrade,maxDurability,proc,toString,name,info,random,typicalSTR,typicalDR,price,inscribe,isInscribed,glowing,Glyph,checkOwner)。
// 原版的 glyphs、chances 两张表在 src/content/glyphs.ts。

import type { GlyphId } from '@content/glyphs';
import type { Char } from '@logic/actors/Char';
import type { Hero } from '@logic/actors/hero/Hero';
import type { Bundlable, Bundle } from '@logic/Bundlable';
import type { DegradationKind, Glowing } from '@logic/items/Item';
import { glyphChances } from '@content/glyphs';
import { ItemCategory } from '@content/ItemCategory';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { EquipableItem } from '@logic/items/EquipableItem';
import { Random } from '@logic/outside';
import { onReset } from '@logic/reset';
import { at } from '@shared/at';
import { NotRegisteredError } from '@shared/NotRegisteredError';
import { Utils } from '@shared/Utils';

const HITS_TO_KNOW = 10;

const TXT_EQUIP_CURSED = 'your %s constricts around you painfully';

const TXT_IDENTIFY = 'you are now familiar enough with your %s to identify it. It is %s.';

const TXT_TO_STRING = '%s :%d';
const TXT_BROKEN = 'broken %s :%d';

const TXT_INCOMPATIBLE =
  'Interaction of different types of magic has erased the glyph on this armor!';

const UNFAMILIRIARITY = 'unfamiliarity';
const GLYPH = 'glyph';

const WHITE: Glowing = { color: 0xffffff, period: 0.6 };

type GlyphClasses = Readonly<Record<GlyphId, new () => Glyph>>;

let glyphs: GlyphClasses | null = null;

onReset(() => {
  glyphs = null;
});

export abstract class Glyph implements Bundlable {
  // 启动时登记一次。
  static register(classes: GlyphClasses): void {
    glyphs = classes;
  }

  // 返回改过的伤害。
  abstract proc(armor: Armor, attacker: Char, defender: Char, damage: number): number;

  name(armorName: string): string {
    return armorName;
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

  // 刻印伤到穿戴者以后调用：英雄因此死了就记下来，返回 true。
  checkOwner(owner: Char): boolean {
    if (!owner.isAlive() && owner.isHero()) {
      owner.killerGlyph = this;
      Badges.validateDeathFromGlyph();
      return true;
    }
    return false;
  }

  static random(): Glyph {
    if (glyphs === null) {
      throw new NotRegisteredError('Glyph.random：还没有登记刻印。');
    }
    const index = Random.chances(glyphChances.map(({ chance }) => chance));
    return new glyphs[at(glyphChances, index).id]();
  }
}

export abstract class Armor extends EquipableItem {
  tier: number;
  STR: number;

  private hitsToKnow = HITS_TO_KNOW;

  glyph: Glyph | null = null;

  constructor(tier: number) {
    super();

    this.tier = tier;

    this.STR = this.typicalSTR();
  }

  override category(): ItemCategory {
    return ItemCategory.ARMOR;
  }

  protected override degradationKind(): DegradationKind {
    return 'armor';
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(UNFAMILIRIARITY, this.hitsToKnow);
    bundle.put(GLYPH, this.glyph);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.hitsToKnow = bundle.getInt(UNFAMILIRIARITY);
    if (this.hitsToKnow === 0) {
      this.hitsToKnow = HITS_TO_KNOW;
    }
    const glyph = bundle.get(GLYPH);
    if (glyph !== null && !(glyph instanceof Glyph)) {
      throw new TypeError('存档里护甲的 glyph 不是刻印。');
    }
    this.inscribeWith(glyph);
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    actions.push(this.isEquipped(hero) ? EquipableItem.AC_UNEQUIP : EquipableItem.AC_EQUIP);
    return actions;
  }

  override doEquip(hero: Hero): boolean {
    this.detach(hero.belongings.backpack);

    if (hero.belongings.armor === null || hero.belongings.armor.doUnequip(hero, true, false)) {
      hero.belongings.armor = this;

      this.cursedKnown = true;
      if (this.cursed) {
        EquipableItem.equipCursed(hero);
        GLog.n(TXT_EQUIP_CURSED, this.toString());
      }

      hero.sprite.updateArmor(hero.tier());

      hero.spendAndNext(this.time2equip(hero));
      return true;
    }

    this.collect(hero.belongings.backpack);
    return false;
  }

  protected override time2equip(hero: Hero): number {
    return 2 / hero.speed();
  }

  override doUnequip(hero: Hero, collect: boolean, single = true): boolean {
    if (super.doUnequip(hero, collect, single)) {
      hero.belongings.armor = null;
      hero.sprite.updateArmor(hero.tier());

      return true;
    }
    return false;
  }

  override isEquipped(hero: Hero): boolean {
    return hero.belongings.armor === this;
  }

  // 可以是负数，由英雄取的时候限制到不低于 0。
  DR(): number {
    return this.tier * (2 + this.effectiveLevel() + (this.glyph === null ? 0 : 1));
  }

  override upgrade(): this {
    return this.upgradeWithGlyph(false);
  }

  // 原版的 upgrade( boolean inscribe )。
  upgradeWithGlyph(inscribe: boolean): this {
    if (this.glyph !== null) {
      if (!inscribe && Random.Int(this.level()) > 0) {
        GLog.w(TXT_INCOMPATIBLE);
        this.inscribeWith(null);
      }
    } else if (inscribe) {
      this.inscribe();
    }

    this.STR -= 1;

    // 要用 Item 的升级。写成 this.upgrade() 会绕回来，无限递归。
    return super.upgrade();
  }

  // 保留刻印的升级，原版没有用到。
  safeUpgrade(): this {
    return this.upgradeWithGlyph(this.glyph !== null);
  }

  override degrade(): this {
    this.STR += 1;
    return super.degrade();
  }

  override maxDurabilityAt(lvl: number): number {
    return 6 * (lvl < 16 ? 16 - lvl : 1);
  }

  // 返回刻印改过的伤害。
  proc(attacker: Char, defender: Char, damage: number): number {
    const changed =
      this.glyph === null ? damage : this.glyph.proc(this, attacker, defender, damage);

    if (!this.levelKnown) {
      this.hitsToKnow -= 1;
      if (this.hitsToKnow <= 0) {
        this.levelKnown = true;
        GLog.w(TXT_IDENTIFY, this.name(), this.toString());
        Badges.validateItemLevelAquired(this);
      }
    }

    this.use();

    return changed;
  }

  override toString(): string {
    return this.levelKnown
      ? Utils.format(this.isBroken() ? TXT_BROKEN : TXT_TO_STRING, super.toString(), this.STR)
      : super.toString();
  }

  override name(): string {
    return this.glyph === null ? super.name() : this.glyph.name(super.name());
  }

  override info(): string {
    return (
      this.desc() +
      (this.levelKnown ? this.knownInfo() : this.typicalInfo()) +
      (this.glyph === null ? '' : 'It is enchanted.') +
      this.equippedInfo()
    );
  }

  // 下面三个方法是原版 info() 拆出来的。
  private knownInfo(): string {
    let info =
      `\n\nThis ${this.name()} provides damage absorption up to ` +
      `${Math.max(this.DR(), 0)} points per attack. `;

    if (this.STR > Dungeon.hero.STR()) {
      info += this.isEquipped(Dungeon.hero)
        ? '\n\nBecause of your inadequate strength your ' +
          'movement speed and defense skill is decreased. '
        : '\n\nBecause of your inadequate strength wearing this armor ' +
          'will decrease your movement speed and defense skill. ';
    }
    return info;
  }

  private typicalInfo(): string {
    return (
      `\n\nTypical ${this.name()} provides damage absorption up to ${this.typicalDR()} points per attack ` +
      ` and requires ${this.typicalSTR()} points of strength. ` +
      (this.typicalSTR() > Dungeon.hero.STR() ? 'Probably this armor is too heavy for you. ' : '')
    );
  }

  private equippedInfo(): string {
    if (this.isEquipped(Dungeon.hero)) {
      return (
        `\n\nYou are wearing the ${this.name()}` +
        (this.cursed ? ', and because it is cursed, you are powerless to remove it.' : '.')
      );
    }
    if (this.cursedKnown && this.cursed) {
      return `\n\nYou can feel a malevolent magic lurking within the ${this.name()}.`;
    }
    return '';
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

    if (Random.Int(10) === 0) {
      this.inscribe();
    }

    return this;
  }

  typicalSTR(): number {
    return 7 + this.tier * 2;
  }

  typicalDR(): number {
    return this.tier * 2;
  }

  override price(): number {
    let price = 10 * (1 << (this.tier - 1));
    if (this.glyph !== null) {
      price = Math.trunc(price * 1.5);
    }
    return this.considerState(price);
  }

  // 随机换一个，和现在的不是同一种。
  inscribe(): this {
    const old = this.glyph?.constructor ?? null;
    let gl = Glyph.random();
    while (gl.constructor === old) {
      gl = Glyph.random();
    }
    return this.inscribeWith(gl);
  }

  // 原版的 inscribe( Glyph glyph )，null 表示去掉刻印。
  inscribeWith(glyph: Glyph | null): this {
    this.glyph = glyph;
    return this;
  }

  isInscribed(): boolean {
    return this.glyph !== null;
  }

  override glowing(): Glowing | null {
    return this.glyph === null ? null : this.glyph.glowing();
  }
}
