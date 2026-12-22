// 对应 [Entanglement.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Entanglement.java#Entanglement,TXT_ENTANGLEMENT,GREEN,proc,name,glowing)。

import type { Char } from '@logic/actors/Char';
import type { Armor } from '@logic/items/armor/Armor';
import type { Glowing } from '@logic/items/Item';
import { Buff } from '@logic/actors/buffs/Buff';
import { Roots } from '@logic/actors/buffs/Roots';
import { Glyph } from '@logic/items/armor/Armor';
import { Random, notify } from '@logic/outside';
import { EarthrootArmor } from '@logic/plants/Earthroot';
import { Utils } from '@shared/Utils';

const TXT_ENTANGLEMENT = '%s of entanglement';

const GREEN: Glowing = { color: 0x448822, period: 1 };

export class Entanglement extends Glyph {
  override proc(armor: Armor, _attacker: Char, defender: Char, damage: number): number {
    const level = Math.max(0, armor.effectiveLevel());

    if (Random.Int(4) === 0) {
      Buff.prolong(defender, Roots, 5 - Math.trunc(level / 5));
      Buff.affect(defender, EarthrootArmor).raiseLevel(5 * (level + 1));
      notify({
        kind: 'particles',
        at: { cell: defender.pos, part: 'bottom' },
        name: 'earth',
        count: 8,
        interval: 0.05,
      });
      notify({ kind: 'shake', strength: 1, seconds: 0.4 });
    }

    return damage;
  }

  override name(weaponName: string): string {
    return Utils.format(TXT_ENTANGLEMENT, weaponName);
  }

  override glowing(): Glowing {
    return GREEN;
  }
}
