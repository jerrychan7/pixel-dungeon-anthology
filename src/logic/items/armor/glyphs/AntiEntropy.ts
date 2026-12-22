// 对应 [AntiEntropy.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/AntiEntropy.java#AntiEntropy,TXT_ANTI_ENTROPY,BLUE,proc,name,glowing)。

import type { Char } from '@logic/actors/Char';
import type { Armor } from '@logic/items/armor/Armor';
import type { Glowing } from '@logic/items/Item';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { Frost } from '@logic/actors/buffs/Frost';
import { Glyph } from '@logic/items/armor/Armor';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Random, notify } from '@logic/outside';
import { Utils } from '@shared/Utils';

const TXT_ANTI_ENTROPY = '%s of anti-entropy';

const BLUE: Glowing = { color: 0x0000ff, period: 1 };

export class AntiEntropy extends Glyph {
  override proc(armor: Armor, attacker: Char, defender: Char, damage: number): number {
    const level = Math.max(0, armor.effectiveLevel());

    if (LevelGrid.adjacent(attacker.pos, defender.pos) && Random.Int(level + 6) >= 5) {
      Buff.prolong(attacker, Frost, Frost.duration(attacker) * Random.Float(1, 1.5));
      notify({
        kind: 'particles',
        at: { cell: attacker.pos, part: 'area' },
        name: 'snow',
        count: 6,
        interval: 0.2,
      });

      Buff.affect(defender, Burning).reignite(defender);
      defender.sprite.burst('flame', 5);
    }

    return damage;
  }

  override name(weaponName: string): string {
    return Utils.format(TXT_ANTI_ENTROPY, weaponName);
  }

  override glowing(): Glowing {
    return BLUE;
  }
}
