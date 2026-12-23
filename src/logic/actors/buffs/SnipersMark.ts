// 对应 [SnipersMark.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/SnipersMark.java#SnipersMark,object,OBJECT,storeInBundle,restoreFromBundle,icon,toString)。

import { t } from '@logic/actors/buffs/i18n';
import type { Bundle } from '@logic/Bundlable';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { BuffIcon } from '@content/BuffIcon';

const OBJECT = 'object';

export class SnipersMark extends FlavourBuff {
  // 被标记的角色的 id()。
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
    return BuffIcon.MARK;
  }

  override toString(): string {
    return t('SnipersMark.name');
  }
}
