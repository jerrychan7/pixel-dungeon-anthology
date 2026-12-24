// 对应 [WandOfAmok.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAmok.java#WandOfAmok,onZap,fx,desc)。

import { Assets } from '@content/Assets';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Actor } from '@logic/actors/Actor';
import { Amok } from '@logic/actors/buffs/Amok';
import { Buff } from '@logic/actors/buffs/Buff';
import { Vertigo } from '@logic/actors/buffs/Vertigo';
import { Item } from '@logic/items/Item';
import { Wand } from '@logic/items/wands/Wand';
import { notify } from '@logic/outside';
import { waitFor } from '@logic/waits';
import { t } from '@logic/items/wands/i18n';

const NAME = () => t('WandOfAmok.name');

export class WandOfAmok extends Wand {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override onZap(cell: number): void {
    const ch = Actor.findChar(cell);
    if (ch !== null) {
      if (ch === Dungeon.hero) {
        Buff.affect(ch, Vertigo, Vertigo.duration(ch));
      } else {
        Buff.affect(ch, Amok, 3 + this.power());
      }
    } else {
      GLog.i(() => t('WandOfAmok.nothing'));
    }
  }

  protected override fx(cell: number, callback: () => void): void {
    const hero = Item.curUser;
    notify({
      kind: 'magic',
      name: 'purpleLight',
      from: hero.pos,
      to: cell,
      wait: waitFor(callback),
    });
    notify({ kind: 'sound', name: Assets.SND_ZAP });
  }

  override desc(): string {
    return t('WandOfAmok.info');
  }
}
