// 对应 [Crab.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Crab.java#Crab,damageRoll,attackSkill,dr,defenseVerb,die,description)。

import type { Char } from '@logic/actors/Char';
import { Mob } from '@logic/actors/mobs/Mob';
import { GhostQuest } from '@logic/actors/mobs/npcs/Ghost';
import { MysteryMeat } from '@logic/items/food/MysteryMeat';
import { Random } from '@logic/outside';

export class Crab extends Mob {
  constructor() {
    super();
    this.name = 'sewer crab';
    this.spriteId = 'CrabSprite';

    this.HP = this.HT = 15;
    this.defenseSkillValue = 5;
    this.baseSpeed = 2;

    this.EXP = 3;
    this.maxLvl = 9;

    this.loot = new MysteryMeat();
    this.lootChance = 0.167;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(3, 6);
  }

  override attackSkill(_target: Char | null): number {
    return 12;
  }

  override dr(): number {
    return 4;
  }

  override defenseVerb(): string {
    return 'parried';
  }

  override die(cause: object | null): void {
    GhostQuest.processSewersKill(this.pos);
    super.die(cause);
  }

  override description(): string {
    return (
      'These huge crabs are at the top of the food chain in the sewers. ' +
      'They are extremely fast and their thick exoskeleton can withstand ' +
      'heavy blows.'
    );
  }
}
