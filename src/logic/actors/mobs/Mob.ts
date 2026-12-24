// 对应 [Mob.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Mob.java#Mob,TXT_DIED,TXT_ECHO,TXT_NOTICE1,TXT_RAGE,TXT_EXP,SLEEPEING,HUNTING,WANDERING,FLEEING,PASSIVE,state,spriteClass,target,defenseSkill,EXP,maxLvl,enemy,enemySeen,alerted,hostile,STATE,TARGET,storeInBundle,restoreFromBundle,sprite,act:131-154,chooseEnemy,moveSprite,add,remove,canAttack,getCloser,getFurther,move,attackDelay,doAttack,onAttackComplete,defenseProc,aggro,damage,destroy,exp,die,loot,lootChance,dropLoot,reset,beckon,description,notice,yell)。
// 五个状态类在 AiState.ts。原版造图的 sprite() 改成 look()，只返回画面查图要用的数据；spriteClass 改成 spriteId。

import { Utils } from '@shared/Utils';
import { t } from '@logic/actors/mobs/i18n';
import type { ItemCategory } from '@content/ItemCategory';
import type { Buff } from '@logic/actors/buffs/Buff';
import type { AiState } from '@logic/actors/mobs/AiState';
import type { Bundle } from '@logic/Bundlable';
import type { CharLook } from '@logic/GameEvent';
import { Actor } from '@logic/actors/Actor';
import { Char } from '@logic/actors/Char';
import { Fleeing, Hunting, Passive, Sleeping, Wandering } from '@logic/actors/mobs/AiState';
import { Badges } from '@logic/Badges';
import { classOf } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Generator } from '@logic/items/Generator';
import { Item } from '@logic/items/Item';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { notify, Random } from '@logic/outside';
import { Statistics } from '@logic/Statistics';
import { at, present } from '@shared/at';

const STATE = 'state';
const TARGET = 'target';

// 掉落物的三种写法：物品的大类、物品的类、一件现成的物品。
export type Loot = ItemCategory | (new () => Item) | Item;

export abstract class Mob extends Char {
  // 原版没有代码用到。
  protected static readonly TXT_NOTICE1 = '?!';

  static readonly TXT_RAGE = '#$%^';

  // 每只怪物一套，子类可以换掉其中一个。换的正好是现在的状态时，要重新给 state 赋值。
  SLEEPEING: AiState = new Sleeping(this);
  HUNTING: AiState = new Hunting(this);
  WANDERING: AiState = new Wandering(this);
  FLEEING: AiState = new Fleeing(this);
  PASSIVE: AiState = new Passive(this);
  state: AiState = this.SLEEPEING;

  // 原版精灵的类名，画面用它查图。null 表示不会登场，例如召唤陷阱用来占格子的那只。
  spriteId: string | null = null;

  // target、enemy、enemySeen、alerted 原版是受保护的。状态类要用，所以公开，别的文件不要用。
  // 正在去的格子，-1 表示没有。
  target = -1;

  protected defenseSkillValue = 0;

  protected EXP = 1;
  // 英雄超过这个等级就得不到经验。
  protected maxLvl = 30;

  enemy: Char | null = null;
  enemySeen = false;
  // 上次行动以后有没有挨过打。
  alerted = false;

  hostile = true;

  protected loot: Loot | null = null;
  protected lootChance = 0;

  override isMob(): this is Mob {
    return true;
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);

    if (this.state === this.SLEEPEING) {
      bundle.put(STATE, Sleeping.TAG);
    } else if (this.state === this.WANDERING) {
      bundle.put(STATE, Wandering.TAG);
    } else if (this.state === this.HUNTING) {
      bundle.put(STATE, Hunting.TAG);
    } else if (this.state === this.FLEEING) {
      bundle.put(STATE, Fleeing.TAG);
    } else if (this.state === this.PASSIVE) {
      bundle.put(STATE, Passive.TAG);
    }
    bundle.put(TARGET, this.target);
  }

  // 不认识的标记不改状态，保持构造时的。
  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);

    const state = bundle.getString(STATE);
    if (state === Sleeping.TAG) {
      this.state = this.SLEEPEING;
    } else if (state === Wandering.TAG) {
      this.state = this.WANDERING;
    } else if (state === Hunting.TAG) {
      this.state = this.HUNTING;
    } else if (state === Fleeing.TAG) {
      this.state = this.FLEEING;
    } else if (state === Passive.TAG) {
      this.state = this.PASSIVE;
    }

    this.target = bundle.getInt(TARGET);
  }

  look(): CharLook {
    return { kind: present(this.spriteId, `${this.name} 的 spriteId`) };
  }

  override act(): boolean {
    super.act();

    const justAlerted = this.alerted;
    this.alerted = false;

    this.sprite.hideAlert();

    if (this.paralysed) {
      this.enemySeen = false;
      this.spend(Actor.TICK);
      return true;
    }

    const enemy = this.chooseEnemy();
    this.enemy = enemy;

    const enemyInFOV =
      enemy !== null &&
      enemy.isAlive() &&
      at(LevelGrid.fieldOfView, enemy.pos) &&
      enemy.invisible <= 0;

    return this.state.act(enemyInFOV, justAlerted);
  }

  protected chooseEnemy(): Char | null {
    if (
      this.buff(classOf('Amok')) !== null &&
      (this.enemy === Dungeon.hero || this.enemy === null)
    ) {
      const enemies = new Set<Mob>();
      for (const mob of Dungeon.level.mobs) {
        if (mob !== this && at(LevelGrid.fieldOfView, mob.pos)) {
          enemies.add(mob);
        }
      }
      if (enemies.size > 0) {
        return Random.elementOfCollection(enemies);
      }
    }

    const terror = this.buff(classOf('Terror'));
    if (terror !== null) {
      const source = Actor.findById(terror.object);
      if (source !== null) {
        if (!source.isChar()) {
          throw new TypeError('恐惧的来源不是角色。');
        }
        return source;
      }
    }

    return this.enemy !== null && this.enemy.isAlive() ? this.enemy : Dungeon.hero;
  }

  // 只管画面，总是返回真。
  moveSprite(from: number, to: number): boolean {
    if (at(Dungeon.visible, this.pos) && (at(Dungeon.visible, from) || at(Dungeon.visible, to))) {
      this.startMove(from, to);
    } else {
      this.sprite.place(to);
    }
    return true;
  }

  override add(buff: Buff): void {
    super.add(buff);
    if (buff instanceof classOf('Amok')) {
      if (this.spriteOrNull !== null) {
        this.sprite.showStatus('negative', Mob.TXT_RAGE);
      }
      this.state = this.HUNTING;
    } else if (buff instanceof classOf('Terror')) {
      this.state = this.FLEEING;
    } else if (buff instanceof classOf('Sleep')) {
      if (this.spriteOrNull !== null) {
        this.sprite.rays(4, 0x44ffff, true);
      }
      this.state = this.SLEEPEING;
      this.postpone(classOf('Sleep').SWS);
    }
  }

  override remove(buff: Buff): void {
    super.remove(buff);
    if (buff instanceof classOf('Terror')) {
      this.sprite.showStatus('negative', Mob.TXT_RAGE);
      this.state = this.HUNTING;
    }
  }

  canAttack(enemy: Char): boolean {
    return LevelGrid.adjacent(this.pos, enemy.pos) && !this.isCharmedBy(enemy);
  }

  // 返回真表示找到了下一格并调用了 move。眩晕时位置可能没变。
  getCloser(target: number): boolean {
    if (this.rooted) {
      return false;
    }

    const step = Dungeon.findPath(
      this,
      this.pos,
      target,
      LevelGrid.passable,
      LevelGrid.fieldOfView,
    );
    if (step === -1) {
      return false;
    }
    this.move(step);
    return true;
  }

  // 原版不检查缠住，被缠住时照样能逃。
  getFurther(target: number): boolean {
    const step = Dungeon.flee(this, this.pos, target, LevelGrid.passable, LevelGrid.fieldOfView);
    if (step === -1) {
      return false;
    }
    this.move(step);
    return true;
  }

  override move(step: number): void {
    super.move(step);

    if (!this.flying) {
      Dungeon.level.mobPress(this);
    }
  }

  protected attackDelay(): number {
    return 1;
  }

  // 看得见时先放动画，放完再结算；看不见时马上结算。时间都是马上花掉。
  doAttack(enemy: Char): boolean {
    const visible = at(Dungeon.visible, this.pos);

    if (visible) {
      this.sprite.attack(enemy.pos);
    } else {
      this.attack(enemy);
    }

    this.spend(this.attackDelay());

    return !visible;
  }

  override onAttackComplete(): void {
    this.attack(present(this.enemy, '怪物的对手'));
    super.onAttackComplete();
  }

  override defenseSkill(_enemy: Char): number {
    return this.enemySeen && !this.paralysed ? this.defenseSkillValue : 0;
  }

  override defenseProc(enemy: Char, damage: number): number {
    if (!this.enemySeen && enemy === Dungeon.hero && Dungeon.hero.subClass === 'ASSASSIN') {
      const extra = Random.Int(1, damage);
      notify({ kind: 'wound', cell: this.pos });
      return damage + extra;
    }
    return damage;
  }

  aggro(ch: Char): void {
    this.enemy = ch;
  }

  override damage(dmg: number, src: object): void {
    classOf('Terror').recover(this);

    if (this.state === this.SLEEPEING) {
      this.state = this.WANDERING;
    }
    this.alerted = true;

    super.damage(dmg, src);
  }

  override destroy(): void {
    super.destroy();

    Dungeon.level.mobs.delete(this);

    if (Dungeon.hero.isAlive()) {
      if (this.hostile) {
        Statistics.enemiesSlain += 1;
        Badges.validateMonstersSlain();
        Statistics.qualifiedForNoKilling = false;

        if (Dungeon.nightMode) {
          Statistics.nightHunt += 1;
        } else {
          Statistics.nightHunt = 0;
        }
        Badges.validateNightHunter();
      }

      const exp = this.exp();
      if (exp > 0) {
        const text = t('Mob.exp', { exp: Utils.format('%+d', exp) });
        Dungeon.hero.sprite.showStatus('positive', text);
        Dungeon.hero.earnExp(exp);
      }
    }
  }

  exp(): number {
    return Dungeon.hero.lvl <= this.maxLvl ? this.EXP : 0;
  }

  override die(cause: object | null): void {
    super.die(cause);

    // 这时经验已经给了英雄，比较的是可能升过级的等级。
    if (Dungeon.hero.lvl <= this.maxLvl + 2) {
      this.dropLoot();
    }

    if (Dungeon.hero.isAlive() && !at(Dungeon.visible, this.pos)) {
      GLog.i(() => t('Mob.died'));
    }
  }

  protected dropLoot(): void {
    if (this.loot !== null && Random.Float() < this.lootChance) {
      let item: Item;
      if (typeof this.loot === 'string') {
        item = Generator.randomOf(this.loot);
      } else if (this.loot instanceof Item) {
        item = this.loot;
      } else {
        item = Generator.randomItem(this.loot);
      }
      Dungeon.level.drop(item, this.pos).dropped();
    }
  }

  // 英雄复活、关卡重置时留不留下。
  reset(): boolean {
    return false;
  }

  beckon(cell: number): void {
    this.notice();

    if (this.state !== this.HUNTING) {
      this.state = this.WANDERING;
    }
    this.target = cell;
  }

  description(): string {
    return t('Mob.description');
  }

  notice(): void {
    this.sprite.showAlert();
  }

  // line 返回喊的话。传函数是为了让日志记下那句话用的词条，见 GLog.ts。
  yell(line: () => string): void {
    GLog.n(() => t('Mob.yell', { name: this.name, line: line() }));
  }
}
