// 对应 [Scorpio.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Scorpio.java#Scorpio,damageRoll,attackSkill,dr,canAttack,attackProc,getCloser,dropLoot,description,RESISTANCES,resistances)。

import type { Char } from '@logic/actors/Char';
import { Buff } from '@logic/actors/buffs/Buff';
import { Mob } from '@logic/actors/mobs/Mob';
import { classOf, classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { Random } from '@logic/outside';

const RESISTANCES = classSet(() => [classOf('LeechEnchantment'), classOf('Poison')]);

export class Scorpio extends Mob {
  constructor() {
    super();
    this.name = 'scorpio';
    this.spriteId = 'ScorpioSprite';

    this.HP = this.HT = 95;
    this.defenseSkillValue = 24;
    this.viewDistance = classOf('Light').DISTANCE;

    this.EXP = 14;
    this.maxLvl = 25;

    // dropLoot 整个换掉了，这两个值用不到，照原版留着。
    this.loot = new (classOf('PotionOfHealing'))();
    this.lootChance = 0.125;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(20, 32);
  }

  override attackSkill(_target: Char | null): number {
    return 36;
  }

  override dr(): number {
    return 16;
  }

  override canAttack(enemy: Char): boolean {
    return (
      !LevelGrid.adjacent(this.pos, enemy.pos) &&
      Ballistica.cast(this.pos, enemy.pos, false, true) === enemy.pos
    );
  }

  override attackProc(enemy: Char, damage: number): number {
    if (Random.Int(2) === 0) {
      Buff.prolong(enemy, classOf('Cripple'), classOf('Cripple').DURATION);
    }

    return damage;
  }

  override getCloser(target: number): boolean {
    if (this.state === this.HUNTING) {
      return this.enemySeen && this.getFurther(target);
    }
    return super.getCloser(target);
  }

  override dropLoot(): void {
    if (Random.Int(8) === 0) {
      Dungeon.level.drop(new (classOf('PotionOfHealing'))(), this.pos).dropped();
    } else if (Random.Int(6) === 0) {
      Dungeon.level.drop(new (classOf('MysteryMeat'))(), this.pos).dropped();
    }
  }

  override description(): string {
    return (
      'These huge arachnid-like demonic creatures avoid close combat by all means, ' +
      'firing crippling serrated spikes from long distances.'
    );
  }

  override resistances(): ReadonlySet<unknown> {
    return RESISTANCES();
  }
}
