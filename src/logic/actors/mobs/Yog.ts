// 对应 [Yog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Yog.java#Yog,TXT_DESC,fistsCount,spawnFists,damage,defenseProc,beckon,die,notice,description,IMMUNITIES,immunities,RottingFist,REGENERATION,attackSkill,damageRoll,dr,attackProc,act,RESISTANCES,resistances,BurningFist,canAttack,attack,Larva)。

import { t as charText } from '@logic/actors/i18n';
import { t } from '@logic/actors/mobs/i18n';
import { Actor } from '@logic/actors/Actor';
import { Blob } from '@logic/actors/blobs/Blob';
import { Fire } from '@logic/actors/blobs/Fire';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Amok } from '@logic/actors/buffs/Amok';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { Charm } from '@logic/actors/buffs/Charm';
import { Ooze } from '@logic/actors/buffs/Ooze';
import { Poison } from '@logic/actors/buffs/Poison';
import { Sleep } from '@logic/actors/buffs/Sleep';
import { Terror } from '@logic/actors/buffs/Terror';
import { Vertigo } from '@logic/actors/buffs/Vertigo';
import { Char } from '@logic/actors/Char';
import { Mob } from '@logic/actors/mobs/Mob';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { Pushing } from '@logic/effects/Pushing';
import { GameScene } from '@logic/GameScene';
import { GLog } from '@logic/GLog';
import { SkeletonKey } from '@logic/items/keys/SkeletonKey';
import { ScrollOfPsionicBlast } from '@logic/items/scrolls/ScrollOfPsionicBlast';
import { Death } from '@logic/items/weapon/enchantments/Death';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { Random } from '@logic/outside';
import { onReset } from '@logic/reset';
import { Statistics } from '@logic/Statistics';
import { at } from '@shared/at';
import { Utils } from '@shared/Utils';

const REGENERATION = 4;

const YOG_IMMUNITIES = classSet(() => [
  Death,
  Terror,
  Amok,
  Charm,
  Sleep,
  Burning,
  ToxicGas,
  ScrollOfPsionicBlast,
]);
const FIST_RESISTANCES = classSet(() => [ToxicGas, Death, ScrollOfPsionicBlast]);
const ROTTING_FIST_IMMUNITIES = classSet(() => [Amok, Sleep, Terror, Poison, Vertigo]);
const BURNING_FIST_IMMUNITIES = classSet(() => [Amok, Sleep, Terror, Burning]);

// 造拳头时加，拳头死时减。和原版一样，开新局、读档都不清零，见
// [原版的行为问题](/docs/research/bosses.md#原版的行为问题)。
let fistsCount = 0;

onReset(() => {
  fistsCount = 0;
});

const ROTTING_NAME = () => t('RottingFist.name');

export class RottingFist extends Mob {
  constructor() {
    super();
    this.nameText = ROTTING_NAME;
    this.spriteId = 'RottingFistSprite';

    this.HP = this.HT = 300;
    this.defenseSkillValue = 25;

    this.EXP = 0;

    this.state = this.WANDERING;

    fistsCount += 1;
  }

  override isBoss(): boolean {
    return true;
  }

  override die(cause: object | null): void {
    super.die(cause);
    fistsCount -= 1;
  }

  override attackSkill(_target: Char | null): number {
    return 36;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(24, 36);
  }

  override dr(): number {
    return 15;
  }

  override attackProc(enemy: Char, damage: number): number {
    if (Random.Int(3) === 0) {
      Buff.affect(enemy, Ooze);
      enemy.sprite.splash(0x000000, 5);
    }

    return damage;
  }

  override act(): boolean {
    if (at(LevelGrid.water, this.pos) && this.HP < this.HT) {
      this.sprite.burst('shadowUp', 2);
      // 和原版一样不检查上限，可能超过 HT。
      this.HP += REGENERATION;
    }

    return super.act();
  }

  override description(): string {
    return t('Yog.desc');
  }

  override resistances(): ReadonlySet<unknown> {
    return FIST_RESISTANCES();
  }

  override immunities(): ReadonlySet<unknown> {
    return ROTTING_FIST_IMMUNITIES();
  }
}

const BURNING_NAME = () => t('BurningFist.name');

export class BurningFist extends Mob {
  constructor() {
    super();
    this.nameText = BURNING_NAME;
    this.spriteId = 'BurningFistSprite';

    this.HP = this.HT = 200;
    this.defenseSkillValue = 25;

    this.EXP = 0;

    this.state = this.WANDERING;

    fistsCount += 1;
  }

  override isBoss(): boolean {
    return true;
  }

  override die(cause: object | null): void {
    super.die(cause);
    fistsCount -= 1;
  }

  override attackSkill(_target: Char | null): number {
    return 36;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(20, 32);
  }

  override dr(): number {
    return 15;
  }

  override canAttack(enemy: Char): boolean {
    return Ballistica.cast(this.pos, enemy.pos, false, true) === enemy.pos;
  }

  override attack(enemy: Char): boolean {
    if (LevelGrid.adjacent(this.pos, enemy.pos)) {
      return super.attack(enemy);
    }

    // doAttack 已经花过一次，远程攻击一共花两次。
    this.spend(this.attackDelay());

    if (Char.hit(this, enemy, true)) {
      const dmg = this.damageRoll();
      enemy.damage(dmg, this);

      enemy.sprite.bloodBurstA(this.sprite, dmg);
      enemy.sprite.flash();

      if (!enemy.isAlive() && enemy === Dungeon.hero) {
        Dungeon.fail(Utils.format(ResultDescriptions.BOSS, this.name, Dungeon.depth));
        GLog.n(charText('Char.kill', { name: this.name }));
      }
      return true;
    }

    enemy.sprite.showStatus('neutral', enemy.defenseVerb());
    return false;
  }

  override act(): boolean {
    for (const ofs of LevelGrid.NEIGHBOURS9) {
      GameScene.addBlob(Blob.seed(this.pos + ofs, 2, Fire));
    }

    return super.act();
  }

  override description(): string {
    return t('Yog.desc');
  }

  override resistances(): ReadonlySet<unknown> {
    return FIST_RESISTANCES();
  }

  override immunities(): ReadonlySet<unknown> {
    return BURNING_FIST_IMMUNITIES();
  }
}

const LARVA_NAME = () => t('Larva.name');

export class Larva extends Mob {
  constructor() {
    super();
    this.nameText = LARVA_NAME;
    this.spriteId = 'LarvaSprite';

    this.HP = this.HT = 25;
    this.defenseSkillValue = 20;

    this.EXP = 0;

    this.state = this.HUNTING;
  }

  override attackSkill(_target: Char | null): number {
    return 30;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(15, 20);
  }

  override dr(): number {
    return 8;
  }

  override description(): string {
    return t('Yog.desc');
  }
}

function isFist(mob: Mob): boolean {
  return mob instanceof BurningFist || mob instanceof RottingFist;
}

const NAME = () => t('Yog.name');
const OTHER_NAME = () => t('Yog.otherName');

export class Yog extends Mob {
  constructor() {
    super();
    this.nameText = Dungeon.depth === Statistics.deepestFloor ? NAME : OTHER_NAME;
    this.spriteId = 'YogSprite';

    this.HP = this.HT = 300;

    this.EXP = 50;

    this.state = this.PASSIVE;
  }

  override isBoss(): boolean {
    return true;
  }

  spawnFists(): void {
    const fist1 = new RottingFist();
    const fist2 = new BurningFist();

    do {
      fist1.pos = this.pos + at(LevelGrid.NEIGHBOURS8, Random.Int(8));
      fist2.pos = this.pos + at(LevelGrid.NEIGHBOURS8, Random.Int(8));
    } while (
      !at(LevelGrid.passable, fist1.pos) ||
      !at(LevelGrid.passable, fist2.pos) ||
      fist1.pos === fist2.pos
    );

    GameScene.addMob(fist1);
    GameScene.addMob(fist2);
  }

  override damage(dmg: number, src: object): void {
    let shared = dmg;
    if (fistsCount > 0) {
      for (const mob of Dungeon.level.mobs) {
        if (isFist(mob)) {
          mob.beckon(this.pos);
        }
      }

      // 是右移，不是除以拳头的个数。
      shared >>= fistsCount;
    }

    super.damage(shared, src);
  }

  override defenseProc(enemy: Char, damage: number): number {
    const spawnPoints = LevelGrid.NEIGHBOURS8.map((ofs) => this.pos + ofs).filter(
      (p) => Actor.findChar(p) === null && (at(LevelGrid.passable, p) || at(LevelGrid.avoid, p)),
    );

    const spawnPoint = Random.elementOfCollection(spawnPoints);
    if (spawnPoint !== null) {
      const larva = new Larva();
      larva.pos = spawnPoint;

      GameScene.addMob(larva);
      Actor.addDelayed(new Pushing(larva, this.pos, larva.pos), -1);
    }

    return super.defenseProc(enemy, damage);
  }

  override beckon(_cell: number): void {
    // 不理会召唤。
  }

  override die(cause: object | null): void {
    // 遍历途中会从 mobs 里删，先复制。
    const mobs = [...Dungeon.level.mobs];
    for (const mob of mobs) {
      if (isFist(mob)) {
        mob.die(cause);
      }
    }

    GameScene.bossSlain();
    Dungeon.level.drop(new SkeletonKey(), this.pos).dropped();
    super.die(cause);

    this.yell('...');
  }

  override notice(): void {
    super.notice();
    this.yell(t('Yog.hope'));
  }

  override description(): string {
    return t('Yog.desc');
  }

  override immunities(): ReadonlySet<unknown> {
    return YOG_IMMUNITIES();
  }
}
