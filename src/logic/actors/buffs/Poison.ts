// 对应 [Poison.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Poison.java#Poison,left,LEFT,storeInBundle,restoreFromBundle,set,icon,toString,act,durationFactor,onDeath)。

import { t } from '@logic/actors/buffs/i18n';
import type { Char } from '@logic/actors/Char';
import type { Doom } from '@logic/actors/hero/HeroDeath';
import type { Bundle } from '@logic/Bundlable';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Resistance } from '@logic/items/rings/RingOfElements';
import { BuffIcon } from '@content/BuffIcon';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { Utils } from '@shared/Utils';

const LEFT = 'left';

export class Poison extends Buff implements Doom {
  protected left = 0;

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(LEFT, this.left);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.left = bundle.getFloat(LEFT);
  }

  // 挂上以后都要接着调用。直接覆盖，更短也覆盖。
  set(duration: number): void {
    this.left = duration;
  }

  override icon(): number {
    return BuffIcon.POISON;
  }

  override toString(): string {
    return t('Poison.name');
  }

  override act(): boolean {
    if (this.target.isAlive()) {
      this.target.damage(Math.trunc(this.left / 3) + 1, this);
      this.spend(Actor.TICK);

      this.left -= Actor.TICK;
      if (this.left <= 0) {
        this.detach();
      }
    } else {
      this.detach();
    }

    return true;
  }

  static override durationFactor(ch: Char): number {
    const r = ch.buff(Resistance);
    return r !== null ? r.durationFactor() : 1;
  }

  onDeath(): void {
    Badges.validateDeathFromPoison();

    Dungeon.fail(Utils.format(ResultDescriptions.POISON, Dungeon.depth));
    GLog.n(() => t('Poison.death'));
  }
}
