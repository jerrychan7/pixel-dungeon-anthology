// 对应 [Instability.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Instability.java#Instability,TXT_UNSTABLE,proc,name)。

import type { Char } from '@logic/actors/Char';
import type { Weapon } from '@logic/items/weapon/Weapon';
import { Enchantment } from '@logic/items/weapon/Weapon';
import { Utils } from '@shared/Utils';

const TXT_UNSTABLE = 'unstable %s';

export class Instability extends Enchantment {
  override proc(weapon: Weapon, attacker: Char, defender: Char, damage: number): boolean {
    return Enchantment.random().proc(weapon, attacker, defender, damage);
  }

  override name(weaponName: string): string {
    return Utils.format(TXT_UNSTABLE, weaponName);
  }
}
