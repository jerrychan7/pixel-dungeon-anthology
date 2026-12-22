// 对应 [Stench.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Stench.java#Stench,TXT_STENCH,GREEN,proc,name,glowing)。

import type { Char } from '@logic/actors/Char';
import type { Armor } from '@logic/items/armor/Armor';
import type { Glowing } from '@logic/items/Item';
import { Blob } from '@logic/actors/blobs/Blob';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { GameScene } from '@logic/GameScene';
import { Glyph } from '@logic/items/armor/Armor';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Random } from '@logic/outside';
import { Utils } from '@shared/Utils';

const TXT_STENCH = '%s of stench';

const GREEN: Glowing = { color: 0x22cc44, period: 1 };

export class Stench extends Glyph {
  override proc(armor: Armor, attacker: Char, defender: Char, damage: number): number {
    const level = Math.max(0, armor.effectiveLevel());

    if (LevelGrid.adjacent(attacker.pos, defender.pos) && Random.Int(level + 5) >= 4) {
      GameScene.addBlob(Blob.seed(attacker.pos, 20, ToxicGas));
    }

    return damage;
  }

  override name(weaponName: string): string {
    return Utils.format(TXT_STENCH, weaponName);
  }

  override glowing(): Glowing {
    return GREEN;
  }
}
