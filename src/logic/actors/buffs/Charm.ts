// 对应 [Charm.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Charm.java#Charm,object,OBJECT,storeInBundle,restoreFromBundle,icon,toString,durationFactor)。

import { t } from '@logic/actors/buffs/i18n';
import type { Char } from '@logic/actors/Char';
import type { Bundle } from '@logic/Bundlable';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { Resistance } from '@logic/items/rings/RingOfElements';
import { BuffIcon } from '@content/BuffIcon';

const OBJECT = 'object';

export class Charm extends FlavourBuff {
  // 不能攻击的那个角色的 id()。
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
    return BuffIcon.HEART;
  }

  override toString(): string {
    return t('Charm.name');
  }

  static override durationFactor(ch: Char): number {
    const r = ch.buff(Resistance);
    return r !== null ? r.durationFactor() : 1;
  }
}
