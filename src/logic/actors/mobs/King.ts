// 对应 [King.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/King.java#King,MAX_ARMY_SIZE,nextPedestal,PEDESTAL,storeInBundle,restoreFromBundle,damageRoll,attackSkill,dr,defenseVerb,getCloser,canAttack,canTryToSummon,attack,die,maxArmySize,summon,notice,description,RESISTANCES,resistances,IMMUNITIES,immunities,Undead,count,onAdd,onRemove,attackProc,damage)。

import type { Char } from '@logic/actors/Char';
import type { Bundle } from '@logic/Bundlable';
import { Actor } from '@logic/actors/Actor';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Buff } from '@logic/actors/buffs/Buff';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Vertigo } from '@logic/actors/buffs/Vertigo';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Mob } from '@logic/actors/mobs/Mob';
import { Assets } from '@content/Assets';
import { Badges } from '@logic/Badges';
import { classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { ArmorKit } from '@logic/items/ArmorKit';
import { SkeletonKey } from '@logic/items/keys/SkeletonKey';
import { ScrollOfPsionicBlast } from '@logic/items/scrolls/ScrollOfPsionicBlast';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { WandOfDisintegration } from '@logic/items/wands/WandOfDisintegration';
import { Death } from '@logic/items/weapon/enchantments/Death';
import { CityBossLevel } from '@logic/levels/CityBossLevel';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { notify, Random } from '@logic/outside';
import { PathFinder } from '@logic/PathFinder';
import { onReset } from '@logic/reset';
import { Statistics } from '@logic/Statistics';
import { at, setAt } from '@shared/at';

const MAX_ARMY_SIZE = 5;

const PEDESTAL = 'pedestal';

const RESISTANCES = classSet(() => [ToxicGas, Death, ScrollOfPsionicBlast, WandOfDisintegration]);
const IMMUNITIES = classSet(() => [Paralysis, Vertigo]);
const UNDEAD_IMMUNITIES = classSet(() => [Death, Paralysis]);

export class Undead extends Mob {
  // 现在有几个，加入和移出回合时改，造国王时清零。
  static count = 0;

  constructor() {
    super();
    this.name = 'undead dwarf';
    this.spriteId = 'UndeadSprite';

    this.HP = this.HT = 28;
    this.defenseSkillValue = 15;

    this.EXP = 0;

    this.state = this.WANDERING;
  }

  override onAdd(): void {
    Undead.count += 1;
    super.onAdd();
  }

  override onRemove(): void {
    Undead.count -= 1;
    super.onRemove();
  }

  override damageRoll(): number {
    return Random.NormalIntRange(12, 16);
  }

  override attackSkill(_target: Char | null): number {
    return 16;
  }

  override attackProc(enemy: Char, damage: number): number {
    if (Random.Int(MAX_ARMY_SIZE) === 0) {
      Buff.prolong(enemy, Paralysis, 1);
    }

    return damage;
  }

  override damage(dmg: number, src: object): void {
    super.damage(dmg, src);
    if (src instanceof ToxicGas) {
      src.clear(this.pos);
    }
  }

  override die(cause: object | null): void {
    super.die(cause);

    if (at(Dungeon.visible, this.pos)) {
      notify({ kind: 'sound', name: Assets.SND_BONES });
    }
  }

  override dr(): number {
    return 5;
  }

  override defenseVerb(): string {
    return 'blocked';
  }

  override description(): string {
    return (
      'These undead dwarves, risen by the will of the King of Dwarves, were members of his court. ' +
      'They appear as skeletons with a stunning amount of facial hair.'
    );
  }

  override immunities(): ReadonlySet<unknown> {
    return UNDEAD_IMMUNITIES();
  }
}

onReset(() => {
  Undead.count = 0;
});

export class King extends Mob {
  // 下一个要去的基座是不是左边那个。
  private nextPedestal = true;

  constructor() {
    super();
    this.name =
      Dungeon.depth === Statistics.deepestFloor ? 'King of Dwarves' : 'undead King of Dwarves';
    this.spriteId = 'KingSprite';

    this.HP = this.HT = 300;
    this.EXP = 40;
    this.defenseSkillValue = 25;

    // 读档也靠它：先造好全部怪物，进入关卡时亡灵再逐个加入、重新数出来。
    Undead.count = 0;
  }

  override isBoss(): boolean {
    return true;
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(PEDESTAL, this.nextPedestal);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.nextPedestal = bundle.getBoolean(PEDESTAL);
  }

  override damageRoll(): number {
    return Random.NormalIntRange(20, 38);
  }

  override attackSkill(_target: Char | null): number {
    return 32;
  }

  override dr(): number {
    return 14;
  }

  override defenseVerb(): string {
    return 'parried';
  }

  override getCloser(target: number): boolean {
    return this.canTryToSummon()
      ? super.getCloser(CityBossLevel.pedestal(this.nextPedestal))
      : super.getCloser(target);
  }

  override canAttack(enemy: Char): boolean {
    return this.canTryToSummon()
      ? this.pos === CityBossLevel.pedestal(this.nextPedestal)
      : LevelGrid.adjacent(this.pos, enemy.pos);
  }

  private canTryToSummon(): boolean {
    if (Undead.count < this.maxArmySize()) {
      const ch = Actor.findChar(CityBossLevel.pedestal(this.nextPedestal));
      return ch === this || ch === null;
    }
    return false;
  }

  override attack(enemy: Char): boolean {
    if (this.canTryToSummon() && this.pos === CityBossLevel.pedestal(this.nextPedestal)) {
      this.summon();
      return true;
    }
    if (Actor.findChar(CityBossLevel.pedestal(this.nextPedestal)) === enemy) {
      this.nextPedestal = !this.nextPedestal;
    }
    return super.attack(enemy);
  }

  override die(cause: object | null): void {
    GameScene.bossSlain();
    Dungeon.level.drop(new ArmorKit(), this.pos).dropped();
    Dungeon.level.drop(new SkeletonKey(), this.pos).dropped();

    super.die(cause);

    Badges.validateBossSlain();

    this.yell(
      `You cannot kill me, ${HeroClass.title(Dungeon.hero.heroClass)}... I am... immortal...`,
    );
  }

  private maxArmySize(): number {
    return 1 + Math.trunc((MAX_ARMY_SIZE * (this.HT - this.HP)) / this.HT);
  }

  private summon(): void {
    this.nextPedestal = !this.nextPedestal;

    this.sprite.start('scream', 0.4, 2, 'center');
    notify({ kind: 'sound', name: Assets.SND_CHALLENGE });

    const passable = [...LevelGrid.passable];
    for (const actor of Actor.all()) {
      if (actor.isChar()) {
        setAt(passable, actor.pos, false);
      }
    }

    const undeadsToSummon = this.maxArmySize() - Undead.count;
    PathFinder.buildDistanceMap(this.pos, passable, undeadsToSummon);
    setAt(PathFinder.distance, this.pos, PathFinder.UNREACHABLE);
    let dist = 1;

    for (let i = 0; i < undeadsToSummon; i += 1) {
      do {
        // 每次现读：亡灵落地可能触发植物，植物也会改写步数。
        const cell = PathFinder.distance.indexOf(dist);
        if (cell !== -1) {
          King.raise(cell);
          setAt(PathFinder.distance, cell, PathFinder.UNREACHABLE);
          break;
        }
        dist += 1;
      } while (dist < undeadsToSummon);
    }

    this.yell('Arise, slaves!');
  }

  // 从 summon 里抽出来的。
  private static raise(cell: number): void {
    const undead = new Undead();
    undead.pos = cell;
    GameScene.addMob(undead);

    WandOfBlink.appear(undead, cell);
    undead.sprite.rays(3, 0x000000, false);
  }

  override notice(): void {
    super.notice();
    this.yell('How dare you!');
  }

  override description(): string {
    return (
      'The last king of dwarves was known for his deep understanding of processes of life and death. ' +
      'He has persuaded members of his court to participate in a ritual, that should have granted them ' +
      'eternal youthfulness. In the end he was the only one, who got it - and an army of undead ' +
      'as a bonus.'
    );
  }

  override resistances(): ReadonlySet<unknown> {
    return RESISTANCES();
  }

  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}
