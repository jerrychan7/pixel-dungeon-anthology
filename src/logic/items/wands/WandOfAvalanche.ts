// 对应 [WandOfAvalanche.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/wands/WandOfAvalanche.java#WandOfAvalanche,onZap,fx,desc)。

import { Assets } from '@content/Assets';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { Dungeon } from '@logic/Dungeon';
import { GLog } from '@logic/GLog';
import { PathFinder } from '@logic/PathFinder';
import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Item } from '@logic/items/Item';
import { Wand } from '@logic/items/wands/Wand';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { notify, Random } from '@logic/outside';
import { waitFor } from '@logic/waits';
import { BArray } from '@shared/BArray';
import { Utils } from '@shared/Utils';
import { at } from '@shared/at';

export class WandOfAvalanche extends Wand {
  constructor() {
    super();
    this.nameValue = 'Wand of Avalanche';
    this.hitChars = false;
  }

  protected override onZap(cell: number): void {
    notify({ kind: 'sound', name: Assets.SND_ROCKS });

    const level = this.power();

    // 后面没有代码读它，射程因此没有上限，和原版一样。
    Ballistica.distance = Math.min(Ballistica.distance, 8 + level);

    const size = 1 + Math.trunc(level / 3);
    PathFinder.buildDistanceMap(cell, BArray.not(LevelGrid.solid, null), size);

    let shake = 0;
    for (let i = 0; i < LevelGrid.LENGTH; i++) {
      // 踩到冰冠花时步数会在途中重算，每次都要现读。
      const d = at(PathFinder.distance, i);

      if (d < PathFinder.UNREACHABLE) {
        this.hitCell(i, d, size);

        if (at(Dungeon.visible, i)) {
          notify({
            kind: 'particles',
            at: { cell: i, part: 'area' },
            name: 'rock',
            count: 3 + (size - d),
            interval: 0.07,
          });
          if (at(LevelGrid.water, i)) {
            notify({ kind: 'ripple', cell: i });
          }
          if (shake < size - d) {
            shake = size - d;
          }
        }
      }
    }

    // 原版每个格子都震一次，后一次盖掉前一次，所以只发最后一次。
    notify({ kind: 'shake', strength: 3, seconds: 0.07 * (3 + shake) });

    if (!Item.curUser.isAlive()) {
      Dungeon.fail(Utils.format(ResultDescriptions.WAND, this.nameValue, Dungeon.depth));
      GLog.n('You killed yourself with your own Wand of Avalanche...');
    }
  }

  // 原版写在 onZap 的循环里：砸中第 i 格。d 是它到中心的步数，size 是范围。
  private hitCell(i: number, d: number, size: number): void {
    const ch = Actor.findChar(i);
    if (ch !== null) {
      ch.sprite.flash();
      ch.damage(Random.Int(2, 6 + (size - d) * 2), this);

      if (ch.isAlive() && Random.Int(2 + d) === 0) {
        Buff.prolong(ch, Paralysis, Random.IntRange(2, 6));
      }
    }

    if (ch !== null && ch.isAlive()) {
      if (ch.isMob()) {
        Dungeon.level.mobPress(ch);
      } else {
        Dungeon.level.press(i, ch);
      }
    } else {
      Dungeon.level.press(i, null);
    }
  }

  protected override fx(cell: number, callback: () => void): void {
    const hero = Item.curUser;
    notify({ kind: 'magic', name: 'earth', from: hero.pos, to: cell, wait: waitFor(callback) });
    notify({ kind: 'sound', name: Assets.SND_ZAP });
  }

  override desc(): string {
    return (
      'When a discharge of this wand hits a wall (or any other solid obstacle) it causes ' +
      'an avalanche of stones, damaging and stunning all creatures in the affected area.'
    );
  }
}
