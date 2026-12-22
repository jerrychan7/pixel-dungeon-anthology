// 对应 [Tempering.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Tempering.java#Tempering,TXT_TEMPERED,GRAY,proc,glowing,name)。

import type { Char } from '@logic/actors/Char';
import type { Glowing } from '@logic/items/Item';
import type { Weapon } from '@logic/items/weapon/Weapon';
import { Enchantment } from '@logic/items/weapon/Weapon';
import { Utils } from '@shared/Utils';

const TXT_TEMPERED = 'tempered %s';

const GRAY: Glowing = { color: 0xcc8888, period: 1 };

export class Tempering extends Enchantment {
  override proc(weapon: Weapon, _attacker: Char, _defender: Char, _damage: number): boolean {
    weapon.polish();
    return true;
  }

  override name(weaponName: string): string {
    return Utils.format(TXT_TEMPERED, weaponName);
  }

  override glowing(): Glowing {
    return GRAY;
  }
}
