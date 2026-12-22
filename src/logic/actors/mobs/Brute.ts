// 对应 [Brute.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Brute.java#Brute,TXT_ENRAGED,enraged,restoreFromBundle,damageRoll,attackSkill,dr,damage,description,IMMUNITIES,immunities)。

import type { Char } from '@logic/actors/Char';
import type { Bundle } from '@logic/Bundlable';
import { Actor } from '@logic/actors/Actor';
import { Mob } from '@logic/actors/mobs/Mob';
import { classOf, classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Random } from '@logic/outside';
import { at } from '@shared/at';

const TXT_ENRAGED = '%s becomes enraged!';

const IMMUNITIES = classSet(() => [classOf('Terror')]);

export class Brute extends Mob {
  private enraged = false;

  constructor() {
    super();
    this.name = 'gnoll brute';
    this.spriteId = 'BruteSprite';

    this.HP = this.HT = 40;
    this.defenseSkillValue = 15;

    this.EXP = 8;
    this.maxLvl = 15;

    this.loot = classOf('Gold');
    this.lootChance = 0.5;
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.enraged = this.HP < Math.trunc(this.HT / 4);
  }

  override damageRoll(): number {
    return this.enraged ? Random.NormalIntRange(10, 40) : Random.NormalIntRange(8, 18);
  }

  override attackSkill(_target: Char | null): number {
    return 20;
  }

  override dr(): number {
    return 8;
  }

  override damage(dmg: number, src: object): void {
    super.damage(dmg, src);

    if (this.isAlive() && !this.enraged && this.HP < Math.trunc(this.HT / 4)) {
      this.enraged = true;
      this.spend(Actor.TICK);
      if (at(Dungeon.visible, this.pos)) {
        GLog.w(TXT_ENRAGED, this.name);
        this.sprite.showStatus('negative', 'enraged');
      }
    }
  }

  override description(): string {
    return (
      'Brutes are the largest, strongest and toughest of all gnolls. When severely wounded, ' +
      'they go berserk, inflicting even more damage to their enemies.'
    );
  }

  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}
