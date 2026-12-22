// 对应 [Wraith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Wraith.java#Wraith,SPAWN_DELAY,level,LEVEL,storeInBundle,restoreFromBundle,damageRoll,attackSkill,adjustStats,defenseVerb,reset,description,spawnAround,spawnAt,IMMUNITIES,immunities)。

import type { Char } from '@logic/actors/Char';
import type { Bundle } from '@logic/Bundlable';
import { Actor } from '@logic/actors/Actor';
import { Terror } from '@logic/actors/buffs/Terror';
import { Mob } from '@logic/actors/mobs/Mob';
import { classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { Death } from '@logic/items/weapon/enchantments/Death';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Random } from '@logic/outside';
import { at } from '@shared/at';

const SPAWN_DELAY = 2;

const LEVEL = 'level';

const IMMUNITIES = classSet(() => [Death, Terror]);

export class Wraith extends Mob {
  private level = 0;

  constructor() {
    super();
    this.name = 'wraith';
    this.spriteId = 'WraithSprite';

    this.HP = this.HT = 1;
    this.EXP = 0;

    this.flying = true;
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(LEVEL, this.level);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.adjustStats(bundle.getInt(LEVEL));
  }

  override damageRoll(): number {
    return Random.NormalIntRange(1, 3 + this.level);
  }

  // 不读参数，adjustStats 会传 null。
  override attackSkill(_target: Char | null): number {
    return 10 + this.level;
  }

  adjustStats(level: number): void {
    this.level = level;
    this.defenseSkillValue = this.attackSkill(null) * 5;
    this.enemySeen = true;
  }

  override defenseVerb(): string {
    return 'evaded';
  }

  override reset(): boolean {
    this.state = this.WANDERING;
    return true;
  }

  override description(): string {
    return (
      'A wraith is a vengeful spirit of a sinner, whose grave or tomb was disturbed. ' +
      'Being an ethereal entity, it is very hard to hit with a regular weapon.'
    );
  }

  static spawnAround(pos: number): void {
    for (const n of LevelGrid.NEIGHBOURS4) {
      const cell = pos + n;
      if (at(LevelGrid.passable, cell) && Actor.findChar(cell) === null) {
        Wraith.spawnAt(cell);
      }
    }
  }

  // 格子走不了或者有角色时，返回 null。
  static spawnAt(pos: number): Wraith | null {
    if (!at(LevelGrid.passable, pos) || Actor.findChar(pos) !== null) {
      return null;
    }

    const w = new Wraith();
    w.adjustStats(Dungeon.depth);
    w.pos = pos;
    w.state = w.HUNTING;
    GameScene.addMob(w, SPAWN_DELAY, { fadeIn: 0.5 });

    w.sprite.burst('shadowCurse', 5);

    return w;
  }

  override immunities(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}
