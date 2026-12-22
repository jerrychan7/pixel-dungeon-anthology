// 对应 [Golem.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Golem.java#Golem,damageRoll,attackSkill,attackDelay,dr,defenseVerb,die,description,RESISTANCES,resistances,IMMUNITIES,immunities)。

import type { Char } from '@logic/actors/Char';
import { Amok } from '@logic/actors/buffs/Amok';
import { Sleep } from '@logic/actors/buffs/Sleep';
import { Terror } from '@logic/actors/buffs/Terror';
import { Mob } from '@logic/actors/mobs/Mob';
import { ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { classSet } from '@logic/classes';
import { ScrollOfPsionicBlast } from '@logic/items/scrolls/ScrollOfPsionicBlast';
import { Random } from '@logic/outside';

const RESISTANCES = classSet(() => [ScrollOfPsionicBlast]);
const IMMUNITIES = classSet(() => [Amok, Terror, Sleep]);

export class Golem extends Mob {
  constructor() {
    super();
    this.name = 'golem';
    this.spriteId = 'GolemSprite';

    this.HP = this.HT = 85;
    this.defenseSkillValue = 18;

    this.EXP = 12;
    this.maxLvl = 22;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(20, 40);
  }

  override attackSkill(_target: Char | null): number {
    return 28;
  }

  override attackDelay(): number {
    return 1.5;
  }

  override dr(): number {
    return 12;
  }

  override defenseVerb(): string {
    return 'blocked';
  }

  override die(cause: object | null): void {
    ImpQuest.process(this);

    super.die(cause);
  }

  override description(): string {
    return (
      'The Dwarves tried to combine their knowledge of mechanisms with their newfound power of elemental binding. ' +
      'They used spirits of earth as the "soul" for the mechanical bodies of golems, which were believed to be ' +
      'most controllable of all. Despite this, the tiniest mistake in the ritual could cause an outbreak.'
    );
  }

  override resistances(): ReadonlySet<unknown> {
    return RESISTANCES();
  }

  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}
