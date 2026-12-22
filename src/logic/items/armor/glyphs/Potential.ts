// 对应 [Potential.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Potential.java#Potential,TXT_POTENTIAL,BLUE,proc,name,glowing)。

import type { Char } from '@logic/actors/Char';
import type { Armor } from '@logic/items/armor/Armor';
import type { Glowing } from '@logic/items/Item';
import { Dungeon } from '@logic/Dungeon';
import { Glyph } from '@logic/items/armor/Armor';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { LightningTrap } from '@logic/levels/traps/LightningTrap';
import { Random, notify } from '@logic/outside';
import { Utils } from '@shared/Utils';

const TXT_POTENTIAL = '%s of potential';

const BLUE: Glowing = { color: 0x66ccee, period: 1 };

export class Potential extends Glyph {
  override proc(armor: Armor, attacker: Char, defender: Char, damage: number): number {
    const level = Math.max(0, armor.effectiveLevel());

    if (LevelGrid.adjacent(attacker.pos, defender.pos) && Random.Int(level + 7) >= 6) {
      let dmg = Random.IntRange(1, damage);
      attacker.damage(dmg, LightningTrap.LIGHTNING);
      dmg = Random.IntRange(1, dmg);
      defender.damage(dmg, LightningTrap.LIGHTNING);

      this.checkOwner(defender);
      if (defender === Dungeon.hero) {
        notify({ kind: 'shake', strength: 2, seconds: 0.3 });
      }

      notify({ kind: 'lightning', cells: [attacker.pos, defender.pos] });
    }

    return damage;
  }

  override name(weaponName: string): string {
    return Utils.format(TXT_POTENTIAL, weaponName);
  }

  override glowing(): Glowing {
    return BLUE;
  }
}
