// 对应 [DewVial.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/DewVial.java#DewVial,MAX_VOLUME,AC_DRINK,TIME_TO_DRINK,TXT_VALUE,TXT_STATUS,TXT_AUTO_DRINK,TXT_COLLECTED,TXT_FULL,TXT_EMPTY,volume,VOLUME,storeInBundle,restoreFromBundle,actions,NUM,POW,execute,isUpgradable,isIdentified,isFull,collectDew,fill,autoDrink,WHITE,glowing,status,info,toString)。

import type { Hero } from '@logic/actors/hero/Hero';
import type { Bundle } from '@logic/Bundlable';
import type { Dewdrop } from '@logic/items/Dewdrop';
import type { Glowing } from '@logic/items/Item';
import { Assets } from '@content/Assets';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { notify } from '@logic/outside';
import { Utils } from '@shared/Utils';

const MAX_VOLUME = 10;

const AC_DRINK = 'DRINK';

const TIME_TO_DRINK = 1;

const TXT_VALUE = '%+dHP';
const TXT_STATUS = '%d/%d';

const TXT_AUTO_DRINK = 'The dew vial was emptied to heal your wounds.';
const TXT_COLLECTED = 'You collected a dewdrop into your dew vial.';
const TXT_FULL = 'Your dew vial is full!';
const TXT_EMPTY = 'Your dew vial is empty!';

const VOLUME = 'volume';

// 指数让满瓶正好对应生命上限，但幂的结果比 NUM 大一点，向上取整后会多 1。
const NUM = 20;
const POW = Math.log10(NUM);

const WHITE: Glowing = { color: 0xffffcc, period: 1 };

export class DewVial extends Item {
  private volume = 0;

  constructor() {
    super();
    this.nameValue = 'dew vial';
    this.imageValue = ItemSpriteSheet.VIAL;
    this.defaultAction = AC_DRINK;
    this.unique = true;
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(VOLUME, this.volume);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.volume = bundle.getInt(VOLUME);
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    if (this.volume > 0) {
      actions.push(AC_DRINK);
    }
    return actions;
  }

  // 从快捷栏执行时瓶子可以是空的。
  override execute(hero: Hero, action: string): void {
    if (action !== AC_DRINK) {
      super.execute(hero, action);
      return;
    }

    if (this.volume <= 0) {
      GLog.w(TXT_EMPTY);
      return;
    }

    const value = Math.ceil((Math.pow(this.volume, POW) / NUM) * hero.HT);
    const effect = Math.min(hero.HT - hero.HP, value);
    if (effect > 0) {
      hero.HP += effect;
      hero.sprite.burst('healing', this.volume > 5 ? 2 : 1);
      hero.sprite.showStatus('positive', TXT_VALUE, effect);
    }

    this.volume = 0;

    hero.spend(TIME_TO_DRINK);
    hero.busy();

    notify({ kind: 'sound', name: Assets.SND_DRINK });
    hero.sprite.operate(hero.pos);

    this.updateQuickslot();
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  isFull(): boolean {
    return this.volume >= MAX_VOLUME;
  }

  collectDew(dew: Dewdrop): void {
    GLog.i(TXT_COLLECTED);
    this.volume += dew.quantity();
    if (this.volume >= MAX_VOLUME) {
      this.volume = MAX_VOLUME;
      GLog.p(TXT_FULL);
    }

    this.updateQuickslot();
  }

  fill(): void {
    this.volume = MAX_VOLUME;
    this.updateQuickslot();
  }

  // 英雄死亡时最先调用，只喝满瓶。
  static autoDrink(hero: Hero): void {
    const vial = hero.belongings.getItem(DewVial);
    if (vial !== null && vial.isFull()) {
      vial.executeDefault(hero);
      hero.sprite.start('shaft', 0.2, 3);

      GLog.w(TXT_AUTO_DRINK);
    }
  }

  override glowing(): Glowing | null {
    return this.isFull() ? WHITE : null;
  }

  override status(): string {
    return Utils.format(TXT_STATUS, this.volume, MAX_VOLUME);
  }

  override info(): string {
    return (
      'You can store excess dew in this tiny vessel for drinking it later. ' +
      'If the vial is full, in a moment of deadly peril the dew will be ' +
      'consumed automatically.'
    );
  }

  override toString(): string {
    return `${super.toString()} (${this.status()})`;
  }
}
