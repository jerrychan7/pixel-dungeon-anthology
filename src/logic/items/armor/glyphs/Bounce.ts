// 对应 [Bounce.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Bounce.java#Bounce,TXT_BOUNCE,proc,name)。

import type { Char } from '@logic/actors/Char';
import type { Armor } from '@logic/items/armor/Armor';
import { Actor } from '@logic/actors/Actor';
import { Dungeon } from '@logic/Dungeon';
import { Pushing } from '@logic/effects/Pushing';
import { Glyph } from '@logic/items/armor/Armor';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Random } from '@logic/outside';
import { at } from '@shared/at';
import { Utils } from '@shared/Utils';

const TXT_BOUNCE = '%s of bounce';

export class Bounce extends Glyph {
  override proc(armor: Armor, attacker: Char, defender: Char, damage: number): number {
    const level = Math.max(0, armor.effectiveLevel());

    if (LevelGrid.adjacent(attacker.pos, defender.pos) && Random.Int(level + 5) >= 4) {
      // 两个角色相邻时，差值一定是八个方向之一。
      const ofs = attacker.pos - defender.pos;
      if (LevelGrid.NEIGHBOURS8.includes(ofs)) {
        const newPos = attacker.pos + ofs;
        if (
          (at(LevelGrid.passable, newPos) || at(LevelGrid.avoid, newPos)) &&
          Actor.findChar(newPos) === null
        ) {
          Actor.addDelayed(new Pushing(attacker, attacker.pos, newPos), -1);

          // 原版直接改位置，不调用 move，所以不关门，也不看定身。
          attacker.pos = newPos;
          if (attacker.isMob()) {
            Dungeon.level.mobPress(attacker);
          } else {
            Dungeon.level.press(newPos, attacker);
          }
        }
      }
    }

    return damage;
  }

  override name(weaponName: string): string {
    return Utils.format(TXT_BOUNCE, weaponName);
  }
}
