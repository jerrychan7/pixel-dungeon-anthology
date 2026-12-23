// 对应 [MissileWeapon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/missiles/MissileWeapon.java#MissileWeapon,TXT_MISSILES,TXT_YES,TXT_NO,TXT_R_U_SURE,actions,onThrow,miss,proc,doEquip,random,isUpgradable,isIdentified,info)。
// 对应 [Item.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Item.java#cast:554-567) 里投掷武器的那一段：这里的 throwDelay。

import type { Char } from '@logic/actors/Char';
import type { Hero } from '@logic/actors/hero/Hero';
import { Actor } from '@logic/actors/Actor';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { classOf } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { askOptions } from '@logic/items/ask-options';
import { EquipableItem } from '@logic/items/EquipableItem';
import { Item } from '@logic/items/Item';
import { Weapon } from '@logic/items/weapon/Weapon';

const TXT_MISSILES = 'Missile weapon';
const TXT_YES = "Yes, I know what I'm doing";
const TXT_NO = 'No, I changed my mind';
const TXT_R_U_SURE = 'Do you really want to equip it as a melee weapon?';

export abstract class MissileWeapon extends Weapon {
  override stackable = true;
  override levelKnown = true;
  override defaultAction: string | null = Item.AC_THROW;

  override isMissile(): boolean {
    return true;
  }

  override actions(hero: Hero): string[] {
    const actions = super.actions(hero);
    if (hero.heroClass !== HeroClass.HUNTRESS && hero.heroClass !== HeroClass.ROGUE) {
      return actions.filter(
        (action) => action !== EquipableItem.AC_EQUIP && action !== EquipableItem.AC_UNEQUIP,
      );
    }
    return actions;
  }

  // 去掉狙击标记，所以每次投掷只能调用一次。
  protected override throwDelay(user: Hero, enemy: Char | null): number {
    let delay = super.throwDelay(user, enemy) * this.speedFactor(user);
    if (enemy !== null) {
      const mark = user.buff(classOf('SnipersMark'));
      if (mark !== null) {
        if (mark.object === enemy.id()) {
          delay *= 0.5;
        }
        user.remove(mark);
      }
    }
    return delay;
  }

  override onThrow(cell: number): void {
    const enemy = Actor.findChar(cell);
    if (enemy === null || enemy === Item.curUser) {
      super.onThrow(cell);
    } else if (!Item.curUser.shoot(enemy, this)) {
      this.miss(cell);
    }
  }

  protected miss(cell: number): void {
    super.onThrow(cell);
  }

  override proc(attacker: Char, defender: Char, damage: number): void {
    super.proc(attacker, defender, damage);

    if (!attacker.isHero()) {
      throw new TypeError('只有英雄能用投掷武器攻击。');
    }
    // 当成近战武器用时，每打中一次用掉一件。
    if (attacker.rangedWeapon === null && this.stackable) {
      if (this.quantityValue === 1) {
        this.doUnequip(attacker, false, false);
      } else {
        this.detach(null);
      }
    }
  }

  // 总是返回 false：玩家确认以后才真正装备。
  override doEquip(hero: Hero): boolean {
    askOptions({ title: TXT_MISSILES, text: TXT_R_U_SURE, options: [TXT_YES, TXT_NO] }, (index) => {
      if (index === 0) {
        super.doEquip(hero);
      }
    });

    return false;
  }

  override random(): this {
    return this;
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  override info(): string {
    const min = this.min();
    const max = this.max();
    let info =
      this.desc() +
      `\n\nAverage damage of this weapon equals to ${min + Math.trunc((max - min) / 2)} points per hit. `;

    if (Dungeon.hero.belongings.backpack.items.includes(this)) {
      if (this.STR > Dungeon.hero.STR()) {
        info +=
          'Because of your inadequate strength the accuracy and speed ' +
          `of your attack with this ${this.nameValue} is decreased.`;
      }
      if (this.STR < Dungeon.hero.STR()) {
        info +=
          'Because of your excess strength the damage ' +
          `of your attack with this ${this.nameValue} is increased.`;
      }
    }

    if (this.isEquipped(Dungeon.hero)) {
      info += `\n\nYou hold the ${this.nameValue} at the ready.`;
    }

    return info;
  }
}
