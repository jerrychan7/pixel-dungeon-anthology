// 对应 [ClassArmor.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/ClassArmor.java#ClassArmor,TXT_LOW_HEALTH,TXT_NOT_EQUIPPED,DR,upgrade,ARMOR_STR,ARMOR_DR,storeInBundle,restoreFromBundle,actions,execute,special,doSpecial,isUpgradable,isIdentified,price,desc)。

import type { Hero } from '@logic/actors/hero/Hero';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { Bundle } from '@logic/Bundlable';
import { GLog } from '@logic/GLog';
import { Armor } from '@logic/items/armor/Armor';
import { Item } from '@logic/items/Item';
import { onReset } from '@logic/reset';
import { NotRegisteredError } from '@shared/NotRegisteredError';

const TXT_LOW_HEALTH = 'Your health is too low!';
const TXT_NOT_EQUIPPED = 'You need to be wearing this armor to use its special power!';

const ARMOR_STR = 'STR';
const ARMOR_DR = 'DR';

type ClassArmors = Readonly<Record<HeroClass, new () => ClassArmor>>;

let classArmors: ClassArmors | null = null;

onReset(() => {
  classArmors = null;
});

export abstract class ClassArmor extends Armor {
  // 原版的字段 DR，和方法 DR() 同名所以改名。
  private DRValue = 0;

  override levelKnown = true;
  override cursedKnown = true;
  // 这时子类的字段还没有赋值，所以子类的 special() 只能返回常量。
  override defaultAction: string | null = this.special();

  constructor() {
    super(6);
  }

  // 启动时登记一次。
  static register(classes: ClassArmors): void {
    classArmors = classes;
  }

  static upgrade(owner: Hero, armor: Armor): ClassArmor {
    if (classArmors === null) {
      throw new NotRegisteredError('ClassArmor.upgrade：还没有登记职业护甲。');
    }
    const classArmor = new classArmors[owner.heroClass]();

    classArmor.STR = armor.STR;
    classArmor.DRValue = armor.DR();

    classArmor.inscribeWith(armor.glyph);

    return classArmor;
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(ARMOR_STR, this.STR);
    bundle.put(ARMOR_DR, this.DRValue);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.STR = bundle.getInt(ARMOR_STR);
    this.DRValue = bundle.getInt(ARMOR_DR);
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    if (hero.HP >= 3 && this.isEquipped(hero)) {
      actions.push(this.special());
    }
    return actions;
  }

  override execute(hero: Hero, action: string): void {
    if (action !== this.special()) {
      super.execute(hero, action);
      return;
    }

    if (hero.HP < 3) {
      GLog.w(TXT_LOW_HEALTH);
    } else if (!this.isEquipped(hero)) {
      GLog.w(TXT_NOT_EQUIPPED);
    } else {
      Item.curUser = hero;
      this.doSpecial();
    }
  }

  // 特殊技能的动作名。
  abstract special(): string;
  abstract doSpecial(): void;

  override DR(): number {
    return this.DRValue;
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  override price(): number {
    return 0;
  }

  override desc(): string {
    return 'The thing looks awesome!';
  }
}
