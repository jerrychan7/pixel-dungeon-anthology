// 对应 [EquipableItem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/EquipableItem.java#EquipableItem) 的全部成员。doUnequip 的两个重载合成一个，第三个参数默认是 true。

import type { Hero } from '@logic/actors/hero/Hero';
import { Assets } from '@content/Assets';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { notify } from '@logic/outside';

const TXT_UNEQUIP_CURSED = "You can't remove cursed %s!";

export abstract class EquipableItem extends Item {
  static readonly AC_EQUIP: string = 'EQUIP';
  static readonly AC_UNEQUIP: string = 'UNEQUIP';

  override execute(hero: Hero, action: string): void {
    if (action === EquipableItem.AC_EQUIP) {
      this.doEquip(hero);
    } else if (action === EquipableItem.AC_UNEQUIP) {
      this.doUnequip(hero, true);
    } else {
      super.execute(hero, action);
    }
  }

  override doDrop(hero: Hero): void {
    if (!this.isEquipped(hero) || this.doUnequip(hero, false, false)) {
      super.doDrop(hero);
    }
  }

  override cast(user: Hero, dst: number): void {
    // 只剩一个时先脱下，脱不下来就不投。
    if (this.isEquipped(user) && this.quantityValue === 1 && !this.doUnequip(user, false, false)) {
      return;
    }

    super.cast(user, dst);
  }

  protected static equipCursed(hero: Hero): void {
    hero.sprite.burst('shadowCurse', 6);
    notify({ kind: 'sound', name: Assets.SND_CURSED });
  }

  protected time2equip(_hero: Hero): number {
    return 1;
  }

  // 返回有没有当场穿上。要先问玩家的返回假，答应以后再穿。
  abstract doEquip(hero: Hero): boolean;

  // 只管诅咒、时间和放回背包，不清空身上的位置，那由子类在成功以后做。
  // single 是真时花完时间就轮到别人，后面还有别的动作时传 false。子类覆盖时要写同样的默认值。
  doUnequip(hero: Hero, collect: boolean, single = true): boolean {
    if (this.cursed) {
      GLog.w(TXT_UNEQUIP_CURSED, this.name());
      return false;
    }

    if (single) {
      hero.spendAndNext(this.time2equip(hero));
    } else {
      hero.spend(this.time2equip(hero));
    }

    if (collect && !this.collect(hero.belongings.backpack)) {
      Dungeon.level.drop(this, hero.pos);
    }

    return true;
  }
}
