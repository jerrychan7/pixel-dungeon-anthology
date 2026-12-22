// 对应 [Regeneration.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/buffs/Regeneration.java#Regeneration,REGENERATION_DELAY,act)。

import { Buff } from '@logic/actors/buffs/Buff';
import { Rejuvenation } from '@logic/items/rings/RingOfMending';

const REGENERATION_DELAY = 10;

export class Regeneration extends Buff {
  override act(): boolean {
    const target = this.target;
    if (target.isAlive()) {
      if (target.HP < target.HT) {
        if (!target.isHero()) {
          throw new TypeError('恢复挂在了不是英雄的角色身上。');
        }
        if (!target.isStarving()) {
          target.HP += 1;
        }
      }

      let bonus = 0;
      for (const buff of target.buffsOf(Rejuvenation)) {
        bonus += buff.level;
      }

      this.spend(REGENERATION_DELAY / 1.2 ** bonus);
    } else {
      this.diactivate();
    }

    return true;
  }
}
