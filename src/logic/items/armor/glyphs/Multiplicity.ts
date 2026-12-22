// 对应 [Multiplicity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/armor/glyphs/Multiplicity.java#Multiplicity,TXT_MULTIPLICITY,PINK,proc,name,glowing)。

import type { Char } from '@logic/actors/Char';
import type { Armor } from '@logic/items/armor/Armor';
import type { Glowing } from '@logic/items/Item';
import { Actor } from '@logic/actors/Actor';
import { MirrorImage } from '@logic/actors/mobs/npcs/MirrorImage';
import { GameScene } from '@logic/GameScene';
import { Glyph } from '@logic/items/armor/Armor';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Random } from '@logic/outside';
import { at, present } from '@shared/at';
import { Utils } from '@shared/Utils';

const TXT_MULTIPLICITY = '%s of multiplicity';

const PINK: Glowing = { color: 0xccaa88, period: 1 };

export class Multiplicity extends Glyph {
  override proc(armor: Armor, _attacker: Char, defender: Char, damage: number): number {
    const level = Math.max(0, armor.effectiveLevel());

    if (Random.Int(Math.trunc(level / 2) + 6) >= 5) {
      const respawnPoints: number[] = [];

      for (const offset of LevelGrid.NEIGHBOURS8) {
        const p = defender.pos + offset;
        if (Actor.findChar(p) === null && (at(LevelGrid.passable, p) || at(LevelGrid.avoid, p))) {
          respawnPoints.push(p);
        }
      }

      if (respawnPoints.length > 0) {
        if (!defender.isHero()) {
          throw new TypeError('繁殖刻印的穿戴者不是英雄。');
        }
        const mob = new MirrorImage();
        mob.duplicate(defender);
        GameScene.addMob(mob);
        WandOfBlink.appear(mob, present(Random.elementOfCollection(respawnPoints), '镜像的位置'));

        defender.damage(Random.IntRange(1, Math.trunc(defender.HT / 6)), this);
        this.checkOwner(defender);
      }
    }

    return damage;
  }

  override name(weaponName: string): string {
    return Utils.format(TXT_MULTIPLICITY, weaponName);
  }

  override glowing(): Glowing {
    return PINK;
  }
}
