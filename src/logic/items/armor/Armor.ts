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
import { keepSuffixLtr } from '@shared/i18n';
import { Utils } from '@shared/Utils';
import { t } from '@logic/items/armor/i18n';

const HITS_TO_KNOW = 10;

const TXT_TO_STRING = '%s :%d';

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
        GLog.n(() => t('Armor.equipCursed', { item: this.toString() }));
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
        GLog.w(() => t('Armor.incompatible'));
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
        GLog.w(() => t('Armor.identify', { item: this.name(), result: this.toString() }));
        Badges.validateItemLevelAquired(this);
      }
    }

    this.use();

    return changed;
  }

  override toString(): string {
    if (!this.levelKnown) {
      return super.toString();
    }
    const item = super.toString();
    return this.isBroken()
      ? t('Armor.broken', { item, str: this.STR })
      : keepSuffixLtr(Utils.format(TXT_TO_STRING, item, this.STR), item);
  }

  override name(): string {
    return this.glyph === null ? super.name() : this.glyph.name(super.name());
  }

  override info(): string {
    return (
      this.desc() +
      (this.levelKnown ? this.knownInfo() : this.typicalInfo()) +
      (this.glyph === null ? '' : t('Armor.enchanted')) +
      this.equippedInfo()
    );
  }

  // 下面三个方法是原版 info() 拆出来的。
  private knownInfo(): string {
    let info = t('Armor.absorb', { name: this.name(), absorb: Math.max(this.DR(), 0) });

    if (this.STR > Dungeon.hero.STR()) {
      info += this.isEquipped(Dungeon.hero)
        ? t('Armor.encumberedWorn')
        : t('Armor.encumberedUnworn');
    }
    return info;
  }

  private typicalInfo(): string {
    const info = t('Armor.typical', {
      name: this.name(),
      absorb: this.typicalDR(),
      str: this.typicalSTR(),
    });
    return info + (this.typicalSTR() > Dungeon.hero.STR() ? t('Armor.tooHeavy') : '');
  }

  private equippedInfo(): string {
    if (this.isEquipped(Dungeon.hero)) {
      const words = { name: this.name() };
      return this.cursed ? t('Armor.wearingCursed', words) : t('Armor.wearing', words);
    }
    if (this.cursedKnown && this.cursed) {
      return t('Armor.lurking', { name: this.name() });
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
