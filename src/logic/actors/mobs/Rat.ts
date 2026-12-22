// 对应 [Rat.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Rat.java#Rat,damageRoll,attackSkill,dr,die,description)。

import type { Char } from '@logic/actors/Char';
import { Mob } from '@logic/actors/mobs/Mob';
import { classOf } from '@logic/classes';
import { Random } from '@logic/outside';

export class Rat extends Mob {
  constructor() {
    super();
    this.name = 'marsupial rat';
    this.spriteId = 'RatSprite';

    this.HP = this.HT = 8;
    this.defenseSkillValue = 3;

    this.maxLvl = 5;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(1, 5);
  }

  override attackSkill(_target: Char | null): number {
    return 8;
  }

  override dr(): number {
    return 1;
  }

  override die(cause: object | null): void {
    classOf('GhostQuest').processSewersKill(this.pos);

    super.die(cause);
  }

  override description(): string {
    return (
      'Marsupial rats are aggressive, but rather weak denizens ' +
      'of the sewers. They can be dangerous only in big numbers.'
    );
  }
}
