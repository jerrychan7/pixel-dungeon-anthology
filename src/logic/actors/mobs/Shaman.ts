// 对应 [Shaman.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/mobs/Shaman.java#Shaman,TIME_TO_ZAP,TXT_LIGHTNING_KILLED,damageRoll,attackSkill,dr,canAttack,doAttack,call,description,RESISTANCES,resistances)。
// 原版的 call 在闪电放完时执行，这里写成交给 sprite.zap 的函数。

import { Char } from '@logic/actors/Char';
import { Mob } from '@logic/actors/mobs/Mob';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { classSet } from '@logic/classes';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Electricity, LightningTrap } from '@logic/levels/traps/LightningTrap';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { notify, Random } from '@logic/outside';
import { at } from '@shared/at';
import { Utils } from '@shared/Utils';

const TIME_TO_ZAP = 2;

const TXT_LIGHTNING_KILLED = "%s's lightning bolt killed you...";

const RESISTANCES = classSet(() => [Electricity]);

export class Shaman extends Mob {
  constructor() {
    super();
    this.name = 'gnoll shaman';
    this.spriteId = 'ShamanSprite';

    this.HP = this.HT = 18;
    this.defenseSkillValue = 8;

    this.EXP = 6;
    this.maxLvl = 14;

    this.loot = 'SCROLL';
    this.lootChance = 0.33;
  }

  override damageRoll(): number {
    return Random.NormalIntRange(2, 6);
  }

  override attackSkill(_target: Char | null): number {
    return 11;
  }

  override dr(): number {
    return 4;
  }

  override canAttack(enemy: Char): boolean {
    return Ballistica.cast(this.pos, enemy.pos, false, true) === enemy.pos;
  }

  override doAttack(enemy: Char): boolean {
    if (LevelGrid.distance(this.pos, enemy.pos) <= 1) {
      return super.doAttack(enemy);
    }

    // 这时 fieldOfView 是萨满自己的视野，所以总是真，总要等闪电放完。
    const visible = at(LevelGrid.fieldOfView, this.pos) || at(LevelGrid.fieldOfView, enemy.pos);
    if (visible) {
      this.sprite.zap(enemy.pos, () => {
        this.next();
      });
    }

    this.spend(TIME_TO_ZAP);

    if (Char.hit(this, enemy, true)) {
      let dmg = Random.Int(2, 12);
      if (at(LevelGrid.water, enemy.pos) && !enemy.flying) {
        dmg = Math.trunc(dmg * 1.5);
      }
      enemy.damage(dmg, LightningTrap.LIGHTNING);

      enemy.sprite.burst('spark', 3, 'center');
      enemy.sprite.flash();

      if (enemy === Dungeon.hero) {
        notify({ kind: 'shake', strength: 2, seconds: 0.3 });

        if (!enemy.isAlive()) {
          Dungeon.fail(
            Utils.format(ResultDescriptions.MOB, Utils.indefinite(this.name), Dungeon.depth),
          );
          GLog.n(TXT_LIGHTNING_KILLED, this.name);
        }
      }
    } else {
      enemy.sprite.showStatus('neutral', enemy.defenseVerb());
    }

    return !visible;
  }

  override description(): string {
    return (
      'The most intelligent gnolls can master shamanistic magic. Gnoll shamans prefer ' +
      'battle spells to compensate for lack of might, not hesitating to use them ' +
      'on those who question their status in a tribe.'
    );
  }

  override resistances(): ReadonlySet<unknown> {
    return RESISTANCES();
  }
}
