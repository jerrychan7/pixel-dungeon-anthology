// 对应 [Potion.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/Potion.java#Potion,AC_DRINK,TXT_HARMFUL,TXT_BENEFICIAL,TXT_YES,TXT_NO,TXT_R_U_SURE_DRINK,TXT_R_U_SURE_THROW,TIME_TO_DRINK,potions,handler,color,initColors,save,restore,actions,execute,doThrow,drink,onThrow,apply,shatter,isKnown,setKnown,identify,name,info,isIdentified,isUpgradable,getKnown,getUnknown,allKnown,splash,price)。
// 原版的外观名字和图两张表在 src/content/item-looks.ts，参加分配的类由 register 收下。

import { t } from '@logic/items/potions/i18n';
import type { Hero } from '@logic/actors/hero/Hero';
import type { Bundle } from '@logic/Bundlable';
import { Assets } from '@content/Assets';
import { potionLooks, type PotionColor } from '@content/item-looks';
import { ItemCategory } from '@content/ItemCategory';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { askOptions } from '@logic/items/ask-options';
import { Item } from '@logic/items/Item';
import { ItemStatusHandler } from '@logic/items/ItemStatusHandler';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { notify } from '@logic/outside';
import { onReset } from '@logic/reset';
import { at, present } from '@shared/at';
import { NotRegisteredError } from '@shared/NotRegisteredError';

// 外观标识存进存档，不能改。读档时用它核对。
function isPotionColor(label: string): label is PotionColor {
  return potionLooks.some((look) => look.label === label);
}

const TIME_TO_DRINK = 1;

type PotionClass = new () => Potion;

// 参加外观分配的类，次序照原版的表。
let classes: readonly PotionClass[] | null = null;
let handlerOrNull: ItemStatusHandler<Potion> | null = null;

onReset(() => {
  classes = null;
  handlerOrNull = null;
});

function handler(): ItemStatusHandler<Potion> {
  return present(handlerOrNull, '药水的外观还没有分配，handler');
}

function newHandler(bundle: Bundle | null): ItemStatusHandler<Potion> {
  if (classes === null) {
    throw new NotRegisteredError('Potion：还没有登记药水的类。');
  }
  return new ItemStatusHandler<Potion>(
    classes,
    potionLooks.map(({ label }) => label),
    potionLooks.map(({ image }) => image),
    bundle,
  );
}

export abstract class Potion extends Item {
  static readonly AC_DRINK = 'DRINK';

  private readonly appearance: PotionColor;

  override stackable = true;
  override defaultAction: string | null = Potion.AC_DRINK;

  // 启动时登记一次，次序照原版的表。
  static register(all: readonly PotionClass[]): void {
    if (all.length !== potionLooks.length) {
      throw new NotRegisteredError(
        `Potion.register：要登记 ${potionLooks.length} 种，收到 ${all.length} 种。`,
      );
    }
    classes = all;
  }

  static initColors(): void {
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
    const label = handler().label(this);
    if (!isPotionColor(label)) {
      throw new RangeError(`Potion：没有「${label}」这种外观。`);
    }
    this.appearance = label;
  }

  override category(): ItemCategory {
    return ItemCategory.POTION;
  }

  // 代替原版 execute 里对液火、毒气、麻痹三种的 instanceof，由它们覆盖。
  protected isHarmful(): boolean {
    return false;
  }

  // 代替原版 doThrow 里对七种有益药水的 instanceof，由它们覆盖。
  protected isBeneficial(): boolean {
    return false;
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    actions.push(Potion.AC_DRINK);
    return actions;
  }

  override execute(hero: Hero, action: string): void {
    if (action === Potion.AC_DRINK) {
      if (this.isKnown() && this.isHarmful()) {
        askOptions(
          {
            title: t('Potion.harmfulTitle'),
            text: t('Potion.sureDrink'),
            options: [t('Potion.yes'), t('Potion.no')],
          },
          (index) => {
            if (index === 0) {
              this.drink(hero);
            }
          },
        );
      } else {
        this.drink(hero);
      }
    } else {
      super.execute(hero, action);
    }
  }

  override doThrow(hero: Hero): void {
    if (this.isKnown() && this.isBeneficial()) {
      askOptions(
        {
          title: t('Potion.beneficialTitle'),
          text: t('Potion.sureThrow'),
          options: [t('Potion.yes'), t('Potion.no')],
        },
        (index) => {
          if (index === 0) {
            super.doThrow(hero);
          }
        },
      );
    } else {
      super.doThrow(hero);
    }
  }

  // 效果在动作之前就生效；动作放完以后，英雄才结束回合。
  protected drink(hero: Hero): void {
    this.detach(hero.belongings.backpack);

    hero.spend(TIME_TO_DRINK);
    hero.busy();
    this.onThrow(hero.pos);

    notify({ kind: 'sound', name: Assets.SND_DRINK });

    hero.sprite.operate(hero.pos);
  }

  override onThrow(cell: number): void {
    if (Dungeon.hero.pos === cell) {
      this.apply(Dungeon.hero);
    } else if (at(Dungeon.level.map, cell) === Terrain.WELL || at(LevelGrid.pit, cell)) {
      super.onThrow(cell);
    } else {
      this.shatter(cell);
    }
  }

  protected apply(hero: Hero): void {
    this.shatter(hero.pos);
  }

  shatter(cell: number): void {
    if (at(Dungeon.visible, cell)) {
      GLog.i(() => t('Potion.shatter', { color: this.color() }));
      notify({ kind: 'sound', name: Assets.SND_SHATTER });
      this.splash(cell);
    }
  }

  isKnown(): boolean {
    return handler().isKnown(this);
  }

  setKnown(): void {
    if (!this.isKnown()) {
      handler().know(this);
    }

    Badges.validateAllPotionsIdentified();
  }

  // 照原版不调用父类，所以不会设 levelKnown 和 cursedKnown。
  override identify(): this {
    this.setKnown();
    return this;
  }

  // 当前语言的颜色名。
  protected color(): string {
    return t(`Potion.colors.${this.appearance}`);
  }

  override name(): string {
    return this.isKnown() ? this.trueName() : t('Potion.unknownName', { color: this.color() });
  }

  override info(): string {
    return this.isKnown() ? this.desc() : t('Potion.unknownInfo', { color: this.color() });
  }

  override isIdentified(): boolean {
    return this.isKnown();
  }

  override isUpgradable(): boolean {
    return false;
  }

  // 全部种类，按登记的次序。图鉴按这个次序排。
  static allClasses(): readonly PotionClass[] {
    return present(classes, 'Potion 还没有登记');
  }

  static getKnown(): ReadonlySet<PotionClass> {
    return handler().known();
  }

  static getUnknown(): ReadonlySet<PotionClass> {
    return handler().unknown();
  }

  static allKnown(): boolean {
    return handler().known().size === potionLooks.length;
  }

  // 颜色从物品的图上取，由画面做。
  protected splash(cell: number): void {
    notify({
      kind: 'splash',
      at: { cell, part: 'center' },
      count: 5,
      color: { itemImage: this.imageValue },
    });
  }

  override price(): number {
    return 20 * this.quantityValue;
  }
}
