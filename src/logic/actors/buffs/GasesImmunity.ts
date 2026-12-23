// 对应 [GasesImmunity.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/GasesImmunity.java#GasesImmunity,DURATION,icon,toString,IMMUNITIES)。

import { t } from '@logic/actors/buffs/i18n';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { FlavourBuff } from '@logic/actors/buffs/FlavourBuff';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Vertigo } from '@logic/actors/buffs/Vertigo';
import { classSet } from '@logic/classes';
import { BuffIcon } from '@content/BuffIcon';

const IMMUNITIES = classSet(() => [Paralysis, ToxicGas, Vertigo]);

export class GasesImmunity extends FlavourBuff {
  static readonly DURATION = 5;

  override icon(): number {
    return BuffIcon.IMMUNITY;
  }

  override toString(): string {
    return t('GasesImmunity.name');
  }

  // 有这个状态时，英雄的 immunities() 返回它。
  static IMMUNITIES(): ReadonlySet<unknown> {
    return IMMUNITIES();
  }
}
