// 对应 [Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Poison.java#Poison,TXT_VENOMOUS,PURPLE,proc,glowing,name)。

import type { Char } from '@logic/actors/Char';
import type { Glowing } from '@logic/items/Item';
import type { Weapon } from '@logic/items/weapon/Weapon';
import { Buff } from '@logic/actors/buffs/Buff';
import { Poison as PoisonBuff } from '@logic/actors/buffs/Poison';
import { Enchantment } from '@logic/items/weapon/Weapon';
import { Random } from '@logic/outside';
import { Utils } from '@shared/Utils';

const TXT_VENOMOUS = 'venomous %s';

const PURPLE: Glowing = { color: 0x4400aa, period: 1 };

export class Poison extends Enchantment {
  override proc(weapon: Weapon, _attacker: Char, defender: Char, _damage: number): boolean {
    const level = Math.max(0, weapon.effectiveLevel());

    if (Random.Int(level + 3) >= 2) {
      Buff.affect(defender, PoisonBuff).set(PoisonBuff.durationFactor(defender) * (level + 1));

      return true;
    }
    return false;
  }

  override name(weaponName: string): string {
    return Utils.format(TXT_VENOMOUS, weaponName);
  }

  override glowing(): Glowing {
    return PURPLE;
  }
}
