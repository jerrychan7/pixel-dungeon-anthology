// 对应 [Firebloom.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/plants/Firebloom.java#Firebloom,TXT_DESC,activate,desc,Seed)。

import { t } from '@logic/plants/i18n';
import type { Char } from '@logic/actors/Char';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Blob } from '@logic/actors/blobs/Blob';
import { Fire } from '@logic/actors/blobs/Fire';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { PotionOfLiquidFlame } from '@logic/items/potions/PotionOfLiquidFlame';
import { notify } from '@logic/outside';
import { Plant, PlantSeed } from '@logic/plants/Plant';
import { at } from '@shared/at';

const NAME = () => t('Firebloom.name');
const SEED_NAME = () => t('Plant.seedOf', { plant: NAME() });

export class Firebloom extends Plant {
  constructor() {
    super();
    this.image = 0;
    this.plantNameText = NAME;
  }

  override activate(ch: Char | null): void {
    super.activate(ch);

    GameScene.addBlob(Blob.seed(this.pos, 2, Fire));

    if (at(Dungeon.visible, this.pos)) {
      notify({
        kind: 'particles',
        at: { cell: this.pos, part: 'area' },
        name: 'flame',
        count: 5,
        interval: 0,
      });
    }
  }

  override desc(): string {
    return t('Firebloom.desc');
  }
}

export class FirebloomSeed extends PlantSeed {
  constructor() {
    super();
    this.plantNameText = NAME;

    this.nameText = SEED_NAME;
    this.imageValue = ItemSpriteSheet.SEED_FIREBLOOM;

    this.plantClass = Firebloom;
    this.alchemyClass = PotionOfLiquidFlame;
  }

  override desc(): string {
    return t('Firebloom.desc');
  }
}
