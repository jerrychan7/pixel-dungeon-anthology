// 对应 [Luck.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Luck.java#Luck,TXT_LUCKY,GREEN,proc,glowing,name)。

import type { Char } from '@logic/actors/Char';
import type { Glowing } from '@logic/items/Item';
import type { Weapon } from '@logic/items/weapon/Weapon';
import { Enchantment } from '@logic/items/weapon/Weapon';
import { Utils } from '@shared/Utils';

const TXT_LUCKY = 'lucky %s';

const GREEN: Glowing = { color: 0x00ff00, period: 1 };

export class Luck extends Enchantment {
  override proc(weapon: Weapon, attacker: Char, defender: Char, damage: number): boolean {
    const level = Math.max(0, weapon.effectiveLevel());

    let dmg = damage;
    for (let i = 1; i <= level + 1; i += 1) {
      dmg = Math.max(dmg, attacker.damageRoll() - i);
    }

    if (dmg > damage) {
      defender.damage(dmg - damage, this);
      return true;
    }
    return false;
  }

  override name(weaponName: string): string {
    return Utils.format(TXT_LUCKY, weaponName);
  }

  override glowing(): Glowing {
    return GREEN;
  }
}
