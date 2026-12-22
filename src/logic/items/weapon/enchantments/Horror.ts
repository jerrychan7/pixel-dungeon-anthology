// 对应 [Horror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Horror.java#Horror,TXT_ELDRITCH,GREY,proc,glowing,name)。

import type { Char } from '@logic/actors/Char';
import type { Glowing } from '@logic/items/Item';
import type { Weapon } from '@logic/items/weapon/Weapon';
import { Buff } from '@logic/actors/buffs/Buff';
import { Terror } from '@logic/actors/buffs/Terror';
import { Vertigo } from '@logic/actors/buffs/Vertigo';
import { Dungeon } from '@logic/Dungeon';
import { Enchantment } from '@logic/items/weapon/Weapon';
import { Random } from '@logic/outside';
import { Utils } from '@shared/Utils';

const TXT_ELDRITCH = 'eldritch %s';

const GREY: Glowing = { color: 0x222222, period: 1 };

export class Horror extends Enchantment {
  override proc(weapon: Weapon, attacker: Char, defender: Char, _damage: number): boolean {
    const level = Math.max(0, weapon.effectiveLevel());

    if (Random.Int(level + 5) >= 4) {
      if (defender === Dungeon.hero) {
        Buff.affect(defender, Vertigo, Vertigo.duration(defender));
      } else {
        Buff.affect(defender, Terror, Terror.DURATION).object = attacker.id();
      }

      return true;
    }
    return false;
  }

  override name(weaponName: string): string {
    return Utils.format(TXT_ELDRITCH, weaponName);
  }

  override glowing(): Glowing {
    return GREY;
  }
}
