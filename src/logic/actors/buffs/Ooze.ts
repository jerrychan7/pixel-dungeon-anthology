// 对应 [Ooze.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Ooze.java#Ooze,TXT_HERO_KILLED,damage,icon,toString,act)。

import { t } from '@logic/actors/buffs/i18n';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { BuffIcon } from '@content/BuffIcon';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { at } from '@shared/at';
import { Utils } from '@shared/Utils';

export class Ooze extends Buff {
  damage = 1;

  override icon(): number {
    return BuffIcon.OOZE;
  }

  override toString(): string {
    return t('Ooze.name');
  }

  override act(): boolean {
    const target = this.target;
    if (target.isAlive()) {
      target.damage(this.damage, this);
      if (!target.isAlive() && target === Dungeon.hero) {
        Dungeon.fail(Utils.format(ResultDescriptions.OOZE, Dungeon.depth));
        GLog.n(() => t('Ooze.killed', { name: this.toString() }));
      }
      this.spend(Actor.TICK);
    }
    if (at(LevelGrid.water, target.pos)) {
      this.detach();
    }
    return true;
  }
}
