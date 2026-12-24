// 对应 [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java) 的全部成员。
// cast 里和投掷武器有关的 [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:556-567) 移到 MissileWeapon 覆盖的 throwDelay 里；
// use 里判断是哪种装备的 [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#use:314-322) 改成各种装备覆盖的 degradationKind；
// 静态的 thrower 改成 doThrow 里交给 ask 的后续函数。
// 对应 [ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#Glowing,WHITE,color,period)。内部类 Glowing 是这里的接口，WHITE 由用到它的几个类各自写。

import { t } from '@logic/items/i18n';
import type { Char } from '@logic/actors/Char';
import type { Hero } from '@logic/actors/hero/Hero';
import type { Bundlable, Bundle } from '@logic/Bundlable';
import type { ItemLook } from '@logic/GameEvent';
import type { Bag } from '@logic/items/bags/Bag';
import { Assets } from '@content/Assets';
import { ItemCategory } from '@content/ItemCategory';
import { Actor } from '@logic/actors/Actor';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { notify } from '@logic/outside';
import { ask } from '@logic/questions';
import { QuickSlot } from '@logic/QuickSlot';
import { onReset } from '@logic/reset';
import { waitFor } from '@logic/waits';
import { present } from '@shared/at';
import { Utils } from '@shared/Utils';
import { keepSuffixLtr } from '@shared/i18n';

const TXT_TO_STRING = '%s';
const TXT_TO_STRING_X = '%s x%d';
const TXT_TO_STRING_LVL = '%s%+d';
const TXT_TO_STRING_LVL_X = '%s%+d x%d';

const DURABILITY_WARNING_LEVEL = 1 / 6;

const QUANTITY = 'quantity';
const LEVEL = 'level';
const LEVEL_KNOWN = 'levelKnown';
const CURSED = 'cursed';
const CURSED_KNOWN = 'cursedKnown';
const DURABILITY = 'durability';

// 发光的颜色和周期（秒）。原版的 ItemSprite.Glowing，红绿蓝三个分量由画面自己拆。
export interface Glowing {
  readonly color: number;
  readonly period: number;
}

export type ItemClass<T extends Item = Item> = new () => T;

export type DegradationKind = 'weapon' | 'armor' | 'ring' | 'wand';

function isSameClass<T extends object>(like: T, value: unknown): value is T {
  return value instanceof Object && value.constructor === like.constructor;
}

export class Item implements Bundlable {
  protected static readonly TIME_TO_THROW: number = 1;
  protected static readonly TIME_TO_PICK_UP: number = 1;
  protected static readonly TIME_TO_DROP: number = 0.5;

  static readonly AC_DROP: string = 'DROP';
  static readonly AC_THROW: string = 'THROW';

  // 从动作开始一直留到玩家选完、动画放完，用完不清空。
  static curUserOrNull: Hero | null = null;
  static curItemOrNull: Item | null = null;

  // 放进快捷栏以后点一下执行的动作。是 null 的物品不能放进快捷栏。
  defaultAction: string | null = null;

  // 迁移期间两种写法并存：设了 nameText 的在读的时候调用它取词；给 nameValue 赋值会清掉 nameText，
  // 所以子类用旧写法时不会被父类的盖住。全部迁完以后删掉 legacyName 和 nameValue。
  private legacyName = 'smth';
  protected nameText: (() => string) | null = null;

  protected get nameValue(): string {
    return this.nameText === null ? this.legacyName : this.nameText();
  }

  protected set nameValue(value: string) {
    this.legacyName = value;
    this.nameText = null;
  }
  protected imageValue = 0;

  stackable = false;
  protected quantityValue = 1;

  private levelValue = 0;
  // 子类的 maxDurabilityAt 只能用传进来的等级：执行到这里时，子类的字段还没有值。
  private durabilityValue = this.maxDurability();
  levelKnown = false;

  cursed = false;
  cursedKnown = false;

  unique = false;

  // 读到 null 时抛错，和原版的空指针一样。
  protected static get curUser(): Hero {
    return present(Item.curUserOrNull, 'Item.curUser');
  }

  protected static set curUser(hero: Hero) {
    Item.curUserOrNull = hero;
  }

  protected static get curItem(): Item {
    return present(Item.curItemOrNull, 'Item.curItem');
  }

  protected static set curItem(item: Item) {
    Item.curItemOrNull = item;
  }

  // 每次返回新的列表，子类会往里加、从里面删。
  actions(_hero: Hero): string[] {
    return [Item.AC_DROP, Item.AC_THROW];
  }

  doPickUp(hero: Hero): boolean {
    if (this.collect(hero.belongings.backpack)) {
      notify({ kind: 'pickedUp', look: this.look() });
      notify({ kind: 'sound', name: Assets.SND_ITEM });
      hero.spendAndNext(Item.TIME_TO_PICK_UP);
      return true;
    }
    return false;
  }

  doDrop(hero: Hero): void {
    hero.spendAndNext(Item.TIME_TO_DROP);
    Dungeon.level.drop(this.detachAll(hero.belongings.backpack), hero.pos).dropped(hero.pos);
  }

  doThrow(_hero: Hero): void {
    ask({ kind: 'cell', prompt: t('Item.throwPrompt') }, (answer) => {
      if (answer === null) {
        return;
      }
      if (!('cell' in answer)) {
        throw new TypeError('选格子的问题，回答里没有格子。');
      }
      Item.curItem.cast(Item.curUser, answer.cell);
    });
  }

  execute(hero: Hero, action: string): void {
    Item.curUser = hero;
    Item.curItem = this;

    if (action === Item.AC_DROP) {
      this.doDrop(hero);
    } else if (action === Item.AC_THROW) {
      this.doThrow(hero);
    }
  }

  // 原版的 execute(hero)。
  executeDefault(hero: Hero): void {
    this.execute(hero, present(this.defaultAction, `${this.name()} 的默认动作`));
  }

  onThrow(cell: number): void {
    const heap = Dungeon.level.drop(this, cell);
    if (!heap.isEmpty()) {
      heap.dropped(cell);
    }
  }

  // 返回真不代表这个对象在背包里，它可能已经合并到同类的另一个对象。
  collect(container: Bag): boolean {
    const { items } = container;

    if (items.includes(this)) {
      return true;
    }

    for (const item of items) {
      if (item.isBag() && item.grab(this)) {
        return this.collect(item);
      }
    }

    if (this.stackable) {
      for (const item of items) {
        if (item.constructor === this.constructor) {
          item.quantityValue += this.quantityValue;
          item.updateQuickslot();
          return true;
        }
      }
    }

    if (items.length < container.size) {
      // 读档时还没有英雄。
      if (Dungeon.heroOrNull?.isAlive() === true) {
        Badges.validateItemLevelAquired(this);
      }

      items.push(this);
      QuickSlot.refresh();
      items.sort((a, b) => ItemCategory.order(a.category()) - ItemCategory.order(b.category()));
      return true;
    }

    GLog.n(() => t('Item.packFull', { item: this.name() }));
    return false;
  }

  // 原版的 collect()。
  collectToBackpack(): boolean {
    return this.collect(Dungeon.hero.belongings.backpack);
  }

  // 数量不大于 0 时返回 null。数量大于 1 时用不到 container，投掷武器会传 null。
  detach(container: Bag | null): this | null {
    if (this.quantityValue <= 0) {
      return null;
    }
    if (this.quantityValue === 1) {
      return this.detachAll(present(container, '取出物品的背包'));
    }

    this.quantityValue -= 1;
    this.updateQuickslot();

    const detached: unknown = Reflect.construct(this.constructor, []);
    if (!isSameClass(this, detached)) {
      throw new TypeError(`${this.constructor.name} 的构造函数返回了别的东西。`);
    }
    detached.onDetach();
    return detached;
  }

  // 不在背包里时也返回自己，这时不调用 onDetach。
  detachAll(container: Bag): this {
    const { items } = container;
    for (const item of items) {
      if (item === this) {
        items.splice(items.indexOf(item), 1);
        this.onDetach();
        QuickSlot.refresh();
        return this;
      }
      if (item.isBag() && item.contains(this)) {
        return this.detachAll(item);
      }
    }
    return this;
  }

  onDetach(): void {}

  // 原版的 item instanceof Bag，由 Bag 覆盖。
  isBag(): this is Bag {
    return false;
  }

  // 原版按父类判断，这里由九个大类的父类各自覆盖。
  category(): ItemCategory {
    return ItemCategory.MISC;
  }

  level(): number {
    return this.levelValue;
  }

  // 原版的 level(int)。只改等级，不改耐久和诅咒。
  setLevel(value: number): void {
    this.levelValue = value;
  }

  effectiveLevel(): number {
    return this.isBroken() ? 0 : this.levelValue;
  }

  upgrade(): this {
    this.cursed = false;
    this.cursedKnown = true;

    this.levelValue += 1;
    this.fix();

    return this;
  }

  // 原版的 upgrade(int)。
  upgradeBy(n: number): this {
    for (let i = 0; i < n; i += 1) {
      this.upgrade();
    }
    return this;
  }

  degrade(): this {
    this.levelValue -= 1;
    this.fix();

    return this;
  }

  // 原版的 degrade(int)。
  degradeBy(n: number): this {
    for (let i = 0; i < n; i += 1) {
      this.degrade();
    }
    return this;
  }

  use(): void {
    if (this.levelValue <= 0 || this.isBroken()) {
      return;
    }

    const threshold = Math.trunc(this.maxDurability() * DURABILITY_WARNING_LEVEL);
    const before = this.durabilityValue;
    this.durabilityValue -= 1;
    if (before >= threshold && threshold > this.durabilityValue && this.levelKnown) {
      GLog.w(() => t('Item.goingToBreak', { item: this.name() }));
    }

    if (this.isBroken()) {
      this.getBroken();
      if (this.levelKnown) {
        GLog.n(() => t('Item.broken', { item: this.name() }));
        Dungeon.hero.interrupt();

        const at = { char: Dungeon.hero.sprite.ref, part: 'above' } as const;
        const shape = this.degradationKind();
        if (shape !== null) {
          notify({ kind: 'broken', at, shape });
        }
        notify({ kind: 'sound', name: Assets.SND_DEGRADE });
      }
    }
  }

  // 损坏时放哪种特效，null 表示不放。由武器、护甲、戒指、法杖覆盖。
  protected degradationKind(): DegradationKind | null {
    return null;
  }

  isBroken(): boolean {
    return this.durabilityValue <= 0;
  }

  getBroken(): void {}

  fix(): void {
    this.durabilityValue = this.maxDurability();
  }

  polish(): void {
    if (this.durabilityValue < this.maxDurability()) {
      this.durabilityValue += 1;
    }
  }

  durability(): number {
    return this.durabilityValue;
  }

  // 原版的 maxDurability(int)，子类覆盖这一个。
  maxDurabilityAt(_lvl: number): number {
    return 1;
  }

  maxDurability(): number {
    return this.maxDurabilityAt(this.levelValue);
  }

  visiblyUpgraded(): number {
    return this.levelKnown ? this.levelValue : 0;
  }

  visiblyCursed(): boolean {
    return this.cursed && this.cursedKnown;
  }

  visiblyBroken(): boolean {
    return this.levelKnown && this.isBroken();
  }

  isUpgradable(): boolean {
    return true;
  }

  isIdentified(): boolean {
    return this.levelKnown && this.cursedKnown;
  }

  isEquipped(_hero: Hero): boolean {
    return false;
  }

  identify(): this {
    this.levelKnown = true;
    this.cursedKnown = true;

    return this;
  }

  static evoke(hero: Hero): void {
    hero.sprite.burst('evoke', 5);
  }

  toString(): string {
    const name = this.name();
    return keepSuffixLtr(this.withSuffix(name), name);
  }

  private withSuffix(name: string): string {
    if (this.levelKnown && this.levelValue !== 0) {
      return this.quantityValue > 1
        ? Utils.format(TXT_TO_STRING_LVL_X, name, this.levelValue, this.quantityValue)
        : Utils.format(TXT_TO_STRING_LVL, name, this.levelValue);
    }
    return this.quantityValue > 1
      ? Utils.format(TXT_TO_STRING_X, name, this.quantityValue)
      : Utils.format(TXT_TO_STRING, name);
  }

  // 没鉴定的物品会覆盖成外观。
  name(): string {
    return this.nameValue;
  }

  trueName(): string {
    return this.nameValue;
  }

  image(): number {
    return this.imageValue;
  }

  glowing(): Glowing | null {
    return null;
  }

  // 事件里要的外观数据。
  look(): ItemLook {
    return { image: this.image(), glowing: this.glowing() };
  }

  info(): string {
    return this.desc();
  }

  desc(): string {
    return '';
  }

  quantity(): number {
    return this.quantityValue;
  }

  // 原版的 quantity(int)。
  setQuantity(value: number): void {
    this.quantityValue = value;
  }

  // 整堆的价格，0 表示卖不掉。
  price(): number {
    return 0;
  }

  considerState(basePrice: number): number {
    let price = basePrice;
    if (this.cursed && this.cursedKnown) {
      price = Math.trunc(price / 2);
    }
    if (this.levelKnown) {
      if (this.levelValue > 0) {
        price *= this.levelValue + 1;
        if (this.isBroken()) {
          price = Math.trunc(price / 2);
        }
      } else if (this.levelValue < 0) {
        price = Math.trunc(price / (1 - this.levelValue));
      }
    }
    return price < 1 ? 1 : price;
  }

  // 数量是 0 的物品，快捷栏里的物品用完以后用它显示。
  static virtual<T extends Item>(cl: ItemClass<T>): T {
    const item = new cl();
    item.quantityValue = 0;
    return item;
  }

  random(): this {
    return this;
  }

  status(): string | null {
    return this.quantityValue === 1 ? null : String(this.quantityValue);
  }

  updateQuickslot(): void {
    const value: unknown = this.stackable ? this.constructor : this;
    if (QuickSlot.primaryValue === value || QuickSlot.secondaryValue === value) {
      QuickSlot.refresh();
    }
  }

  storeInBundle(bundle: Bundle): void {
    bundle.put(QUANTITY, this.quantityValue);
    bundle.put(LEVEL, this.levelValue);
    bundle.put(LEVEL_KNOWN, this.levelKnown);
    bundle.put(CURSED, this.cursed);
    bundle.put(CURSED_KNOWN, this.cursedKnown);
    if (this.isUpgradable()) {
      bundle.put(DURABILITY, this.durabilityValue);
    }
    QuickSlot.saveItem(bundle, this);
  }

  restoreFromBundle(bundle: Bundle): void {
    this.quantityValue = bundle.getInt(QUANTITY);
    this.levelKnown = bundle.getBoolean(LEVEL_KNOWN);
    this.cursedKnown = bundle.getBoolean(CURSED_KNOWN);

    // 逐级升上去，子类靠它重新算出跟着等级变的数值。升级会清掉诅咒、补满耐久，所以那两样在后面读。
    const level = bundle.getInt(LEVEL);
    if (level > 0) {
      this.upgradeBy(level);
    } else if (level < 0) {
      this.degradeBy(-level);
    }

    this.cursed = bundle.getBoolean(CURSED);

    if (this.isUpgradable()) {
      this.durabilityValue = bundle.getInt(DURABILITY);
    }

    QuickSlot.restoreItem(bundle, this);
  }

  // 投掷要花的时间。MissileWeapon 的版本会去掉狙击标记，每次投掷只能调用一次。
  protected throwDelay(_user: Hero, _enemy: Char | null): number {
    return Item.TIME_TO_THROW;
  }

  cast(user: Hero, dst: number): void {
    const cell = Ballistica.cast(user.pos, dst, false, true);
    user.sprite.zap(cell);
    user.busy();

    notify({ kind: 'sound', name: Assets.SND_MISS, volume: 0.6, rate: 1.5 });

    const enemy = Actor.findChar(cell);
    QuickSlot.target(enemy);

    // 发飞行事件之前算好，飞到时情况可能已经变了。
    const delay = this.throwDelay(user, enemy);

    const from = user.pos;
    const wait = waitFor(() => {
      present(this.detach(user.belongings.backpack), '投掷的物品').onThrow(cell);
      user.spendAndNext(delay);
    });
    notify({ kind: 'missile', from, to: cell, look: this.look(), wait });
  }
}

onReset(() => {
  Item.curUserOrNull = null;
  Item.curItemOrNull = null;
});
