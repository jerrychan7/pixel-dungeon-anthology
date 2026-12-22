// 对应 [Metabolism.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Metabolism.java#Metabolism,TXT_METABOLISM,RED,proc,name,glowing)。

import type { Char } from '@logic/actors/Char';
import type { Armor } from '@logic/items/armor/Armor';
import type { Glowing } from '@logic/items/Item';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Glyph } from '@logic/items/armor/Armor';
import { Random, notify } from '@logic/outside';
import { Utils } from '@shared/Utils';

const TXT_METABOLISM = '%s of metabolism';

const RED: Glowing = { color: 0xcc0000, period: 1 };

export class Metabolism extends Glyph {
  override proc(armor: Armor, _attacker: Char, defender: Char, damage: number): number {
    const level = Math.max(0, armor.effectiveLevel());

    if (Random.Int(Math.trunc(level / 2) + 5) >= 4) {
      const healing = Math.min(
        defender.HT - defender.HP,
        Random.Int(1, Math.trunc(defender.HT / 5)),
      );
      if (healing > 0) {
        const hunger = defender.buff(Hunger);

        if (hunger !== null && !hunger.isStarving()) {
          hunger.satisfy(-Hunger.STARVING / 10);
          notify({ kind: 'heroBuffsChanged' });

          defender.HP += healing;
          defender.sprite.burst('healing', 1);
          defender.sprite.showStatus('positive', String(healing));
        }
      }
    }

    return damage;
  }

  override name(weaponName: string): string {
    return Utils.format(TXT_METABOLISM, weaponName);
  }

  override glowing(): Glowing {
    return RED;
  }
}
