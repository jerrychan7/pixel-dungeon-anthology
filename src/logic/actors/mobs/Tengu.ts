// 对应 [Tengu.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Tengu.java#Tengu,JUMP_DELAY,timeToJump,damageRoll,attackSkill,dr,die,getCloser,canAttack,doAttack,jump,notice,description,RESISTANCES,resistances)。

import type { Char } from '@logic/actors/Char';
import { Actor } from '@logic/actors/Actor';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Poison } from '@logic/actors/buffs/Poison';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Mob } from '@logic/actors/mobs/Mob';
import { Badge } from '@content/Badge';
import { Assets } from '@content/Assets';
import { Badges } from '@logic/Badges';
import { classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { SkeletonKey } from '@logic/items/keys/SkeletonKey';
import { ScrollOfMagicMapping } from '@logic/items/scrolls/ScrollOfMagicMapping';
import { ScrollOfPsionicBlast } from '@logic/items/scrolls/ScrollOfPsionicBlast';
import { TomeOfMastery } from '@logic/items/TomeOfMastery';
import { Death } from '@logic/items/weapon/enchantments/Death';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { notify, Random } from '@logic/outside';
import { Statistics } from '@logic/Statistics';
import { at } from '@shared/at';

const JUMP_DELAY = 5;

const RESISTANCES = classSet(() => [ToxicGas, Poison, Death, ScrollOfPsionicBlast]);

const MASTERY_BADGES: Readonly<Record<HeroClass, Badge>> = {
  WARRIOR: Badge.MASTERY_WARRIOR,
  MAGE: Badge.MASTERY_MAGE,
  ROGUE: Badge.MASTERY_ROGUE,
  HUNTRESS: Badge.MASTERY_HUNTRESS,
};

export class Tengu extends Mob {
  private timeToJump = JUMP_DELAY;

  constructor() {
    super();
    this.name = Dungeon.depth === Statistics.deepestFloor ? 'Tengu' : 'memory of Tengu';
    this.spriteId = 'TenguSprite';

    this.HP = this.HT = 120;
    this.EXP = 20;
    this.defenseSkillValue = 20;
  }

  override isBoss(): boolean {
    return true;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(8, 15);
  }

  override attackSkill(_target: Char | null): number {
    return 20;
  }

  override dr(): number {
    return 5;
  }

  override die(cause: object | null): void {
    // 精通徽章已经得到、还没有子职业的，开局就带着书。
    if (
      !Badges.isUnlocked(MASTERY_BADGES[Dungeon.hero.heroClass]) ||
      Dungeon.hero.subClass !== 'NONE'
    ) {
      Dungeon.level.drop(new TomeOfMastery(), this.pos).dropped();
    }

    GameScene.bossSlain();
    Dungeon.level.drop(new SkeletonKey(), this.pos).dropped();
    super.die(cause);

    Badges.validateBossSlain();

    this.yell('Free at last...');
  }

  override getCloser(target: number): boolean {
    if (at(LevelGrid.fieldOfView, target)) {
      this.jump();
      return true;
    }
    return super.getCloser(target);
  }

  override canAttack(enemy: Char): boolean {
    return Ballistica.cast(this.pos, enemy.pos, false, true) === enemy.pos;
  }

  override doAttack(enemy: Char): boolean {
    this.timeToJump -= 1;
    if (this.timeToJump <= 0 && LevelGrid.adjacent(this.pos, enemy.pos)) {
      this.jump();
      return true;
    }
    return super.doAttack(enemy);
  }

  private jump(): void {
    this.timeToJump = JUMP_DELAY;

    for (let i = 0; i < 4; i += 1) {
      let trapPos: number;
      do {
        trapPos = Random.Int(LevelGrid.LENGTH);
      } while (!at(LevelGrid.fieldOfView, trapPos) || !at(LevelGrid.passable, trapPos));

      if (at(Dungeon.level.map, trapPos) === Terrain.INACTIVE_TRAP) {
        Dungeon.level.set(trapPos, Terrain.POISON_TRAP);
        GameScene.updateMap(trapPos);
        ScrollOfMagicMapping.discover(trapPos);
      }
    }

    let newPos: number;
    do {
      newPos = Random.Int(LevelGrid.LENGTH);
    } while (
      !at(LevelGrid.fieldOfView, newPos) ||
      !at(LevelGrid.passable, newPos) ||
      (this.enemy !== null && LevelGrid.adjacent(newPos, this.enemy.pos)) ||
      Actor.findChar(newPos) !== null
    );

    // 先通知移动，再改位置。
    this.startMove(this.pos, newPos);
    this.move(newPos);

    if (at(Dungeon.visible, newPos)) {
      notify({
        kind: 'particles',
        at: { cell: newPos, part: 'area' },
        name: 'wool',
        count: 6,
        interval: 0,
      });
      notify({ kind: 'sound', name: Assets.SND_PUFF });
    }

    this.spend(1 / this.speed());
  }

  override notice(): void {
    super.notice();
    this.yell(`Gotcha, ${HeroClass.title(Dungeon.hero.heroClass)}!`);
  }

  override description(): string {
    return (
      'Tengu are members of the ancient assassins clan, which is also called Tengu. ' +
      'These assassins are noted for extensive use of shuriken and traps.'
    );
  }

  override resistances(): ReadonlySet<unknown> {
    return RESISTANCES();
  }
}
