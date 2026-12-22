// 对应 [Swarm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Swarm.java#Swarm,SPLIT_DELAY,generation,GENERATION,storeInBundle,restoreFromBundle,damageRoll,defenseProc,attackSkill,defenseVerb,split,dropLoot,description)。

import type { Char } from '@logic/actors/Char';
import type { Bundle } from '@logic/Bundlable';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { Poison } from '@logic/actors/buffs/Poison';
import { Mob } from '@logic/actors/mobs/Mob';
import { Dungeon } from '@logic/Dungeon';
import { Pushing } from '@logic/effects/Pushing';
import { GameScene } from '@logic/GameScene';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { Door } from '@logic/levels/features/Door';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';
import { at, present } from '@shared/at';

const SPLIT_DELAY = 1;

const GENERATION = 'generation';

export class Swarm extends Mob {
  generation = 0;

  constructor() {
    super();
    this.name = 'swarm of flies';
    this.spriteId = 'SwarmSprite';

    this.HP = this.HT = 80;
    this.defenseSkillValue = 5;

    this.maxLvl = 10;

    this.flying = true;
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(GENERATION, this.generation);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.generation = bundle.getInt(GENERATION);
  }

  override damageRoll(): number {
    return Random.NormalIntRange(1, 4);
  }

  // 和原版一样不调用父类，所以刺客偷袭它没有加成。
  override defenseProc(_enemy: Char, damage: number): number {
    if (this.HP >= damage + 2) {
      const neighbours = [
        this.pos + 1,
        this.pos - 1,
        this.pos + LevelGrid.WIDTH,
        this.pos - LevelGrid.WIDTH,
      ];
      const candidates = neighbours.filter(
        (n) => at(LevelGrid.passable, n) && Actor.findChar(n) === null,
      );

      if (candidates.length > 0) {
        const clone = this.split();
        clone.HP = Math.trunc((this.HP - damage) / 2);
        clone.pos = present(Random.elementOfCollection(candidates), '分裂的位置');
        clone.state = clone.HUNTING;

        if (at(Dungeon.level.map, clone.pos) === Terrain.DOOR) {
          Door.enter(clone.pos);
        }

        GameScene.addMob(clone, SPLIT_DELAY);
        Actor.addDelayed(new Pushing(clone, this.pos, clone.pos), -1);

        this.HP -= clone.HP;
      }
    }

    return damage;
  }

  override attackSkill(_target: Char | null): number {
    return 12;
  }

  override defenseVerb(): string {
    return 'evaded';
  }

  private split(): Swarm {
    const clone = new Swarm();
    clone.generation = this.generation + 1;
    if (this.buff(Burning) !== null) {
      Buff.affect(clone, Burning).reignite(clone);
    }
    if (this.buff(Poison) !== null) {
      Buff.affect(clone, Poison).set(2);
    }
    return clone;
  }

  override dropLoot(): void {
    if (Random.Int(5 * (this.generation + 1)) === 0) {
      Dungeon.level.drop(new PotionOfHealing(), this.pos).dropped();
    }
  }

  override description(): string {
    return (
      'The deadly swarm of flies buzzes angrily. Every non-magical attack ' +
      'will split it into two smaller but equally dangerous swarms.'
    );
  }
}
