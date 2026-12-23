// 对应 [Dreamweed.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Dreamweed.java#Dreamweed,TXT_DESC,activate,desc,Seed)。

import { t } from '@logic/plants/i18n';
import type { Char } from '@logic/actors/Char';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Blob } from '@logic/actors/blobs/Blob';
import { ConfusionGas } from '@logic/actors/blobs/ConfusionGas';
import { GameScene } from '@logic/GameScene';
import { PotionOfInvisibility } from '@logic/items/potions/PotionOfInvisibility';
import { Plant, PlantSeed } from '@logic/plants/Plant';

const NAME = () => t('Dreamweed.name');
const SEED_NAME = () => t('Plant.seedOf', { plant: NAME() });

export class Dreamweed extends Plant {
  constructor() {
    super();
    this.image = 3;
    this.plantNameText = NAME;
  }

  override activate(ch: Char | null): void {
    super.activate(ch);

    if (ch !== null) {
      GameScene.addBlob(Blob.seed(this.pos, 400, ConfusionGas));
    }
  }

  override desc(): string {
    return t('Dreamweed.desc');
  }
}

export class DreamweedSeed extends PlantSeed {
  constructor() {
    super();
    this.plantNameText = NAME;

    this.nameText = SEED_NAME;
    this.imageValue = ItemSpriteSheet.SEED_DREAMWEED;

    this.plantClass = Dreamweed;
    this.alchemyClass = PotionOfInvisibility;
  }

  override desc(): string {
    return t('Dreamweed.desc');
  }
}
