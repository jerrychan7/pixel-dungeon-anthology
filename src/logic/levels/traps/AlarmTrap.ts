// 对应 [AlarmTrap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/traps/AlarmTrap.java#AlarmTrap,trigger)。

import { t } from '@logic/levels/traps/i18n';
import type { Char } from '@logic/actors/Char';
import { Assets } from '@content/Assets';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { notify } from '@logic/outside';
import { at } from '@shared/at';

export class AlarmTrap {
  static trigger(pos: number, ch: Char | null): void {
    for (const mob of Dungeon.level.mobs) {
      if (mob !== ch) {
        mob.beckon(pos);
      }
    }

    if (at(Dungeon.visible, pos)) {
      GLog.w(() => t('AlarmTrap.trigger'));
      notify({
        kind: 'particles',
        at: { cell: pos, part: 'center' },
        name: 'scream',
        count: 3,
        interval: 0.3,
      });
    }

    notify({ kind: 'sound', name: Assets.SND_ALERT });
  }
}
