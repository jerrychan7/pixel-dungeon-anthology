// 对应 [CursePersonification.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/CursePersonification.java#CursePersonification,damageRoll,attackSkill,dr,attackProc,act,die,description,IMMUNITIES,immunities)。

import type { Char } from '@logic/actors/Char';
import { Actor } from '@logic/actors/Actor';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Roots } from '@logic/actors/buffs/Roots';
import { Terror } from '@logic/actors/buffs/Terror';
import { Mob } from '@logic/actors/mobs/Mob';
import { Ghost } from '@logic/actors/mobs/npcs/Ghost';
import { classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { Pushing } from '@logic/effects/Pushing';
import { Death } from '@logic/items/weapon/enchantments/Death';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Random } from '@logic/outside';
import { at } from '@shared/at';

const IMMUNITIES = classSet(() => [Death, Terror, Paralysis, Roots]);

export class CursePersonification extends Mob {
  constructor() {
    super();
    this.name = 'curse personification';
    this.spriteId = 'CursePersonificationSprite';

    this.HP = this.HT = 10 + Dungeon.depth * 3;
    this.defenseSkillValue = 10 + Dungeon.depth;

    this.EXP = 3;
    this.maxLvl = 5;

    this.state = this.HUNTING;
    this.baseSpeed = 0.5;
    this.flying = true;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(3, 5);
  }

  override attackSkill(_target: Char | null): number {
    return 10 + Dungeon.depth;
  }

  override dr(): number {
    return 1;
  }

  // 把对方推开一格。这时还没有扣血，对方可能先死在新的格子上，Char.attack 照样往下结算。
  override attackProc(enemy: Char, damage: number): number {
    for (const ofs of LevelGrid.NEIGHBOURS8) {
      if (enemy.pos - this.pos === ofs) {
        const newPos = enemy.pos + ofs;
        if (
          (at(LevelGrid.passable, newPos) || at(LevelGrid.avoid, newPos)) &&
          Actor.findChar(newPos) === null
        ) {
          Actor.addDelayed(new Pushing(enemy, enemy.pos, newPos), -1);

          enemy.pos = newPos;
          if (enemy.isMob()) {
            Dungeon.level.mobPress(enemy);
          } else {
            Dungeon.level.press(newPos, enemy);
          }
        }
        break;
      }
    }

    return super.attackProc(enemy, damage);
  }

  override act(): boolean {
    if (this.HP > 0 && this.HP < this.HT) {
      this.HP += 1;
    }
    return super.act();
  }

  // 和原版一样不调用父类：换成幽灵，没有掉落，也没有死亡动画。
  override die(_cause: object | null): void {
    const ghost = new Ghost();
    ghost.state = ghost.PASSIVE;
    Ghost.replace(this, ghost);
  }

  override description(): string {
    return (
      'This creature resembles the sad ghost, but it swirls with darkness. ' +
      'Its face bears an expression of despair.'
    );
  }

  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}
