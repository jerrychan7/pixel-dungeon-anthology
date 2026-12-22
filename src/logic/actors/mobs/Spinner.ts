// 对应 [Spinner.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Spinner.java#Spinner,damageRoll,attackSkill,dr,act,attackProc,move,description,RESISTANCES,resistances,IMMUNITIES,immunities,Fleeing,nowhereToRun)。

import type { Char } from '@logic/actors/Char';
import { Blob } from '@logic/actors/blobs/Blob';
import { Web } from '@logic/actors/blobs/Web';
import { Buff } from '@logic/actors/buffs/Buff';
import { Poison } from '@logic/actors/buffs/Poison';
import { Roots } from '@logic/actors/buffs/Roots';
import { Terror } from '@logic/actors/buffs/Terror';
import { Fleeing } from '@logic/actors/mobs/AiState';
import { Mob } from '@logic/actors/mobs/Mob';
import { classSet } from '@logic/classes';
import { GameScene } from '@logic/GameScene';
import { MysteryMeat } from '@logic/items/food/MysteryMeat';
import { Random } from '@logic/outside';

const RESISTANCES = classSet(() => [Poison]);
const IMMUNITIES = classSet(() => [Roots]);

export class SpinnerFleeing extends Fleeing {
  protected override nowhereToRun(): void {
    if (this.mob.buff(Terror) === null) {
      this.mob.state = this.mob.HUNTING;
    } else {
      super.nowhereToRun();
    }
  }
}

export class Spinner extends Mob {
  constructor() {
    super();
    this.name = 'cave spinner';
    this.spriteId = 'SpinnerSprite';

    this.HP = this.HT = 50;
    this.defenseSkillValue = 14;

    this.EXP = 9;
    this.maxLvl = 16;

    this.loot = new MysteryMeat();
    this.lootChance = 0.125;

    this.FLEEING = new SpinnerFleeing(this);
  }

  override damageRoll(): number {
    return Random.NormalIntRange(12, 16);
  }

  override attackSkill(_target: Char | null): number {
    return 20;
  }

  override dr(): number {
    return 6;
  }

  override act(): boolean {
    const result = super.act();

    if (
      this.state === this.FLEEING &&
      this.buff(Terror) === null &&
      this.enemy !== null &&
      this.enemySeen &&
      this.enemy.buff(Poison) === null
    ) {
      this.state = this.HUNTING;
    }
    return result;
  }

  override attackProc(enemy: Char, damage: number): number {
    if (Random.Int(2) === 0) {
      Buff.affect(enemy, Poison).set(Random.Int(7, 9) * Poison.durationFactor(enemy));
      this.state = this.FLEEING;
    }

    return damage;
  }

  override move(step: number): void {
    if (this.state === this.FLEEING) {
      GameScene.addBlob(Blob.seed(this.pos, Random.Int(5, 7), Web));
    }
    super.move(step);
  }

  override description(): string {
    return (
      'These greenish furry cave spiders try to avoid direct combat, preferring to wait in the distance ' +
      "while their victim, entangled in the spinner's excreted cobweb, slowly dies from their poisonous bite."
    );
  }

  override resistances(): ReadonlySet<unknown> {
    return RESISTANCES();
  }

  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}
