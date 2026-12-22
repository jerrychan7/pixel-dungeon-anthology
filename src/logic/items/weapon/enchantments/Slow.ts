// 对应 [Slow.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Slow.java#Slow,TXT_CHILLING,BLUE,proc,glowing,name)。

import type { Char } from '@logic/actors/Char';
import type { Glowing } from '@logic/items/Item';
import type { Weapon } from '@logic/items/weapon/Weapon';
import { Buff } from '@logic/actors/buffs/Buff';
import { Slow as SlowBuff } from '@logic/actors/buffs/Slow';
import { Enchantment } from '@logic/items/weapon/Weapon';
import { Random } from '@logic/outside';
import { Utils } from '@shared/Utils';

const TXT_CHILLING = 'chilling %s';

const BLUE: Glowing = { color: 0x0044ff, period: 1 };

export class Slow extends Enchantment {
  override proc(weapon: Weapon, _attacker: Char, defender: Char, _damage: number): boolean {
    const level = Math.max(0, weapon.effectiveLevel());

    if (Random.Int(level + 4) >= 3) {
      Buff.prolong(defender, SlowBuff, Random.Float(1, 1.5 + level));

      return true;
    }
    return false;
  }

  override name(weaponName: string): string {
    return Utils.format(TXT_CHILLING, weaponName);
  }

  override glowing(): Glowing {
    return BLUE;
  }
}
