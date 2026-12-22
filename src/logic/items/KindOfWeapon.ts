// 对应 [KindOfWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/KindOfWeapon.java#KindOfWeapon,TXT_EQUIP_CURSED,TIME_TO_EQUIP,actions,isEquipped,doEquip,doUnequip,activate,min,max,damageRoll,acuracyFactor,speedFactor,proc)。

import type { Char } from '@logic/actors/Char';
import type { Hero } from '@logic/actors/hero/Hero';
import { GLog } from '@logic/GLog';
import { EquipableItem } from '@logic/items/EquipableItem';
import { Random } from '@logic/outside';
import { QuickSlot } from '@logic/QuickSlot';

const TXT_EQUIP_CURSED = 'you wince as your grip involuntarily tightens around your %s';

export abstract class KindOfWeapon extends EquipableItem {
  protected static readonly TIME_TO_EQUIP = 1;

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    actions.push(this.isEquipped(hero) ? EquipableItem.AC_UNEQUIP : EquipableItem.AC_EQUIP);
    return actions;
  }

  override isEquipped(hero: Hero): boolean {
    return hero.belongings.weapon === this;
  }

  override doEquip(hero: Hero): boolean {
    this.detachAll(hero.belongings.backpack);

    if (hero.belongings.weapon === null || hero.belongings.weapon.doUnequip(hero, true)) {
      hero.belongings.weapon = this;
      this.activate(hero);

      QuickSlot.refresh();

      this.cursedKnown = true;
      if (this.cursed) {
        EquipableItem.equipCursed(hero);
        GLog.n(TXT_EQUIP_CURSED, this.name());
      }

      hero.spendAndNext(KindOfWeapon.TIME_TO_EQUIP);
      return true;
    }

    this.collect(hero.belongings.backpack);
    return false;
  }

  override doUnequip(hero: Hero, collect: boolean, single = true): boolean {
    if (super.doUnequip(hero, collect, single)) {
      hero.belongings.weapon = null;
      return true;
    }
    return false;
  }

  activate(_hero: Hero): void {
    // 默认什么也不做，法杖覆盖它来开始充能。
  }

  abstract min(): number;
  abstract max(): number;

  damageRoll(_owner: Hero): number {
    return Random.NormalIntRange(this.min(), this.max());
  }

  acuracyFactor(_hero: Hero): number {
    return 1;
  }

  speedFactor(_hero: Hero): number {
    return 1;
  }

  proc(_attacker: Char, _defender: Char, _damage: number): void {
    // 默认什么也不做。
  }
}
