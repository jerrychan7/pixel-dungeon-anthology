// 对应 [Icecap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Icecap.java#Icecap,TXT_DESC,activate,desc,Seed)。

import type { Char } from '@logic/actors/Char';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Fire } from '@logic/actors/blobs/Fire';
import { Freezing } from '@logic/actors/blobs/Freezing';
import { Dungeon } from '@logic/Dungeon';
import { PotionOfFrost } from '@logic/items/potions/PotionOfFrost';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { PathFinder } from '@logic/PathFinder';
import { Plant, PlantSeed } from '@logic/plants/Plant';
import { at } from '@shared/at';
import { BArray } from '@shared/BArray';

const TXT_DESC =
  'Upon touching an Icecap excretes a pollen, which freezes everything in its vicinity.';

export class Icecap extends Plant {
  constructor() {
    super();
    this.image = 1;
    this.plantName = 'Icecap';
  }

  override activate(ch: Char | null): void {
    super.activate(ch);

    PathFinder.buildDistanceMap(this.pos, BArray.not(LevelGrid.losBlocking, null), 1);

    const fire = Dungeon.level.blobOf(Fire);

    for (let i = 0; i < LevelGrid.LENGTH; i += 1) {
      // 冰冻途中可能又触发另一株，改写距离，所以每次都重新读。
      if (at(PathFinder.distance, i) < PathFinder.UNREACHABLE) {
        Freezing.affect(i, fire);
      }
    }
  }

  override desc(): string {
    return TXT_DESC;
  }
}

export class IcecapSeed extends PlantSeed {
  constructor() {
    super();
    this.plantName = 'Icecap';

    this.nameValue = `seed of ${this.plantName}`;
    this.imageValue = ItemSpriteSheet.SEED_ICECAP;

    this.plantClass = Icecap;
    this.alchemyClass = PotionOfFrost;
  }

  override desc(): string {
    return TXT_DESC;
  }
}
