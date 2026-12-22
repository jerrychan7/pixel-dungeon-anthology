// 对应 [Paralysis.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Paralysis.java#Paralysis,TXT_STUNNING,YELLOW,proc,glowing,name)。

import type { Char } from '@logic/actors/Char';
import type { Glowing } from '@logic/items/Item';
import type { Weapon } from '@logic/items/weapon/Weapon';
import { Buff } from '@logic/actors/buffs/Buff';
import { Paralysis as ParalysisBuff } from '@logic/actors/buffs/Paralysis';
import { Enchantment } from '@logic/items/weapon/Weapon';
import { Random } from '@logic/outside';
import { Utils } from '@shared/Utils';

const TXT_STUNNING = 'stunning %s';

const YELLOW: Glowing = { color: 0xccaa44, period: 1 };

export class Paralysis extends Enchantment {
  override proc(weapon: Weapon, _attacker: Char, defender: Char, _damage: number): boolean {
    const level = Math.max(0, weapon.effectiveLevel());

    if (Random.Int(level + 8) >= 7) {
      Buff.prolong(defender, ParalysisBuff, Random.Float(1, 1.5 + level));

      return true;
    }
    return false;
  }

  override name(weaponName: string): string {
    return Utils.format(TXT_STUNNING, weaponName);
  }

  override glowing(): Glowing {
    return YELLOW;
  }
}
