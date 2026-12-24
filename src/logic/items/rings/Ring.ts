// 对应 [Ring.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/rings/Ring.java#Ring,TICKS_TO_KNOW,TIME_TO_EQUIP,TXT_IDENTIFY,TXT_UNEQUIP_TITLE,TXT_UNEQUIP_MESSAGE,buff,rings,handler,gem,ticksToKnow,initGems,save,restore,syncGem,actions,doEquip,activate,doUnequip,isEquipped,effectiveLevel,renewBuff,getBroken,fix,maxDurability,isKnown,setKnown,toString,name,desc,info,isIdentified,identify,random,allKnown,price,UNFAMILIRIARITY,storeInBundle,restoreFromBundle,RingBuff,TXT_KNOWN,level,attachTo,act)。
// 原版的外观名字和图两张表在 src/content/item-looks.ts，参加分配的类由 register 收下。

import { capitalizeShown, recordText } from '@shared/i18n';
import type { Char } from '@logic/actors/Char';
import type { Hero } from '@logic/actors/hero/Hero';
import type { Bundle } from '@logic/Bundlable';
import type { DegradationKind } from '@logic/items/Item';
import { ringLooks } from '@content/item-looks';
import { ItemCategory } from '@content/ItemCategory';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { askOptions } from '@logic/items/ask-options';
import { EquipableItem } from '@logic/items/EquipableItem';
import { ItemStatusHandler } from '@logic/items/ItemStatusHandler';
import { Random } from '@logic/outside';
import { onReset } from '@logic/reset';
import { present } from '@shared/at';
import { NotRegisteredError } from '@shared/NotRegisteredError';
import { t } from '@logic/items/rings/i18n';
import type { en } from '@logic/items/rings/i18n/en';

type RingGem = keyof typeof en.Ring.gems;

// 外观标识存进存档，不能改。读档时用它核对。
function isRingGem(label: string): label is RingGem {
  return ringLooks.some((look) => look.label === label);
}

const TICKS_TO_KNOW = 200;

const TIME_TO_EQUIP = 1;

const UNFAMILIRIARITY = 'unfamiliarity';

// 原版的 Integer.MAX_VALUE。
const NEVER_BREAKS = 2147483647;

type RingClass = new () => Ring;

// 参加外观分配的类，次序照原版的表。
let classes: readonly RingClass[] | null = null;
let handlerOrNull: ItemStatusHandler<Ring> | null = null;

onReset(() => {
  classes = null;
  handlerOrNull = null;
});

function handler(): ItemStatusHandler<Ring> {
  return present(handlerOrNull, '戒指的外观还没有分配，handler');
}

function newHandler(bundle: Bundle | null): ItemStatusHandler<Ring> {
  if (classes === null) {
    throw new NotRegisteredError('Ring：还没有登记戒指的类。');
  }
  return new ItemStatusHandler<Ring>(
    classes,
    ringLooks.map(({ label }) => label),
    ringLooks.map(({ image }) => image),
    bundle,
  );
}

export abstract class Ring extends EquipableItem {
  // 原版的字段 buff：现在挂着的效果。
  protected buffValue: RingBuff | null = null;

  private gem: RingGem = 'diamond';

  // 原版是私有的，RingBuff 要用。
  ticksToKnow = TICKS_TO_KNOW;

  // 启动时登记一次，次序照原版的表。
  static register(all: readonly RingClass[]): void {
    if (all.length !== ringLooks.length) {
      throw new NotRegisteredError(
        `Ring.register：要登记 ${ringLooks.length} 种，收到 ${all.length} 种。`,
      );
    }
    classes = all;
  }

  static initGems(): void {
    handlerOrNull = newHandler(null);
  }

  static save(bundle: Bundle): void {
    handler().save(bundle);
  }

  static restore(bundle: Bundle): void {
    handlerOrNull = newHandler(bundle);
  }

  constructor() {
    super();
    this.syncGem();
  }

  // 重新查一次外观。
  syncGem(): void {
    this.imageValue = handler().image(this);
    const label = handler().label(this);
    if (!isRingGem(label)) {
      throw new RangeError(`Ring：没有「${label}」这种外观。`);
    }
    this.gem = label;
  }

  override category(): ItemCategory {
    return ItemCategory.RING;
  }

  protected override degradationKind(): DegradationKind {
    return 'ring';
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    actions.push(this.isEquipped(hero) ? EquipableItem.AC_UNEQUIP : EquipableItem.AC_EQUIP);
    return actions;
  }

  // 两格都满时先问摘哪个，返回 false。
  override doEquip(hero: Hero): boolean {
    const { ring1: r1, ring2: r2 } = hero.belongings;
    if (r1 !== null && r2 !== null) {
      this.askWhichToUnequip(hero, r1, r2);
      return false;
    }

    if (r1 === null) {
      hero.belongings.ring1 = this;
    } else {
      hero.belongings.ring2 = this;
    }

    this.detach(hero.belongings.backpack);

    this.activate(hero);

    this.cursedKnown = true;
    if (this.cursed) {
      EquipableItem.equipCursed(hero);
      GLog.n(() => t('Ring.tightens', { item: this.toString() }));
    }

    hero.spendAndNext(TIME_TO_EQUIP);
    return true;
  }

  private askWhichToUnequip(hero: Hero, r1: Ring, r2: Ring): void {
    askOptions(
      {
        title: t('Ring.unequipTitle'),
        text: t('Ring.unequipMessage'),
        options: [capitalizeShown(r1.toString()), capitalizeShown(r2.toString())],
      },
      (index) => {
        // 先取出新的，背包满的时候才放得下摘下来的。
        this.detach(hero.belongings.backpack);

        const equipped = index === 0 ? r1 : r2;
        if (equipped.doUnequip(hero, true, false)) {
          // 要走到子类的覆盖，侦测之戒靠它在戴上以后搜索。
          this.doEquip(hero);
        } else {
          this.collect(hero.belongings.backpack);
        }
      },
    );
  }

  // 造一个新效果，挂到角色身上。
  activate(ch: Char): void {
    this.buffValue = present(this.buff(), '戒指的效果');
    this.buffValue.attachTo(ch);
  }

  override doUnequip(hero: Hero, collect: boolean, single = true): boolean {
    if (super.doUnequip(hero, collect, single)) {
      if (hero.belongings.ring1 === this) {
        hero.belongings.ring1 = null;
      } else {
        hero.belongings.ring2 = null;
      }

      if (this.buffValue !== null) {
        hero.remove(this.buffValue);
        this.buffValue = null;
      }

      return true;
    }
    return false;
  }

  override isEquipped(hero: Hero): boolean {
    return hero.belongings.ring1 === this || hero.belongings.ring2 === this;
  }

  // 损坏以后是 1，不是 0。
  override effectiveLevel(): number {
    return this.isBroken() ? 1 : this.level();
  }

  // 效果在造的时候抄下等级，等级或者损坏状态变了就换一个新的。
  private renewBuff(): void {
    if (this.buffValue !== null) {
      const owner = this.buffValue.target;
      this.buffValue.detach();
      this.buffValue = this.buff();
      if (this.buffValue !== null) {
        this.buffValue.attachTo(owner);
      }
    }
  }

  override getBroken(): void {
    this.renewBuff();
    super.getBroken();
  }

  override fix(): void {
    super.fix();
    this.renewBuff();
  }

  override maxDurabilityAt(lvl: number): number {
    return lvl <= 1 ? NEVER_BREAKS : 100 * (lvl < 16 ? 16 - lvl : 1);
  }

  isKnown(): boolean {
    return handler().isKnown(this);
  }

  // 原版是受保护的，RingBuff 要用。
  setKnown(): void {
    if (!this.isKnown()) {
      handler().know(this);
    }

    Badges.validateAllRingsIdentified();
  }

  override toString(): string {
    return this.levelKnown && this.isBroken()
      ? t('Ring.broken', { item: super.toString() })
      : super.toString();
  }

  override name(): string {
    return this.isKnown() ? this.nameValue : t('Ring.unknownName', { gem: this.gemName() });
  }

  override desc(): string {
    return t('Ring.unknownInfo', { gem: this.gemName() });
  }

  // 当前语言的宝石名。
  private gemName(): string {
    return t(`Ring.gems.${this.gem}`);
  }

  override info(): string {
    if (this.isEquipped(Dungeon.hero)) {
      const words = { desc: this.desc(), name: this.name() };
      return this.cursed ? t('Ring.onFingerCursed', words) : t('Ring.onFinger', words);
    }
    if (this.cursed && this.cursedKnown) {
      return t('Ring.lurking', { desc: this.desc(), name: this.name() });
    }
    return this.desc();
  }

  override isIdentified(): boolean {
    return super.isIdentified() && this.isKnown();
  }

  override identify(): this {
    this.setKnown();
    return super.identify();
  }

  override random(): this {
    const lvl = Random.Int(1, 3);
    if (Random.Float() < 0.3) {
      this.degradeBy(lvl);
      this.cursed = true;
    } else {
      this.upgradeBy(lvl);
    }
    return this;
  }

  // 减 2 是因为有两种戒指不会随机生成。照原版用等于，不是大于等于。
  static allKnown(): boolean {
    return handler().known().size === ringLooks.length - 2;
  }

  override price(): number {
    return this.considerState(80);
  }

  // 每次造一个新的效果，由子类覆盖。
  protected buff(): RingBuff | null {
    return null;
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(UNFAMILIRIARITY, this.ticksToKnow);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.ticksToKnow = bundle.getInt(UNFAMILIRIARITY);
    if (this.ticksToKnow === 0) {
      this.ticksToKnow = TICKS_TO_KNOW;
    }
  }
}

// 原版是 Ring 的非静态内部类。只写进存档，不从存档恢复。
export abstract class RingBuff extends Buff {
  // 造的时候抄下来的有效等级，以后不跟着变。
  level: number;

  protected readonly ring: Ring;

  constructor(ring: Ring) {
    super();
    this.ring = ring;
    this.level = ring.effectiveLevel();
  }

  override attachTo(target: Char): boolean {
    if (target.isHero() && target.heroClass === HeroClass.ROGUE && !this.ring.isKnown()) {
      this.ring.setKnown();
      GLog.i(() => t('Ring.known', { item: this.ring.name() }));
      Badges.validateItemLevelAquired(this.ring);
    }

    return super.attachTo(target);
  }

  override act(): boolean {
    if (this.countTick()) {
      // 鉴定以前的名字要现在记下来。
      const gemName = recordText(() => this.ring.name());
      this.ring.identify();
      GLog.w(() => t('Ring.identify', { item: gemName(), result: this.ring.toString() }));
      Badges.validateItemLevelAquired(this.ring);
    }

    this.ring.use();

    this.spend(Actor.TICK);

    return true;
  }

  // 原版的 !isIdentified() && --ticksToKnow <= 0：完全鉴定以后不再计数。
  private countTick(): boolean {
    if (this.ring.isIdentified()) {
      return false;
    }
    this.ring.ticksToKnow -= 1;
    return this.ring.ticksToKnow <= 0;
  }
}
