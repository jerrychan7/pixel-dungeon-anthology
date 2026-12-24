// 对应 [Wand.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/Wand.java#Wand,USAGES_TO_KNOW,AC_ZAP,TXT_WOOD,TXT_DAMAGE,TXT_WEAPON,TXT_FIZZLES,TXT_SELF_TARGET,TXT_IDENTIFY,TIME_TO_ZAP,maxCharges,curCharges,charger,curChargeKnown,usagesToKnow,hitChars,wands,handler,wood,initWoods,save,restore,actions,doUnequip,activate,execute,onZap,collect,charge,onDetach,stopCharging,power,isKnown,setKnown,identify,toString,name,info,isIdentified,status,upgrade,degrade,maxDurability,updateLevel,initialCharges,min,max,fx,wandUsed,random,allKnown,price,UNFAMILIRIARITY,MAX_CHARGES,CUR_CHARGES,CUR_CHARGE_KNOWN,storeInBundle,restoreFromBundle,zapper,Charger,TIME_TO_CHARGE,attachTo,act,delay)。
// 原版的外观名字和图两张表在 src/content/item-looks.ts，参加分配的类由 register 收下。
// 1.9.2a 的改动见 [Wand.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/Wand.java#AC_MERGE,TIME_TO_MERGE,TXT_MERGED,TXT_SELECT_WAND,disenchantEquipped,mergeItemSelector,Wand,actions,doMerge,execute)。
// 原版的字段 disenchantEquipped 和 mergeItemSelector 只在提问前后用，这里是 takeOff 的返回值和提问的回调。

import type { Char } from '@logic/actors/Char';
import type { Hero } from '@logic/actors/hero/Hero';
import type { Bundle } from '@logic/Bundlable';
import type { Bag } from '@logic/items/bags/Bag';
import type { DegradationKind } from '@logic/items/Item';
import type { Answer } from '@logic/questions';
import { Assets } from '@content/Assets';
import { wandLooks } from '@content/item-looks';
import { ItemCategory } from '@content/ItemCategory';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Badges } from '@logic/Badges';
import { idOfClass } from '@logic/class-ids';
import { classOf } from '@logic/classes';
import { itemOf } from '@logic/item-refs';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { EquipableItem } from '@logic/items/EquipableItem';
import { Item } from '@logic/items/Item';
import { ItemStatusHandler } from '@logic/items/ItemStatusHandler';
import { KindOfWeapon } from '@logic/items/KindOfWeapon';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { notify, Random } from '@logic/outside';
import { ask } from '@logic/questions';
import { QuickSlot } from '@logic/QuickSlot';
import { onReset } from '@logic/reset';
import { waitFor } from '@logic/waits';
import { keepSuffixLtr } from '@shared/i18n';
import { present } from '@shared/at';
import { NotRegisteredError } from '@shared/NotRegisteredError';
import { t } from '@logic/items/wands/i18n';
import type { en } from '@logic/items/wands/i18n/en';

type WandWood = keyof typeof en.Wand.woods;

// 外观标识存进存档，不能改。读档时用它核对。
function isWandWood(label: string): label is WandWood {
  return wandLooks.some((look) => look.label === label);
}

const USAGES_TO_KNOW = 40;

const TIME_TO_ZAP = 1;

const TIME_TO_MERGE = 2;

const TIME_TO_CHARGE = 40;

const UNFAMILIRIARITY = 'unfamiliarity';
const MAX_CHARGES = 'maxCharges';
const CUR_CHARGES = 'curCharges';
const CUR_CHARGE_KNOWN = 'curChargeKnown';

type WandClass = new () => Wand;

// 参加外观分配的类，次序照原版的表。
let classes: readonly WandClass[] | null = null;
let handlerOrNull: ItemStatusHandler<Wand> | null = null;

onReset(() => {
  classes = null;
  handlerOrNull = null;
});

function handler(): ItemStatusHandler<Wand> {
  return present(handlerOrNull, '法杖的外观还没有分配，handler');
}

function newHandler(bundle: Bundle | null): ItemStatusHandler<Wand> {
  if (classes === null) {
    throw new NotRegisteredError('Wand：还没有登记法杖的类。');
  }
  return new ItemStatusHandler<Wand>(
    classes,
    wandLooks.map(({ label }) => label),
    wandLooks.map(({ image }) => image),
    bundle,
  );
}

export abstract class Wand extends KindOfWeapon {
  static readonly AC_ZAP = 'ZAP';
  static readonly AC_MERGE = 'MERGE';

  // 造对象时就会调用子类的 initialCharges()，那时子类的字段还没有赋值，所以它只能返回常量。
  maxCharges = this.initialCharges();
  curCharges = this.maxCharges;

  protected charger: Charger | null = null;

  private curChargeKnown = false;

  private usagesToKnow = USAGES_TO_KNOW;

  protected hitChars = true;

  // 魔弹法杖不参加外观分配，它是 null。
  private readonly wood: WandWood | null = null;

  override defaultAction: string | null = Wand.AC_ZAP;

  // 启动时登记一次，次序照原版的表。
  static register(all: readonly WandClass[]): void {
    if (all.length !== wandLooks.length) {
      throw new NotRegisteredError(
        `Wand.register：要登记 ${wandLooks.length} 种，收到 ${all.length} 种。`,
      );
    }
    classes = all;
  }

  static initWoods(): void {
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

    if (handler().has(this)) {
      this.imageValue = handler().image(this);
      const label = handler().label(this);
      if (!isWandWood(label)) {
        throw new RangeError(`Wand：没有「${label}」这种外观。`);
      }
      this.wood = label;
    }
  }

  override category(): ItemCategory {
    return ItemCategory.WAND;
  }

  protected override degradationKind(): DegradationKind {
    return 'wand';
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    if (this.curCharges > 0 || !this.curChargeKnown) {
      actions.push(Wand.AC_ZAP);
    }
    const own =
      hero.heroClass === HeroClass.MAGE
        ? actions
        : actions.filter(
            (action) => action !== EquipableItem.AC_EQUIP && action !== EquipableItem.AC_UNEQUIP,
          );
    if (hero.belongings.getItems(this).length > 1) {
      own.push(Wand.AC_MERGE);
    }
    return own;
  }

  // 照原版先停止充能，再看能不能卸下。
  override doUnequip(hero: Hero, collect: boolean, single = true): boolean {
    this.onDetach();
    return super.doUnequip(hero, collect, single);
  }

  override activate(hero: Hero): void {
    this.charge(hero);
  }

  override execute(hero: Hero, action: string): void {
    if (action === Wand.AC_ZAP) {
      Item.curUser = hero;
      Item.curItem = this;
      ask({ kind: 'cell', prompt: t('Wand.prompt') }, (answer) => {
        Wand.zapper(answer);
      });
    } else if (action === Wand.AC_MERGE) {
      this.merge(hero);
    } else {
      super.execute(hero, action);
    }
  }

  // 原版的 doMerge。提问以前就把这根拿走：选中的那一根留下并升级，这一根消失。
  private merge(hero: Hero): void {
    const equipped = this.takeOff(hero);
    Item.curUser = hero;
    const wandClass = idOfClass(this.constructor);
    const title = t('Wand.selectToMerge');
    ask({ kind: 'item', mode: 'wand', wandClass, title }, (answer) => {
      if (answer === null) {
        this.putBack(equipped);
        return;
      }
      if (!('item' in answer)) {
        throw new TypeError('选物品的问题，回答里没有物品。');
      }
      this.mergeInto(present(itemOf(answer.item), '要合并到的法杖'));
    });
  }

  // 原版 mergeItemSelector 选了法杖的那一半。
  private mergeInto(wand: Item): void {
    if (!(wand instanceof Wand)) {
      throw new TypeError('要合并到的物品不是法杖。');
    }
    const hero = Item.curUser;
    notify({ kind: 'sound', name: Assets.SND_EVOKE });
    classOf('ScrollOfUpgrade').upgrade(hero);
    Item.evoke(hero);

    wand.setLevel(Math.max(wand.level(), this.level()));
    wand.levelKnown = wand.levelKnown && this.levelKnown;
    wand.curChargeKnown = wand.curChargeKnown && this.curChargeKnown;
    wand.upgrade();
    GLog.w(() => t('Wand.merged', { item: wand.toString() }));

    hero.spendAndNext(TIME_TO_MERGE);
    Badges.validateItemLevelAquired(wand);
  }

  // 提问前把法杖从身上拿走，返回原来是不是装备着的。装备着的不停止充能，和原版一样。
  protected takeOff(hero: Hero): boolean {
    const equipped = hero.belongings.weapon === this;
    if (equipped) {
      hero.belongings.weapon = null;
      this.updateQuickslot();
    } else {
      this.detach(hero.belongings.backpack);
    }
    return equipped;
  }

  // 没有选就放回原处。
  protected putBack(equipped: boolean): void {
    const hero = Item.curUser;
    if (equipped) {
      hero.belongings.weapon = this;
      this.updateQuickslot();
    } else {
      this.collect(hero.belongings.backpack);
    }
  }

  // 飞弹到了以后的效果。cell 是弹道实际到的格子。
  protected abstract onZap(cell: number): void;

  override collect(container: Bag): boolean {
    if (super.collect(container)) {
      if (container.owner !== null) {
        this.charge(container.owner);
      }
      return true;
    }
    return false;
  }

  // 开始充能；已经在充能时什么也不做。
  charge(owner: Char): void {
    if (this.charger === null) {
      this.charger = new Charger(this);
      this.charger.attachTo(owner);
    }
  }

  override onDetach(): void {
    this.stopCharging();
  }

  stopCharging(): void {
    if (this.charger !== null) {
      this.charger.detach();
      this.charger = null;
    }
  }

  // 施放的强度。没有在充能时不加力量之戒，可以是负数。
  power(): number {
    const eLevel = this.effectiveLevel();
    if (this.charger === null) {
      return eLevel;
    }
    const power = this.charger.target.buff(classOf('Power'));
    return power === null ? eLevel : Math.max(eLevel + power.level, 0);
  }

  isKnown(): boolean {
    return handler().isKnown(this);
  }

  setKnown(): void {
    if (!this.isKnown()) {
      handler().know(this);
    }

    Badges.validateAllWandsIdentified();
  }

  override identify(): this {
    this.setKnown();
    this.curChargeKnown = true;
    super.identify();

    this.updateQuickslot();

    return this;
  }

  override toString(): string {
    let text = super.toString();

    const status = this.status();
    if (status !== null) {
      text = keepSuffixLtr(`${text} (${status})`, text);
    }

    return this.isBroken() ? t('Wand.broken', { item: text }) : text;
  }

  override name(): string {
    return this.isKnown() ? this.nameValue : t('Wand.unknownName', { wood: this.woodName() });
  }

  // 当前语言的木料名。
  private woodName(): string {
    return t(`Wand.woods.${present(this.wood, '法杖的外观')}`);
  }

  override info(): string {
    let info = this.isKnown() ? this.desc() : t('Wand.wood', { wood: this.woodName() });
    if (Dungeon.hero.heroClass === HeroClass.MAGE) {
      info += '\n\n';
      if (this.levelKnown) {
        const min = this.min();
        info += t('Wand.damage', { damage: min + Math.trunc((this.max() - min) / 2) });
      } else {
        info += t('Wand.weapon');
      }
    }
    return info;
  }

  override isIdentified(): boolean {
    return super.isIdentified() && this.isKnown() && this.curChargeKnown;
  }

  override status(): string | null {
    if (this.levelKnown) {
      return `${this.curChargeKnown ? this.curCharges : '?'}/${this.maxCharges}`;
    }
    return null;
  }

  override upgrade(): this {
    super.upgrade();

    this.updateLevel();
    this.curCharges = Math.min(this.curCharges + 1, this.maxCharges);
    this.updateQuickslot();

    return this;
  }

  override degrade(): this {
    super.degrade();

    this.updateLevel();
    this.updateQuickslot();

    return this;
  }

  override maxDurabilityAt(lvl: number): number {
    return 6 * (lvl < 16 ? 16 - lvl : 1);
  }

  protected updateLevel(): void {
    this.maxCharges = Math.min(this.initialCharges() + this.level(), 9);
    this.curCharges = Math.min(this.curCharges, this.maxCharges);
  }

  protected initialCharges(): number {
    return 2;
  }

  override min(): number {
    return 1 + Math.trunc(this.effectiveLevel() / 3);
  }

  override max(): number {
    const level = this.effectiveLevel();
    const tier = 1 + Math.trunc(level / 3);
    return Math.trunc((tier * tier - tier + 10) / 2) + level;
  }

  // 放飞弹，到了以后调用 callback。子类也可以当场就调用它。
  protected fx(cell: number, callback: () => void): void {
    notify({
      kind: 'magic',
      name: 'blueLight',
      from: Item.curUser.pos,
      to: cell,
      wait: waitFor(callback),
    });
    notify({ kind: 'sound', name: Assets.SND_ZAP });
  }

  protected wandUsed(): void {
    this.curCharges -= 1;
    if (this.countUsage()) {
      this.identify();
      GLog.w(() => t('Wand.identify', { item: this.name() }));
    } else {
      this.updateQuickslot();
    }

    this.use();

    Item.curUser.spendAndNext(TIME_TO_ZAP);
  }

  // 原版的 !isIdentified() && --usagesToKnow <= 0：完全鉴定以后不再计数。
  private countUsage(): boolean {
    if (this.isIdentified()) {
      return false;
    }
    this.usagesToKnow -= 1;
    return this.usagesToKnow <= 0;
  }

  override random(): this {
    if (Random.Float() < 0.5) {
      this.upgrade();
      if (Random.Float() < 0.15) {
        this.upgrade();
      }
    }

    return this;
  }

  static allKnown(): boolean {
    return handler().known().size === wandLooks.length;
  }

  override price(): number {
    return this.considerState(50);
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(UNFAMILIRIARITY, this.usagesToKnow);
    bundle.put(MAX_CHARGES, this.maxCharges);
    bundle.put(CUR_CHARGES, this.curCharges);
    bundle.put(CUR_CHARGE_KNOWN, this.curChargeKnown);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.usagesToKnow = bundle.getInt(UNFAMILIRIARITY);
    if (this.usagesToKnow === 0) {
      this.usagesToKnow = USAGES_TO_KNOW;
    }
    this.maxCharges = bundle.getInt(MAX_CHARGES);
    this.curCharges = bundle.getInt(CUR_CHARGES);
    this.curChargeKnown = bundle.getBoolean(CUR_CHARGE_KNOWN);
  }

  // 原版的监听者 zapper 收到选中的格子以后做的事。
  protected static zapper(answer: Answer): void {
    if (answer === null) {
      return;
    }
    if (!('cell' in answer)) {
      throw new TypeError('选格子的问题，回答里没有格子。');
    }
    const curUser = Item.curUser;
    if (answer.cell === curUser.pos) {
      GLog.i(() => t('Wand.selfTarget'));
      return;
    }

    const curWand = Item.curItem;
    if (!(curWand instanceof Wand)) {
      throw new TypeError('正在施放的物品不是法杖。');
    }

    // 充能用完的空放也会认出是哪种法杖。
    curWand.setKnown();

    const cell = Ballistica.cast(curUser.pos, answer.cell, true, curWand.hitChars);
    curUser.sprite.zap(cell);

    QuickSlot.target(Actor.findChar(cell));

    if (curWand.curCharges > 0) {
      curUser.busy();

      curWand.fx(cell, () => {
        curWand.onZap(cell);
        curWand.wandUsed();
      });

      Invisibility.dispel();
    } else {
      curUser.spendAndNext(TIME_TO_ZAP);
      GLog.w(() => t('Wand.fizzles'));
      curWand.levelKnown = true;

      curWand.updateQuickslot();
    }
  }
}

// 原版是 Wand 的非静态内部类。只写进存档，不从存档恢复。
export class Charger extends Buff {
  private readonly wand: Wand;

  constructor(wand: Wand) {
    super();
    this.wand = wand;
  }

  // 和原版一样总是返回 true。
  override attachTo(target: Char): boolean {
    super.attachTo(target);
    this.delay();

    return true;
  }

  override act(): boolean {
    if (this.wand.curCharges < this.wand.maxCharges) {
      this.wand.curCharges += 1;
      this.wand.updateQuickslot();
    }

    this.delay();

    return true;
  }

  protected delay(): void {
    const target = this.target;
    if (!target.isHero()) {
      throw new TypeError('法杖只能挂在英雄身上充能。');
    }
    this.spend(
      target.heroClass === HeroClass.MAGE
        ? TIME_TO_CHARGE / Math.sqrt(1 + this.wand.effectiveLevel())
        : TIME_TO_CHARGE,
    );
  }
}
