// 对应 [ScrollOfTerror.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfTerror.java#ScrollOfTerror,doRead,desc,price)。

import type { Mob } from '@logic/actors/mobs/Mob';
import { Assets } from '@content/Assets';
import { Buff } from '@logic/actors/buffs/Buff';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { Terror } from '@logic/actors/buffs/Terror';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { Item } from '@logic/items/Item';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { notify } from '@logic/outside';
import { at } from '@shared/at';

export class ScrollOfTerror extends Scroll {
  constructor() {
    super();
    this.nameValue = 'Scroll of Terror';
  }

  protected override doRead(): void {
    Item.curUser.sprite.rays(5, 0xff0000, true);
    notify({ kind: 'sound', name: Assets.SND_READ });
    Invisibility.dispel();

    let count = 0;
    let affected: Mob | null = null;
    // 遍历途中会有怪物从 mobs 里消失，先复制。
    const mobs = [...Dungeon.level.mobs];
    for (const mob of mobs) {
      if (at(LevelGrid.fieldOfView, mob.pos)) {
        // 免疫的怪物得到的是没有挂上的状态，照样算一个。
        Buff.affect(mob, Terror, Terror.DURATION).object = Item.curUser.id();

        count += 1;
        affected = mob;
      }
    }

    if (affected === null) {
      GLog.i('The scroll emits a brilliant flash of red light');
    } else if (count === 1) {
      GLog.i(`The scroll emits a brilliant flash of red light and the ${affected.name} flees!`);
    } else {
      GLog.i('The scroll emits a brilliant flash of red light and the monsters flee!');
    }
    this.setKnown();

    this.readAnimation();
  }

  override desc(): string {
    return (
      'A flash of red light will overwhelm all creatures in your field of view with terror, ' +
      'and they will turn and flee. Attacking a fleeing enemy will dispel the effect.'
    );
  }

  override price(): number {
    return this.isKnown() ? 50 * this.quantityValue : super.price();
  }
}
