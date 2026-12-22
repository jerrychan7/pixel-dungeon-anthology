// 对应 [Gnoll.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Gnoll.java#Gnoll,damageRoll,attackSkill,dr,die,description)。

import type { Char } from '@logic/actors/Char';
import { Mob } from '@logic/actors/mobs/Mob';
import { GhostQuest } from '@logic/actors/mobs/npcs/Ghost';
import { Gold } from '@logic/items/Gold';
import { Random } from '@logic/outside';

export class Gnoll extends Mob {
  constructor() {
    super();
    this.name = 'gnoll scout';
    this.spriteId = 'GnollSprite';

    this.HP = this.HT = 12;
    this.defenseSkillValue = 4;

    this.EXP = 2;
    this.maxLvl = 8;

    this.loot = Gold;
    this.lootChance = 0.5;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(2, 5);
  }

  override attackSkill(_target: Char | null): number {
    return 11;
  }

  override dr(): number {
    return 2;
  }

  override die(cause: object | null): void {
    GhostQuest.processSewersKill(this.pos);
    super.die(cause);
  }

  override description(): string {
    return (
      'Gnolls are hyena-like humanoids. They dwell in sewers and dungeons, venturing up to raid the surface from time to time. ' +
      'Gnoll scouts are regular members of their pack, they are not as strong as brutes and not as intelligent as shamans.'
    );
  }
}
