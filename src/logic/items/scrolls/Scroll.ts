// 对应 [Scroll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/Scroll.java#Scroll,TXT_BLINDED,AC_READ,TIME_TO_READ,scrolls,handler,rune,initLabels,save,restore,actions,execute,doRead,readAnimation,isKnown,setKnown,identify,name,info,isUpgradable,isIdentified,getKnown,getUnknown,allKnown,price)。
// 原版的外观名字和图两张表在 src/content/item-looks.ts，参加分配的类由 register 收下。

import type { Hero } from '@logic/actors/hero/Hero';
import type { Bundle } from '@logic/Bundlable';
import { scrollLooks } from '@content/item-looks';
import { ItemCategory } from '@content/ItemCategory';
import { Badges } from '@logic/Badges';
import { classOf } from '@logic/classes';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { ItemStatusHandler } from '@logic/items/ItemStatusHandler';
import { onReset } from '@logic/reset';
import { present } from '@shared/at';
import { NotRegisteredError } from '@shared/NotRegisteredError';

const TXT_BLINDED = "You can't read a scroll while blinded";

type ScrollClass = new () => Scroll;

// 参加外观分配的类，次序照原版的表。
let classes: readonly ScrollClass[] | null = null;
let handlerOrNull: ItemStatusHandler<Scroll> | null = null;

onReset(() => {
  classes = null;
  handlerOrNull = null;
});

function handler(): ItemStatusHandler<Scroll> {
  return present(handlerOrNull, '卷轴的外观还没有分配，handler');
}

function newHandler(bundle: Bundle | null): ItemStatusHandler<Scroll> {
  if (classes === null) {
    throw new NotRegisteredError('Scroll：还没有登记卷轴的类。');
  }
  return new ItemStatusHandler<Scroll>(
    classes,
    scrollLooks.map(({ label }) => label),
    scrollLooks.map(({ image }) => image),
    bundle,
  );
}

export abstract class Scroll extends Item {
  static readonly AC_READ = 'READ';

  protected static readonly TIME_TO_READ = 1;

  private readonly rune: string;

  override stackable = true;
  override defaultAction: string | null = Scroll.AC_READ;

  // 启动时登记一次，次序照原版的表。
  static register(all: readonly ScrollClass[]): void {
    if (all.length !== scrollLooks.length) {
      throw new NotRegisteredError(
        `Scroll.register：要登记 ${scrollLooks.length} 种，收到 ${all.length} 种。`,
      );
    }
    classes = all;
  }

  static initLabels(): void {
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
    this.imageValue = handler().image(this);
    this.rune = handler().label(this);
  }

  override category(): ItemCategory {
    return ItemCategory.SCROLL;
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    actions.push(Scroll.AC_READ);
    return actions;
  }

  override execute(hero: Hero, action: string): void {
    if (action === Scroll.AC_READ) {
      if (hero.buff(classOf('Blindness')) === null) {
        Item.curUser = hero;
        // 一叠多于一张时，取出来的是新造的一张，和 this 不是同一个对象。
        Item.curItem = present(this.detach(hero.belongings.backpack), '要读的卷轴');
        this.doRead();
      } else {
        GLog.w(TXT_BLINDED);
      }
    } else {
      super.execute(hero, action);
    }
  }

  protected abstract doRead(): void;

  // 动作放完以后，英雄才结束回合。
  protected readAnimation(): void {
    Item.curUser.spend(Scroll.TIME_TO_READ);
    Item.curUser.busy();
    Item.curUser.sprite.read();
  }

  isKnown(): boolean {
    return handler().isKnown(this);
  }

  setKnown(): void {
    if (!this.isKnown()) {
      handler().know(this);
    }

    Badges.validateAllScrollsIdentified();
  }

  override identify(): this {
    this.setKnown();
    return super.identify();
  }

  override name(): string {
    return this.isKnown() ? this.nameValue : `scroll "${this.rune}"`;
  }

  override info(): string {
    return this.isKnown()
      ? this.desc()
      : 'This parchment is covered with indecipherable writing, and bears a title ' +
          `of rune ${this.rune}. Who knows what it will do when read aloud?`;
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return this.isKnown();
  }

  // 全部种类，按登记的次序。图鉴按这个次序排。
  static allClasses(): readonly ScrollClass[] {
    return present(classes, 'Scroll 还没有登记');
  }

  static getKnown(): ReadonlySet<ScrollClass> {
    return handler().known();
  }

  static getUnknown(): ReadonlySet<ScrollClass> {
    return handler().unknown();
  }

  static allKnown(): boolean {
    return handler().known().size === scrollLooks.length;
  }

  override price(): number {
    return 15 * this.quantityValue;
  }
}
