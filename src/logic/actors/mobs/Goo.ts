// 对应 [Goo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Goo.java#Goo,PUMP_UP_DELAY,pumpedUp,jumped,damageRoll,attackSkill,dr,act,canAttack,attackProc,doAttack,call,attack,getCloser,move,die,notice,description,RESISTANCES,resistances)。

import type { Char } from '@logic/actors/Char';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Buff } from '@logic/actors/buffs/Buff';
import { Ooze } from '@logic/actors/buffs/Ooze';
import { Mob } from '@logic/actors/mobs/Mob';
import { Badges } from '@logic/Badges';
import { classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { GLog } from '@logic/GLog';
import { SkeletonKey } from '@logic/items/keys/SkeletonKey';
import { LloydsBeacon } from '@logic/items/LloydsBeacon';
import { ScrollOfPsionicBlast } from '@logic/items/scrolls/ScrollOfPsionicBlast';
import { Death } from '@logic/items/weapon/enchantments/Death';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { SewerBossLevel } from '@logic/levels/SewerBossLevel';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { Random } from '@logic/outside';
import { Statistics } from '@logic/Statistics';
import { at } from '@shared/at';

const PUMP_UP_DELAY = 2;

const RESISTANCES = classSet(() => [ToxicGas, Death, ScrollOfPsionicBlast]);

// 原版的强制类型转换：不在下水道首领层时抛错。
function sewerBossLevel(): SewerBossLevel {
  const level = Dungeon.level;
  if (!(level instanceof SewerBossLevel)) {
    throw new TypeError('软泥怪只能出现在下水道首领层。');
  }
  return level;
}

export class Goo extends Mob {
  private pumpedUp = false;
  // 这次蓄力攻击是不是跳过来的。
  private jumped = false;

  constructor() {
    super();
    this.name = Dungeon.depth === Statistics.deepestFloor ? 'Goo' : 'spawn of Goo';

    this.HP = this.HT = 80;
    this.EXP = 10;
    this.defenseSkillValue = 12;
    this.spriteId = 'GooSprite';

    this.loot = new LloydsBeacon();
    this.lootChance = 0.333;
  }

  override isBoss(): boolean {
    return true;
  }

  override damageRoll(): number {
    return this.pumpedUp ? Random.NormalIntRange(5, 30) : Random.NormalIntRange(2, 12);
  }

  override attackSkill(_target: Char | null): number {
    return this.pumpedUp && !this.jumped ? 30 : 15;
  }

  override dr(): number {
    return 2;
  }

  override act(): boolean {
    if (at(LevelGrid.water, this.pos) && this.HP < this.HT) {
      this.sprite.burst('healing', 1);
      this.HP += 1;
    }

    return super.act();
  }

  override canAttack(enemy: Char): boolean {
    return this.pumpedUp ? this.distance(enemy) <= 2 : super.canAttack(enemy);
  }

  override attackProc(enemy: Char, damage: number): number {
    if (Random.Int(3) === 0) {
      Buff.affect(enemy, Ooze);
      enemy.sprite.splash(0x000000, 5);
    }

    return damage;
  }

  override doAttack(enemy: Char): boolean {
    if (this.pumpedUp) {
      if (LevelGrid.adjacent(this.pos, enemy.pos)) {
        // 蓄力后不用跳，命中不减。
        this.jumped = false;
        return super.doAttack(enemy);
      }

      // 蓄力后跳过去，命中减半。
      this.jumped = true;
      if (Ballistica.cast(this.pos, enemy.pos, false, true) === enemy.pos) {
        return this.jumpAttack(enemy, at(Ballistica.trace, Ballistica.distance - 2));
      }

      this.sprite.idle();
      this.pumpedUp = false;
      return true;
    }

    if (Random.Int(3) > 0) {
      return super.doAttack(enemy);
    }

    this.pumpedUp = true;
    this.spend(PUMP_UP_DELAY);

    this.sprite.pumpUp();

    if (at(Dungeon.visible, this.pos)) {
      this.sprite.showStatus('negative', '!!!');
      GLog.n('Goo is pumping itself up!');
    }

    return true;
  }

  // 从 doAttack 里抽出来的。
  private jumpAttack(enemy: Char, dest: number): boolean {
    const afterJump = (): void => {
      this.move(dest);
      // move 里已经踩过一次，原版又踩一次。
      Dungeon.level.mobPress(this);
      // 原版不看返回值：落点看不见时当场结算，没有人调用 next()，等过跳跃的话世界会停住。
      super.doAttack(enemy);
    };

    if (at(Dungeon.visible, this.pos) || at(Dungeon.visible, dest)) {
      this.sprite.jump(this.pos, dest, afterJump);
      return false;
    }

    afterJump();
    return true;
  }

  override attack(enemy: Char): boolean {
    const result = super.attack(enemy);
    this.pumpedUp = false;
    return result;
  }

  override getCloser(target: number): boolean {
    this.pumpedUp = false;
    return super.getCloser(target);
  }

  override move(step: number): void {
    sewerBossLevel().seal();
    super.move(step);
  }

  override die(cause: object | null): void {
    super.die(cause);

    sewerBossLevel().unseal();

    GameScene.bossSlain();
    Dungeon.level.drop(new SkeletonKey(), this.pos).dropped();

    Badges.validateBossSlain();

    this.yell('glurp... glurp...');
  }

  override notice(): void {
    super.notice();
    this.yell('GLURP-GLURP!');
  }

  override description(): string {
    return (
      "Little known about The Goo. It's quite possible that it is not even a creature, but rather a " +
      'conglomerate of substances from the sewers that gained rudiments of free will.'
    );
  }

  override resistances(): ReadonlySet<unknown> {
    return RESISTANCES();
  }
}
