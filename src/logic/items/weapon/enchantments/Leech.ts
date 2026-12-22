// 对应 [Leech.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Leech.java#Leech,TXT_VAMPIRIC,RED,proc,glowing,name)。

import type { Char } from '@logic/actors/Char';
import type { Glowing } from '@logic/items/Item';
import type { Weapon } from '@logic/items/weapon/Weapon';
import { Enchantment } from '@logic/items/weapon/Weapon';
import { Random } from '@logic/outside';
import { Utils } from '@shared/Utils';

const TXT_VAMPIRIC = 'vampiric %s';

const RED: Glowing = { color: 0x660022, period: 1 };

export class Leech extends Enchantment {
  override proc(weapon: Weapon, attacker: Char, _defender: Char, damage: number): boolean {
    const level = Math.max(0, weapon.effectiveLevel());

    const maxValue = Math.trunc((damage * (level + 2)) / (level + 6));
    const effValue = Math.min(Random.IntRange(0, maxValue), attacker.HT - attacker.HP);

    if (effValue > 0) {
      attacker.HP += effValue;
      attacker.sprite.start('healing', 0.4, 1);
      attacker.sprite.showStatus('positive', String(effValue));

      return true;
    }
    return false;
  }

  override name(weaponName: string): string {
    return Utils.format(TXT_VAMPIRIC, weaponName);
  }

  override glowing(): Glowing {
    return RED;
  }
}
