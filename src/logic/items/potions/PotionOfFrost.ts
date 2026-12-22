// 对应 [PotionOfFrost.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/potions/PotionOfFrost.java#PotionOfFrost,DISTANCE,shatter,desc,price)。

import { Assets } from '@content/Assets';
import { Fire } from '@logic/actors/blobs/Fire';
import { Freezing } from '@logic/actors/blobs/Freezing';
import { Dungeon } from '@logic/Dungeon';
import { Potion } from '@logic/items/potions/Potion';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { notify } from '@logic/outside';
import { PathFinder } from '@logic/PathFinder';
import { at } from '@shared/at';
import { BArray } from '@shared/BArray';

const DISTANCE = 2;

export class PotionOfFrost extends Potion {
  constructor() {
    super();
    this.nameValue = 'Potion of Frost';
  }

  override shatter(cell: number): void {
    PathFinder.buildDistanceMap(cell, BArray.not(LevelGrid.losBlocking, null), DISTANCE);

    const fire = Dungeon.level.blobOf(Fire);

    let visible = false;
    for (let i = 0; i < LevelGrid.LENGTH; i += 1) {
      // 冰冻途中 distance 可能被重新计算，每次都读现在的值。
      if (at(PathFinder.distance, i) < PathFinder.UNREACHABLE) {
        visible = Freezing.affect(i, fire) || visible;
      }
    }

    if (visible) {
      this.splash(cell);
      notify({ kind: 'sound', name: Assets.SND_SHATTER });

      this.setKnown();
    }
  }

  override desc(): string {
    return (
      'Upon exposure to open air, this chemical will evaporate into a freezing cloud, causing ' +
      'any creature that contacts it to be frozen in place, unable to act and move.'
    );
  }

  override price(): number {
    return this.isKnown() ? 50 * this.quantityValue : super.price();
  }
}
