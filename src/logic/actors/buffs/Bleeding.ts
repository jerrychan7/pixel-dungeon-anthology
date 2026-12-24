// 对应 [Bleeding.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Bleeding.java#Bleeding,level,LEVEL,storeInBundle,restoreFromBundle,set,icon,toString,act)。

import { t } from '@logic/actors/buffs/i18n';
import type { Bundle } from '@logic/Bundlable';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Random } from '@logic/outside';
import { BuffIcon } from '@content/BuffIcon';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { Utils } from '@shared/Utils';

const LEVEL = 'level';

export class Bleeding extends Buff {
  protected level = 0;

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(LEVEL, this.level);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.level = bundle.getInt(LEVEL);
  }

  // 直接覆盖，更轻也覆盖。
  set(level: number): void {
    this.level = level;
  }

  override icon(): number {
    return BuffIcon.BLEEDING;
  }

  override toString(): string {
    return t('Bleeding.name');
  }

  override act(): boolean {
    const target = this.target;
    if (target.isAlive()) {
      this.level = Random.Int(Math.trunc(this.level / 2), this.level);
      if (this.level > 0) {
        target.damage(this.level, this);
        // 看不看得见由画面判断。
        target.sprite.splash(
          { bloodOf: target.sprite.ref },
          Math.min(Math.trunc((10 * this.level) / target.HT), 10),
          true,
        );

        if (target === Dungeon.hero && !target.isAlive()) {
          Dungeon.fail(Utils.format(ResultDescriptions.BLEEDING, Dungeon.depth));
          GLog.n(() => t('Bleeding.death'));
        }

        this.spend(Actor.TICK);
      } else {
        this.detach();
      }
    } else {
      this.detach();
    }

    return true;
  }
}
