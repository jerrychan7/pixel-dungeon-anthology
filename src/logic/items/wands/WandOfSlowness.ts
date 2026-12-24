// 对应 [WandOfSlowness.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfSlowness.java#WandOfSlowness,onZap,fx,desc)。
// 1.9.2a 的改动见 [WandOfSlowness.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/wands/WandOfSlowness.java#onZap)。

import { Assets } from '@content/Assets';
import { GLog } from '@logic/GLog';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Slow } from '@logic/actors/buffs/Slow';
import { Item } from '@logic/items/Item';
import { Wand } from '@logic/items/wands/Wand';
import { notify } from '@logic/outside';
import { waitFor } from '@logic/waits';
import { t } from '@logic/items/wands/i18n';

const NAME = () => t('WandOfSlowness.name');

export class WandOfSlowness extends Wand {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override onZap(cell: number): void {
    const ch = Actor.findChar(cell);
    if (ch !== null) {
      Buff.affect(ch, Slow, (this.power() + 4) * Slow.durationFactor(ch));
    } else {
      GLog.i(() => t('WandOfSlowness.nothing'));
    }
  }

  protected override fx(cell: number, callback: () => void): void {
    const hero = Item.curUser;
    notify({ kind: 'magic', name: 'slowness', from: hero.pos, to: cell, wait: waitFor(callback) });
    notify({ kind: 'sound', name: Assets.SND_ZAP });
  }

  override desc(): string {
    return t('WandOfSlowness.info');
  }
}
