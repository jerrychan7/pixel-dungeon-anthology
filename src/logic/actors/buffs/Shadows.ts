// 对应 [Shadows.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Shadows.java#Shadows,left,LEFT,storeInBundle,restoreFromBundle,attachTo,detach,act,prolong,icon,toString)。

import { t } from '@logic/actors/buffs/i18n';
import type { Char } from '@logic/actors/Char';
import type { Bundle } from '@logic/Bundlable';
import { Actor } from '@logic/actors/Actor';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { Dungeon } from '@logic/Dungeon';
import { notify } from '@logic/outside';
import { Assets } from '@content/Assets';
import { BuffIcon } from '@content/BuffIcon';

const LEFT = 'left';

export class Shadows extends Invisibility {
  // 还能行动几次，不是时间。
  protected left = 0;

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(LEFT, this.left);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.left = bundle.getFloat(LEFT);
  }

  override attachTo(target: Char): boolean {
    if (super.attachTo(target)) {
      notify({ kind: 'sound', name: Assets.SND_MELD });
      Dungeon.observe();
      return true;
    }
    return false;
  }

  override detach(): void {
    super.detach();
    Dungeon.observe();
  }

  override act(): boolean {
    if (this.target.isAlive()) {
      this.spend(Actor.TICK * 2);

      this.left -= 1;
      if (this.left <= 0 || Dungeon.hero.visibleEnemies() > 0) {
        this.detach();
      }
    } else {
      this.detach();
    }

    return true;
  }

  // 挂上以后都要接着调用。和 Buff 的静态方法 prolong 不是一回事。
  prolong(): void {
    this.left = 2;
  }

  override icon(): number {
    return BuffIcon.SHADOWS;
  }

  override toString(): string {
    return t('Shadows.name');
  }
}
