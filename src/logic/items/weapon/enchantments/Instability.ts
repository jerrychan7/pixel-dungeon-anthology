// 对应 [Instability.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Instability.java#Instability,TXT_UNSTABLE,proc,name)。

import type { Char } from '@logic/actors/Char';
import type { Weapon } from '@logic/items/weapon/Weapon';
import { Enchantment } from '@logic/items/weapon/Weapon';
import { t } from '@logic/items/weapon/enchantments/i18n';

export class Instability extends Enchantment {
  override proc(weapon: Weapon, attacker: Char, defender: Char, damage: number): boolean {
    return Enchantment.random().proc(weapon, attacker, defender, damage);
  }

  override name(weaponName: string): string {
    return t('Instability.name', { item: weaponName });
  }
}
