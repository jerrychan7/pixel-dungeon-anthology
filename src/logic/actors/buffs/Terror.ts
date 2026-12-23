// 对应 [Terror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Terror.java#Terror,DURATION,object,OBJECT,storeInBundle,restoreFromBundle,icon,toString,recover)。

import { t } from '@logic/actors/buffs/i18n';
import type { Char } from '@logic/actors/Char';
import type { Bundle } from '@logic/Bundlable';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { BuffIcon } from '@content/BuffIcon';

const OBJECT = 'object';

export class Terror extends FlavourBuff {
  static readonly DURATION = 10;

  // 要躲开的角色的 id()。
  object = 0;

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(OBJECT, this.object);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.object = bundle.getInt(OBJECT);
  }

  override icon(): number {
    return BuffIcon.TERROR;
  }

  override toString(): string {
    return t('Terror.name');
  }

  // 怪物受伤时调用。这一击刚挂上的，剩余时间正好是 DURATION，不会被去掉。
  static recover(target: Char): void {
    const terror = target.buff(Terror);
    if (terror !== null && terror.cooldown() < Terror.DURATION) {
      target.remove(terror);
    }
  }
}
