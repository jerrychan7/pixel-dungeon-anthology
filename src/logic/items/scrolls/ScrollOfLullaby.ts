// 对应 [ScrollOfLullaby.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfLullaby.java#ScrollOfLullaby,doRead,desc,price)。

import type { Mob } from '@logic/actors/mobs/Mob';
import { Assets } from '@content/Assets';
import { Buff } from '@logic/actors/buffs/Buff';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { Sleep } from '@logic/actors/buffs/Sleep';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { notify } from '@logic/outside';
import { at } from '@shared/at';
import { t } from '@logic/items/scrolls/i18n';

const NAME = () => t('ScrollOfLullaby.name');

export class ScrollOfLullaby extends Scroll {
  constructor() {
    super();
    this.nameText = NAME;
  }

  protected override doRead(): void {
    Item.curUser.sprite.start('note', 0.3, 5, 'center');
    notify({ kind: 'sound', name: Assets.SND_LULLABY });
    Invisibility.dispel();

    let count = 0;
    let affected: Mob | null = null;
    // 遍历途中会有怪物从 mobs 里消失，先复制。
    const mobs = [...Dungeon.level.mobs];
    for (const mob of mobs) {
      if (at(LevelGrid.fieldOfView, mob.pos)) {
        Buff.affect(mob, Sleep);
        // 免疫的怪物挂不上，不算。
        if (mob.buff(Sleep) !== null) {
          affected = mob;
          count += 1;
        }
      }
    }

    if (affected === null) {
      GLog.i(() => t('ScrollOfLullaby.melody'));
    } else if (count === 1) {
      GLog.i(() => t('ScrollOfLullaby.one', { name: affected.name }));
    } else {
      GLog.i(() => t('ScrollOfLullaby.many'));
    }
    this.setKnown();

    this.readAnimation();
  }

  override desc(): string {
    return t('ScrollOfLullaby.info');
  }

  override price(): number {
    return this.isKnown() ? 50 * this.quantityValue : super.price();
  }
}
