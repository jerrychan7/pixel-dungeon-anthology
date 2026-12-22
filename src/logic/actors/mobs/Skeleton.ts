// 对应 [Skeleton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Skeleton.java#Skeleton,TXT_HERO_KILLED,damageRoll,die,dropLoot,attackSkill,dr,defenseVerb,description,IMMUNITIES,immunities)。

import type { Item } from '@logic/items/Item';
import { Actor } from '@logic/actors/Actor';
import type { Char } from '@logic/actors/Char';
import { Mob } from '@logic/actors/mobs/Mob';
import { Assets } from '@content/Assets';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Generator } from '@logic/items/Generator';
import { Death } from '@logic/items/weapon/enchantments/Death';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { notify, Random } from '@logic/outside';
import { at } from '@shared/at';
import { Utils } from '@shared/Utils';

const TXT_HERO_KILLED = 'You were killed by the explosion of bones...';

const IMMUNITIES = classSet(() => [Death]);

export class Skeleton extends Mob {
  constructor() {
    super();
    this.name = 'skeleton';
    this.spriteId = 'SkeletonSprite';

    this.HP = this.HT = 25;
    this.defenseSkillValue = 9;

    this.EXP = 5;
    this.maxLvl = 10;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(3, 8);
  }

  override die(cause: object | null): void {
    super.die(cause);

    let heroKilled = false;
    for (const ofs of LevelGrid.NEIGHBOURS8) {
      const ch = Actor.findChar(this.pos + ofs);
      if (ch !== null && ch.isAlive()) {
        const damage = Math.max(0, this.damageRoll() - Random.IntRange(0, Math.trunc(ch.dr() / 2)));
        ch.damage(damage, this);
        if (ch === Dungeon.hero && !ch.isAlive()) {
          heroKilled = true;
        }
      }
    }

    if (at(Dungeon.visible, this.pos)) {
      notify({ kind: 'sound', name: Assets.SND_BONES });
    }

    if (heroKilled) {
      Dungeon.fail(
        Utils.format(ResultDescriptions.MOB, Utils.indefinite(this.name), Dungeon.depth),
      );
      GLog.n(TXT_HERO_KILLED);
    }
  }

  override dropLoot(): void {
    if (Random.Int(5) === 0) {
      let loot: Item = Generator.randomOf('WEAPON');
      for (let i = 0; i < 2; i += 1) {
        const l = Generator.randomOf('WEAPON');
        if (l.level() < loot.level()) {
          loot = l;
        }
      }
      Dungeon.level.drop(loot, this.pos).dropped();
    }
  }

  override attackSkill(_target: Char | null): number {
    return 12;
  }

  override dr(): number {
    return 5;
  }

  override defenseVerb(): string {
    return 'blocked';
  }

  override description(): string {
    return (
      'Skeletons are composed of corpses bones from unlucky adventurers and inhabitants of the dungeon, ' +
      'animated by emanations of evil magic from the depths below. After they have been ' +
      'damaged enough, they disintegrate in an explosion of bones.'
    );
  }

  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}
