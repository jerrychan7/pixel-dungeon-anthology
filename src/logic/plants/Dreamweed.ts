// 对应 [Dreamweed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Dreamweed.java#Dreamweed,TXT_DESC,activate,desc,Seed)。

import type { Char } from '@logic/actors/Char';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Blob } from '@logic/actors/blobs/Blob';
import { ConfusionGas } from '@logic/actors/blobs/ConfusionGas';
import { GameScene } from '@logic/GameScene';
import { PotionOfInvisibility } from '@logic/items/potions/PotionOfInvisibility';
import { Plant, PlantSeed } from '@logic/plants/Plant';

const TXT_DESC = 'Upon touching a Dreamweed it secretes a glittering cloud of confusing gas.';

export class Dreamweed extends Plant {
  constructor() {
    super();
    this.image = 3;
    this.plantName = 'Dreamweed';
  }

  override activate(ch: Char | null): void {
    super.activate(ch);

    if (ch !== null) {
      GameScene.addBlob(Blob.seed(this.pos, 400, ConfusionGas));
    }
  }

  override desc(): string {
    return TXT_DESC;
  }
}

export class DreamweedSeed extends PlantSeed {
  constructor() {
    super();
    this.plantName = 'Dreamweed';

    this.nameValue = `seed of ${this.plantName}`;
    this.imageValue = ItemSpriteSheet.SEED_DREAMWEED;

    this.plantClass = Dreamweed;
    this.alchemyClass = PotionOfInvisibility;
  }

  override desc(): string {
    return TXT_DESC;
  }
}
