// 对应 [DM300.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/DM300.java#DM300,damageRoll,attackSkill,dr,act,move,die,notice,description,RESISTANCES,resistances,IMMUNITIES,immunities)。

import type { Char } from '@logic/actors/Char';
import { Actor } from '@logic/actors/Actor';
import { Blob } from '@logic/actors/blobs/Blob';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Buff } from '@logic/actors/buffs/Buff';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Mob } from '@logic/actors/mobs/Mob';
import { Assets } from '@content/Assets';
import { Badges } from '@logic/Badges';
import { classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { GLog } from '@logic/GLog';
import { SkeletonKey } from '@logic/items/keys/SkeletonKey';
import { RingOfThorns } from '@logic/items/rings/RingOfThorns';
import { ScrollOfPsionicBlast } from '@logic/items/scrolls/ScrollOfPsionicBlast';
import { Death } from '@logic/items/weapon/enchantments/Death';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { notify, Random } from '@logic/outside';
import { Statistics } from '@logic/Statistics';
import { at } from '@shared/at';

const RESISTANCES = classSet(() => [Death, ScrollOfPsionicBlast]);
const IMMUNITIES = classSet(() => [ToxicGas]);

export class DM300 extends Mob {
  constructor() {
    super();
    this.name = Dungeon.depth === Statistics.deepestFloor ? 'DM-300' : 'DM-350';
    this.spriteId = 'DM300Sprite';

    this.HP = this.HT = 200;
    this.EXP = 30;
    this.defenseSkillValue = 18;

    this.loot = new RingOfThorns().random();
    this.lootChance = 0.333;
  }

  override isBoss(): boolean {
    return true;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(18, 24);
  }

  override attackSkill(_target: Char | null): number {
    return 28;
  }

  override dr(): number {
    return 10;
  }

  override act(): boolean {
    GameScene.addBlob(Blob.seed(this.pos, 30, ToxicGas));
    return super.act();
  }

  // 下面都用参数 step，不用 pos：眩晕时两者可能不同。
  override move(step: number): void {
    super.move(step);

    if (at(Dungeon.level.map, step) === Terrain.INACTIVE_TRAP && this.HP < this.HT) {
      this.HP += Random.Int(1, this.HT - this.HP);
      this.sprite.burst('elmo', 5);

      if (at(Dungeon.visible, step) && Dungeon.hero.isAlive()) {
        GLog.n('DM-300 repairs itself!');
      }
    }

    const { WIDTH } = LevelGrid;
    const cells = [
      step - 1,
      step + 1,
      step - WIDTH,
      step + WIDTH,
      step - 1 - WIDTH,
      step - 1 + WIDTH,
      step + 1 - WIDTH,
      step + 1 + WIDTH,
    ];
    const cell = at(cells, Random.Int(cells.length));

    if (at(Dungeon.visible, cell)) {
      notify({
        kind: 'particles',
        at: { cell, part: 'area' },
        name: 'rock',
        count: 10,
        interval: 0.07,
      });
      notify({ kind: 'shake', strength: 3, seconds: 0.7 });
      notify({ kind: 'sound', name: Assets.SND_ROCKS });

      if (at(LevelGrid.water, cell)) {
        notify({ kind: 'ripple', cell });
      } else if (at(Dungeon.level.map, cell) === Terrain.EMPTY) {
        Dungeon.level.set(cell, Terrain.EMPTY_DECO);
        GameScene.updateMap(cell);
      }
    }

    const ch = Actor.findChar(cell);
    if (ch !== null && ch !== this) {
      Buff.prolong(ch, Paralysis, 2);
    }
  }

  override die(cause: object | null): void {
    super.die(cause);

    GameScene.bossSlain();
    Dungeon.level.drop(new SkeletonKey(), this.pos).dropped();

    Badges.validateBossSlain();

    this.yell('Mission failed. Shutting down.');
  }

  override notice(): void {
    super.notice();
    this.yell('Unauthorised personnel detected.');
  }

  override description(): string {
    return (
      'This machine was created by the Dwarves several centuries ago. Later, Dwarves started to replace machines with ' +
      'golems, elementals and even demons. Eventually it led their civilization to the decline. The DM-300 and similar ' +
      'machines were typically used for construction and mining, and in some cases, for city defense.'
    );
  }

  override resistances(): ReadonlySet<unknown> {
    return RESISTANCES();
  }

  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}
