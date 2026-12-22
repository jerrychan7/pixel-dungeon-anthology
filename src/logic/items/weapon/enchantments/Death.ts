// 对应 [Death.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Death.java#Death,TXT_GRIM,BLACK,proc,glowing,name)。

import type { Char } from '@logic/actors/Char';
import type { Glowing } from '@logic/items/Item';
import type { Weapon } from '@logic/items/weapon/Weapon';
import { Badges } from '@logic/Badges';
import { Enchantment } from '@logic/items/weapon/Weapon';
import { Random } from '@logic/outside';
import { Utils } from '@shared/Utils';

const TXT_GRIM = 'grim %s';

const BLACK: Glowing = { color: 0x000000, period: 1 };

export class Death extends Enchantment {
  override proc(weapon: Weapon, attacker: Char, defender: Char, _damage: number): boolean {
    const level = Math.max(0, weapon.effectiveLevel());

    if (Random.Int(level + 100) >= 92) {
      defender.damage(defender.HP, this);
      defender.sprite.burst('shadowUp', 5);

      if (!defender.isAlive() && attacker.isHero()) {
        Badges.validateGrimWeapon();
      }

      return true;
    }
    return false;
  }

  override name(weaponName: string): string {
    return Utils.format(TXT_GRIM, weaponName);
  }

  override glowing(): Glowing {
    return BLACK;
  }
}
