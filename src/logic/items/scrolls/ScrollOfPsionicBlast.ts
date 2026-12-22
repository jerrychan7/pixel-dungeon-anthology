// 对应 [ScrollOfPsionicBlast.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfPsionicBlast.java#ScrollOfPsionicBlast,doRead,desc,price)。

import { Assets } from '@content/Assets';
import { Blindness } from '@logic/actors/buffs/Blindness';
import { Buff } from '@logic/actors/buffs/Buff';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { Dungeon } from '@logic/Dungeon';
import { Item } from '@logic/items/Item';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Random, notify } from '@logic/outside';
import { at } from '@shared/at';

export class ScrollOfPsionicBlast extends Scroll {
  constructor() {
    super();
    this.nameValue = 'Scroll of Psionic Blast';
  }

  protected override doRead(): void {
    notify({ kind: 'screenFlash', color: 0xffffff });

    notify({ kind: 'sound', name: Assets.SND_BLAST });
    Invisibility.dispel();

    // 遍历途中会有怪物从 mobs 里消失，先复制。
    const mobs = [...Dungeon.level.mobs];
    for (const mob of mobs) {
      if (at(LevelGrid.fieldOfView, mob.pos)) {
        Buff.prolong(mob, Blindness, Random.Int(3, 6));
        // 生命上限是 1 时取的是 IntRange(1, 0)，结果是 1，和原版一样。
        mob.damage(Random.IntRange(1, Math.trunc((mob.HT * 2) / 3)), this);
      }
    }

    Buff.prolong(Item.curUser, Blindness, Random.Int(3, 6));
    Dungeon.observe();

    this.setKnown();

    this.readAnimation();
  }

  override desc(): string {
    return (
      'This scroll contains destructive energy, that can be psionically channeled to inflict a ' +
      'massive damage to all creatures within a field of view. An accompanying flash of light will ' +
      'temporarily blind everybody in the area of effect including the reader of the scroll.'
    );
  }

  override price(): number {
    return this.isKnown() ? 80 * this.quantityValue : super.price();
  }
}
