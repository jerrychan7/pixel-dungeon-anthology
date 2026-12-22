// 对应 [Warlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Warlock.java#Warlock,TIME_TO_ZAP,TXT_SHADOWBOLT_KILLED,damageRoll,attackSkill,dr,canAttack,doAttack,zap,onZapComplete,description,RESISTANCES,resistances)。
// 原版的 call 没有代码调用，不移植。

import { Buff } from '@logic/actors/buffs/Buff';
import { Weakness } from '@logic/actors/buffs/Weakness';
import { Char } from '@logic/actors/Char';
import { Mob } from '@logic/actors/mobs/Mob';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Death } from '@logic/items/weapon/enchantments/Death';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { Random } from '@logic/outside';
import { at, present } from '@shared/at';
import { Utils } from '@shared/Utils';

const TIME_TO_ZAP = 1;

const TXT_SHADOWBOLT_KILLED = "%s's shadow bolt killed you...";

const RESISTANCES = classSet(() => [Death]);

export class Warlock extends Mob {
  constructor() {
    super();
    this.name = 'dwarf warlock';
    this.spriteId = 'WarlockSprite';

    this.HP = this.HT = 70;
    this.defenseSkillValue = 18;

    this.EXP = 11;
    this.maxLvl = 21;

    this.loot = 'POTION';
    this.lootChance = 0.83;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(12, 20);
  }

  override attackSkill(_target: Char | null): number {
    return 25;
  }

  override dr(): number {
    return 8;
  }

  override canAttack(enemy: Char): boolean {
    return Ballistica.cast(this.pos, enemy.pos, false, true) === enemy.pos;
  }

  override doAttack(enemy: Char): boolean {
    if (LevelGrid.adjacent(this.pos, enemy.pos)) {
      return super.doAttack(enemy);
    }

    // 这时 fieldOfView 是术士自己的视野，所以总是真，总要等暗影弹飞到。
    const visible = at(LevelGrid.fieldOfView, this.pos) || at(LevelGrid.fieldOfView, enemy.pos);
    if (visible) {
      this.sprite.zap(enemy.pos, () => {
        this.onZapComplete();
      });
    } else {
      this.zap();
    }

    return !visible;
  }

  // 打的是执行这一刻的对手。
  private zap(): void {
    this.spend(TIME_TO_ZAP);

    const enemy = present(this.enemy, '术士的对手');
    if (Char.hit(this, enemy, true)) {
      if (enemy === Dungeon.hero && Random.Int(2) === 0) {
        Buff.prolong(enemy, Weakness, Weakness.duration(enemy));
      }

      const dmg = Random.Int(12, 18);
      enemy.damage(dmg, this);

      if (!enemy.isAlive() && enemy === Dungeon.hero) {
        Dungeon.fail(
          Utils.format(ResultDescriptions.MOB, Utils.indefinite(this.name), Dungeon.depth),
        );
        GLog.n(TXT_SHADOWBOLT_KILLED, this.name);
      }
    } else {
      enemy.sprite.showStatus('neutral', enemy.defenseVerb());
    }
  }

  onZapComplete(): void {
    this.zap();
    this.next();
  }

  override description(): string {
    return (
      "When dwarves' interests have shifted from engineering to arcane arts, " +
      'warlocks have come to power in the city. They started with elemental magic, ' +
      'but soon switched to demonology and necromancy.'
    );
  }

  override resistances(): ReadonlySet<unknown> {
    return RESISTANCES();
  }
}
