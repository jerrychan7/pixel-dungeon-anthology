// 对应 [Piranha.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Piranha.java#Piranha,act,damageRoll,attackSkill,dr,die,reset,getCloser,getFurther,description,IMMUNITIES,immunities)。

import type { Char } from '@logic/actors/Char';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Burning } from '@logic/actors/buffs/Burning';
import { Frost } from '@logic/actors/buffs/Frost';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Roots } from '@logic/actors/buffs/Roots';
import { Mob } from '@logic/actors/mobs/Mob';
import { Badges } from '@logic/Badges';
import { classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { MysteryMeat } from '@logic/items/food/MysteryMeat';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Random } from '@logic/outside';
import { Statistics } from '@logic/Statistics';
import { at } from '@shared/at';

const IMMUNITIES = classSet(() => [Burning, Paralysis, ToxicGas, Roots, Frost]);

export class Piranha extends Mob {
  constructor() {
    super();
    this.name = 'giant piranha';
    this.spriteId = 'PiranhaSprite';

    this.baseSpeed = 2;

    this.EXP = 0;

    this.HP = this.HT = 10 + Dungeon.depth * 5;
    this.defenseSkillValue = 10 + Dungeon.depth * 2;
  }

  override act(): boolean {
    if (!at(LevelGrid.water, this.pos)) {
      this.die(null);
      return true;
    }
    return super.act();
  }

  override damageRoll(): number {
    return Random.NormalIntRange(Dungeon.depth, 4 + Dungeon.depth * 2);
  }

  override attackSkill(_target: Char | null): number {
    return 20 + Dungeon.depth * 2;
  }

  override dr(): number {
    return Dungeon.depth;
  }

  override die(cause: object | null): void {
    Dungeon.level.drop(new MysteryMeat(), this.pos).dropped();
    super.die(cause);

    Statistics.piranhasKilled += 1;
    Badges.validatePiranhasKilled();
  }

  override reset(): boolean {
    return true;
  }

  override getCloser(target: number): boolean {
    if (this.rooted) {
      return false;
    }

    const step = Dungeon.findPath(this, this.pos, target, LevelGrid.water, LevelGrid.fieldOfView);
    if (step === -1) {
      return false;
    }
    this.move(step);
    return true;
  }

  override getFurther(target: number): boolean {
    const step = Dungeon.flee(this, this.pos, target, LevelGrid.water, LevelGrid.fieldOfView);
    if (step === -1) {
      return false;
    }
    this.move(step);
    return true;
  }

  override description(): string {
    return (
      'These carnivorous fish are not natural inhabitants of underground pools. ' +
      'They were bred specifically to protect flooded treasure vaults.'
    );
  }

  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}
