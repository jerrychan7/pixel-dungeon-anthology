// 对应 [Fury.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Fury.java#Fury,LEVEL,act,icon,toString)。

import { t } from '@logic/actors/buffs/i18n';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { BuffIcon } from '@content/BuffIcon';

export class Fury extends Buff {
  // 血量不超过上限的这个比例时，狂战士才会狂怒。
  static readonly LEVEL = 0.4;

  override act(): boolean {
    if (this.target.HP > this.target.HT * Fury.LEVEL) {
      this.detach();
    }

    this.spend(Actor.TICK);

    return true;
  }

  override icon(): number {
    return BuffIcon.FURY;
  }

  override toString(): string {
    return t('Fury.name');
  }
}
