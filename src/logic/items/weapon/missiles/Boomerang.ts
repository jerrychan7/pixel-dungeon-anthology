// 对应 [Boomerang.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/Boomerang.java#Boomerang,min,max,isUpgradable,upgrade,maxDurability,proc,miss,circleBack,throwEquiped,cast,desc)。
// 原版的 upgrade(boolean) 在这里叫 upgradeWithEnchantment，maxDurability(int) 叫 maxDurabilityAt。

import type { Char } from '@logic/actors/Char';
import type { Hero } from '@logic/actors/hero/Hero';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Dungeon } from '@logic/Dungeon';
import { Item } from '@logic/items/Item';
import { KindOfWeapon } from '@logic/items/KindOfWeapon';
import { MissileWeapon } from '@logic/items/weapon/missiles/MissileWeapon';
import { notify } from '@logic/outside';
import { t } from '@logic/items/weapon/missiles/i18n';

const NAME = () => t('Boomerang.name');

export class Boomerang extends MissileWeapon {
  // 扔出去的时候是不是装备着，决定飞回来放进武器格还是背包。
  private throwEquiped = false;

  constructor() {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.BOOMERANG;

    this.STR = 10;

    this.stackable = false;
  }

  override min(): number {
    return this.isBroken() ? 1 : 1 + this.level();
  }

  override max(): number {
    return this.isBroken() ? 4 : 4 + 2 * this.level();
  }

  override isUpgradable(): boolean {
    return true;
  }

  override upgrade(): this {
    return this.upgradeWithEnchantment(false);
  }

  override upgradeWithEnchantment(enchant: boolean): this {
    super.upgradeWithEnchantment(enchant);

    this.updateQuickslot();

    return this;
  }

  override maxDurabilityAt(lvl: number): number {
    return 8 * (lvl < 16 ? 16 - lvl : 1);
  }

  override proc(attacker: Char, defender: Char, damage: number): void {
    super.proc(attacker, defender, damage);
    if (attacker.isHero() && attacker.rangedWeapon === this) {
      this.circleBack(defender.pos, attacker);
    }
  }

  protected override miss(cell: number): void {
    this.circleBack(cell, Item.curUser);
  }

  // 只放飞回来的动画，不等它放完，物品马上归还。
  private circleBack(from: number, owner: Hero): void {
    const look = { image: Item.curItem.image(), glowing: Item.curItem.glowing() };
    notify({ kind: 'missile', from, to: Item.curUser.pos, look });

    if (this.throwEquiped) {
      owner.belongings.weapon = this;
      // 抵消扔出去之前卸下它花掉的时间。
      owner.spend(-KindOfWeapon.TIME_TO_EQUIP);
    } else if (!this.collect(Item.curUser.belongings.backpack)) {
      Dungeon.level.drop(this, owner.pos).dropped();
    }
  }

  override cast(user: Hero, dst: number): void {
    this.throwEquiped = this.isEquipped(user);
    super.cast(user, dst);
  }

  override desc(): string {
    return t('Boomerang.info');
  }
}
