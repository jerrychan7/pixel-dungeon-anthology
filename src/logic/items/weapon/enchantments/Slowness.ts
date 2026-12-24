// 对应 [Slow.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/weapon/enchantments/Slow.java#Slow,TXT_CHILLING,BLUE,proc,glowing,name)。
// 1.9.2a 的改动见 [Slowness.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/weapon/enchantments/Slowness.java#Slowness,BLUE,TXT_CHILLING,proc,glowing,name)。类名从 Slow 改过来。

import type { Char } from '@logic/actors/Char';
import type { Glowing } from '@logic/items/Item';
import type { Weapon } from '@logic/items/weapon/Weapon';
import { Buff } from '@logic/actors/buffs/Buff';
import { Slow as SlowBuff } from '@logic/actors/buffs/Slow';
import { Enchantment } from '@logic/items/weapon/Weapon';
import { Random } from '@logic/outside';
import { t } from '@logic/items/weapon/enchantments/i18n';

const BLUE: Glowing = { color: 0x0044ff, period: 1 };

export class Slowness extends Enchantment {
  override proc(weapon: Weapon, _attacker: Char, defender: Char, _damage: number): boolean {
    const level = Math.max(0, weapon.effectiveLevel());

    if (Random.Int(level + 4) >= 3) {
      Buff.prolong(
        defender,
        SlowBuff,
        Random.Float(1, 2 + level) * SlowBuff.durationFactor(defender),
      );

      return true;
    }
    return false;
  }

  override name(weaponName: string): string {
    return t('Slowness.name', { item: weaponName });
  }

  override glowing(): Glowing {
    return BLUE;
  }
}
