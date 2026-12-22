// 对应 [ScrollOfChallenge.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfChallenge.java#ScrollOfChallenge,doRead,desc)。

import { Assets } from '@content/Assets';
import { Buff } from '@logic/actors/buffs/Buff';
import { Invisibility } from '@logic/actors/buffs/Invisibility';
import { Rage } from '@logic/actors/buffs/Rage';
import { Mimic } from '@logic/actors/mobs/Mimic';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { HeapType } from '@logic/items/HeapType';
import { Item } from '@logic/items/Item';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { notify } from '@logic/outside';
import { at } from '@shared/at';

export class ScrollOfChallenge extends Scroll {
  constructor() {
    super();
    this.nameValue = 'Scroll of Challenge';
  }

  protected override doRead(): void {
    // 遍历途中会有怪物从 mobs 里消失，先复制。
    const mobs = [...Dungeon.level.mobs];
    for (const mob of mobs) {
      mob.beckon(Item.curUser.pos);
      if (at(Dungeon.visible, mob.pos)) {
        Buff.affect(mob, Rage, LevelGrid.distance(Item.curUser.pos, mob.pos));
      }
    }

    for (const heap of Dungeon.level.heaps.values()) {
      if (heap.type === HeapType.MIMIC) {
        const m = Mimic.spawnAt(heap.pos, heap.items);
        if (m !== null) {
          // 宝箱怪现形时可能推开英雄，所以重新读英雄的位置。
          m.beckon(Item.curUser.pos);
          heap.destroy();
        }
      }
    }

    GLog.w('The scroll emits a challenging roar that echoes throughout the dungeon!');
    this.setKnown();

    Item.curUser.sprite.start('scream', 0.3, 3, 'center');
    notify({ kind: 'sound', name: Assets.SND_CHALLENGE });
    Invisibility.dispel();

    this.readAnimation();
  }

  override desc(): string {
    return (
      'When read aloud, this scroll will unleash a challenging roar ' +
      "that will awaken all monsters and alert them to the reader's location."
    );
  }
}
