// 对应 [Affection.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Affection.java#Affection,TXT_AFFECTION,PINK,proc,name,glowing)。

import type { Char } from '@logic/actors/Char';
import type { Armor } from '@logic/items/armor/Armor';
import type { Glowing } from '@logic/items/Item';
import { Buff } from '@logic/actors/buffs/Buff';
import { Charm } from '@logic/actors/buffs/Charm';
import { Glyph } from '@logic/items/armor/Armor';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Random } from '@logic/outside';
import { GameMath } from '@shared/GameMath';
import { Utils } from '@shared/Utils';

const TXT_AFFECTION = '%s of affection';

const PINK: Glowing = { color: 0xff4488, period: 1 };

export class Affection extends Glyph {
  override proc(armor: Armor, attacker: Char, defender: Char, damage: number): number {
    const level = Math.trunc(GameMath.gate(0, armor.effectiveLevel(), 6));

    if (
      LevelGrid.adjacent(attacker.pos, defender.pos) &&
      Random.Int(Math.trunc(level / 2) + 5) >= 4
    ) {
      let duration = Random.IntRange(3, 7);

      Buff.affect(attacker, Charm, Charm.durationFactor(attacker) * duration).object =
        defender.id();
      attacker.sprite.start('heart', 0.2, 5, 'center');

      duration = Math.trunc(duration * Random.Float(0.5, 1));

      Buff.affect(defender, Charm, Charm.durationFactor(defender) * duration).object =
        attacker.id();
      defender.sprite.start('heart', 0.2, 5, 'center');
    }

    return damage;
  }

  override name(weaponName: string): string {
    return Utils.format(TXT_AFFECTION, weaponName);
  }

  override glowing(): Glowing {
    return PINK;
  }
}
