// 对应 [Displacement.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Displacement.java#Displacement,TXT_DISPLACEMENT,BLUE,proc,name,glowing)。

import type { Char } from '@logic/actors/Char';
import type { Armor } from '@logic/items/armor/Armor';
import type { Glowing } from '@logic/items/Item';
import { Actor } from '@logic/actors/Actor';
import { Dungeon } from '@logic/Dungeon';
import { Glyph } from '@logic/items/armor/Armor';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Random } from '@logic/outside';
import { at } from '@shared/at';
import { Utils } from '@shared/Utils';

const TXT_DISPLACEMENT = '%s of displacement';

const BLUE: Glowing = { color: 0x66aaff, period: 1 };

export class Displacement extends Glyph {
  override proc(armor: Armor, _attacker: Char, defender: Char, damage: number): number {
    if (Dungeon.bossLevel()) {
      return damage;
    }

    const level = armor.effectiveLevel();
    const nTries = (level < 0 ? 1 : level + 1) * 5;
    for (let i = 0; i < nTries; i += 1) {
      const pos = Random.Int(LevelGrid.LENGTH);
      if (at(Dungeon.visible, pos) && at(LevelGrid.passable, pos) && Actor.findChar(pos) === null) {
        WandOfBlink.appear(defender, pos);
        Dungeon.level.press(pos, defender);
        Dungeon.observe();

        break;
      }
    }

    return damage;
  }

  override name(weaponName: string): string {
    return Utils.format(TXT_DISPLACEMENT, weaponName);
  }

  override glowing(): Glowing {
    return BLUE;
  }
}
