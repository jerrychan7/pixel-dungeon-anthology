// 对应 [Fire.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Fire.java#Fire,TXT_BLAZING,ORANGE,proc,glowing,name)。

import type { Char } from '@logic/actors/Char';
import type { Glowing } from '@logic/items/Item';
import type { Weapon } from '@logic/items/weapon/Weapon';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { Enchantment } from '@logic/items/weapon/Weapon';
import { Random } from '@logic/outside';
import { Utils } from '@shared/Utils';

const TXT_BLAZING = 'blazing %s';

const ORANGE: Glowing = { color: 0xff4400, period: 1 };

export class Fire extends Enchantment {
  override proc(weapon: Weapon, _attacker: Char, defender: Char, _damage: number): boolean {
    const level = Math.max(0, weapon.effectiveLevel());

    if (Random.Int(level + 3) >= 2) {
      if (Random.Int(2) === 0) {
        Buff.affect(defender, Burning).reignite(defender);
      }
      defender.damage(Random.Int(1, level + 2), this);

      defender.sprite.burst('flame', level + 1);

      return true;
    }
    return false;
  }

  override name(weaponName: string): string {
    return Utils.format(TXT_BLAZING, weaponName);
  }

  override glowing(): Glowing {
    return ORANGE;
  }
}
