// 对应 [Bee.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/npcs/Bee.java#Bee,level,LEVEL,storeInBundle,restoreFromBundle,spawn,attackSkill,damageRoll,attackProc,act,chooseEnemy,description,interact,IMMUNITIES,immunities,Wandering,status)。
// 原版的内部类 Wandering 在这里叫 BeeWandering。

import type { AiState } from '@logic/actors/mobs/AiState';
import type { Mob } from '@logic/actors/mobs/Mob';
import type { Bundle } from '@logic/Bundlable';
import type { Char } from '@logic/actors/Char';
import { Actor } from '@logic/actors/Actor';
import { Poison } from '@logic/actors/buffs/Poison';
import { NPC } from '@logic/actors/mobs/npcs/NPC';
import { classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Random } from '@logic/outside';
import { at, present } from '@shared/at';
import { Utils } from '@shared/Utils';

const LEVEL = 'level';

const IMMUNITIES = classSet(() => [Poison]);

export class Bee extends NPC {
  private level = 0;

  constructor() {
    super();
    this.name = 'golden bee';
    this.spriteId = 'BeeSprite';

    this.viewDistance = 4;

    this.WANDERING = new BeeWandering(this);

    this.flying = true;
    this.state = this.WANDERING;
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(LEVEL, this.level);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.spawn(bundle.getInt(LEVEL));
  }

  // 不设当前的生命，由调用方补满。
  spawn(level: number): void {
    this.level = level;

    this.HT = (3 + level) * 5;
    this.defenseSkillValue = 9 + level;
  }

  override attackSkill(_target: Char | null): number {
    return this.defenseSkillValue;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(Math.trunc(this.HT / 10), Math.trunc(this.HT / 4));
  }

  override attackProc(enemy: Char, damage: number): number {
    if (enemy.isMob()) {
      enemy.aggro(this);
    }
    return damage;
  }

  // 每行动一次就扣一点生命，不看花了多少时间，被麻痹时也扣。
  override act(): boolean {
    this.HP -= 1;
    if (this.HP <= 0) {
      this.die(null);
      return true;
    }
    return super.act();
  }

  protected override chooseEnemy(): Char | null {
    if (this.enemy === null || !this.enemy.isAlive()) {
      const enemies = new Set<Mob>();
      for (const mob of Dungeon.level.mobs) {
        if (mob.hostile && at(LevelGrid.fieldOfView, mob.pos)) {
          enemies.add(mob);
        }
      }

      return enemies.size > 0 ? Random.elementOfCollection(enemies) : null;
    }

    return this.enemy;
  }

  override description(): string {
    return (
      'Despite their small size, golden bees tend ' +
      "to protect their master fiercely. They don't live long though."
    );
  }

  // 和英雄换位，几行的先后不能换，原因见 MirrorImage.interact。
  override interact(): void {
    const { hero } = Dungeon;
    const curPos = this.pos;

    this.moveSprite(this.pos, hero.pos);
    this.move(hero.pos);

    hero.startMove(hero.pos, curPos);
    hero.move(curPos);

    hero.spend(1 / hero.speed());
    hero.busy();
  }

  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}

// 跟着英雄走，看见对手就追。
export class BeeWandering implements AiState {
  private readonly bee: Bee;

  constructor(bee: Bee) {
    this.bee = bee;
  }

  act(enemyInFOV: boolean, _justAlerted: boolean): boolean {
    const { bee } = this;
    if (enemyInFOV) {
      // 这一次不花时间，也不取随机数，马上再轮到它。
      bee.enemySeen = true;

      bee.notice();
      bee.state = bee.HUNTING;
      bee.target = present(bee.enemy, '蜜蜂的对手').pos;
    } else {
      bee.enemySeen = false;

      const oldPos = bee.pos;
      if (bee.getCloser(Dungeon.hero.pos)) {
        bee.spend(1 / bee.speed());
        return bee.moveSprite(oldPos, bee.pos);
      }
      bee.spend(Actor.TICK);
    }
    return true;
  }

  status(): string {
    return Utils.format('This %s is wandering', this.bee.name);
  }
}
