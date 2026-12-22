// 对应 [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#AiState,Sleeping,Wandering,Hunting,Fleeing,Passive,nowhereToRun,act:422-422,act:430-458,act:470-495,act:507-534,act:546-566,act:581-586,status,TAG,TIME_TO_WAKE_UP)
// 里的内部类。原版的内部类直接用外面那只怪物的成员，这里在构造时传入怪物。

import type { Mob } from '@logic/actors/mobs/Mob';
import { Actor } from '@logic/actors/Actor';
import { Dungeon } from '@logic/Dungeon';
import { Random } from '@logic/outside';
import { Challenges } from '@content/Challenges';
import { present } from '@shared/at';
import { Utils } from '@shared/Utils';

// 醒来花的时间。
const TIME_TO_WAKE_UP = 1;

export interface AiState {
  // enemyInFOV 是看不看得见对手，justAlerted 是上次行动以后有没有挨过打。返回值就是怪物 act 的返回值。
  act(enemyInFOV: boolean, justAlerted: boolean): boolean;
  status(): string;
}

export class Sleeping implements AiState {
  static readonly TAG = 'SLEEPING';

  private readonly mob: Mob;

  constructor(mob: Mob) {
    this.mob = mob;
  }

  act(enemyInFOV: boolean, _justAlerted: boolean): boolean {
    const { mob } = this;
    if (enemyInFOV && this.wakesUp()) {
      mob.enemySeen = true;

      mob.notice();
      mob.state = mob.HUNTING;
      mob.target = present(mob.enemy, '怪物的对手').pos;

      if (Dungeon.isChallenged(Challenges.SWARM_INTELLIGENCE)) {
        for (const other of Dungeon.level.mobs) {
          if (other !== mob) {
            other.beckon(mob.target);
          }
        }
      }

      mob.spend(TIME_TO_WAKE_UP);
    } else {
      mob.enemySeen = false;

      mob.spend(Actor.TICK);
    }
    return true;
  }

  // 距离不除以 2，对手会飞再加 2，和游荡时的公式不同。
  private wakesUp(): boolean {
    const enemy = present(this.mob.enemy, '怪物的对手');
    return Random.Int(this.mob.distance(enemy) + enemy.stealth() + (enemy.flying ? 2 : 0)) === 0;
  }

  status(): string {
    return Utils.format('This %s is sleeping', this.mob.name);
  }
}

export class Wandering implements AiState {
  static readonly TAG = 'WANDERING';

  private readonly mob: Mob;

  constructor(mob: Mob) {
    this.mob = mob;
  }

  act(enemyInFOV: boolean, justAlerted: boolean): boolean {
    const { mob } = this;
    // 刚挨过打时不取随机数。改成追击的这一回合不花时间。
    if (enemyInFOV && (justAlerted || this.notices())) {
      mob.enemySeen = true;

      mob.notice();
      mob.state = mob.HUNTING;
      mob.target = present(mob.enemy, '怪物的对手').pos;
    } else {
      mob.enemySeen = false;

      const oldPos = mob.pos;
      if (mob.target !== -1 && mob.getCloser(mob.target)) {
        mob.spend(1 / mob.speed());
        return mob.moveSprite(oldPos, mob.pos);
      }
      mob.target = Dungeon.level.randomDestination();
      mob.spend(Actor.TICK);
    }
    return true;
  }

  private notices(): boolean {
    const enemy = present(this.mob.enemy, '怪物的对手');
    return Random.Int(Math.trunc(this.mob.distance(enemy) / 2) + enemy.stealth()) === 0;
  }

  status(): string {
    return Utils.format('This %s is wandering', this.mob.name);
  }
}

export class Hunting implements AiState {
  static readonly TAG = 'HUNTING';

  private readonly mob: Mob;

  constructor(mob: Mob) {
    this.mob = mob;
  }

  act(enemyInFOV: boolean, _justAlerted: boolean): boolean {
    const { mob } = this;
    mob.enemySeen = enemyInFOV;
    if (enemyInFOV) {
      const enemy = present(mob.enemy, '怪物的对手');
      if (mob.canAttack(enemy)) {
        return mob.doAttack(enemy);
      }
      mob.target = enemy.pos;
    }

    const oldPos = mob.pos;
    if (mob.target !== -1 && mob.getCloser(mob.target)) {
      mob.spend(1 / mob.speed());
      return mob.moveSprite(oldPos, mob.pos);
    }

    mob.spend(Actor.TICK);
    mob.state = mob.WANDERING;
    mob.target = Dungeon.level.randomDestination();
    return true;
  }

  status(): string {
    return Utils.format('This %s is hunting', this.mob.name);
  }
}

// 小偷和蜘蛛继承它，改写 nowhereToRun。
export class Fleeing implements AiState {
  static readonly TAG = 'FLEEING';

  protected readonly mob: Mob;

  constructor(mob: Mob) {
    this.mob = mob;
  }

  act(enemyInFOV: boolean, _justAlerted: boolean): boolean {
    const { mob } = this;
    mob.enemySeen = enemyInFOV;
    if (enemyInFOV) {
      mob.target = present(mob.enemy, '怪物的对手').pos;
    }

    const oldPos = mob.pos;
    if (mob.target !== -1 && mob.getFurther(mob.target)) {
      mob.spend(1 / mob.speed());
      return mob.moveSprite(oldPos, mob.pos);
    }

    mob.spend(Actor.TICK);
    this.nowhereToRun();

    return true;
  }

  protected nowhereToRun(): void {
    // 默认什么也不做。
  }

  status(): string {
    return Utils.format('This %s is fleeing', this.mob.name);
  }
}

export class Passive implements AiState {
  static readonly TAG = 'PASSIVE';

  private readonly mob: Mob;

  constructor(mob: Mob) {
    this.mob = mob;
  }

  act(_enemyInFOV: boolean, _justAlerted: boolean): boolean {
    this.mob.enemySeen = false;
    this.mob.spend(Actor.TICK);
    return true;
  }

  status(): string {
    return Utils.format('This %s is passive', this.mob.name);
  }
}
