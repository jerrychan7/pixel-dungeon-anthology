// 对应 [SeedPouch.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/bags/SeedPouch.java#SeedPouch,grab,price,info)。

import type { Item } from '@logic/items/Item';
import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Bag } from '@logic/items/bags/Bag';
import { PlantSeed } from '@logic/plants/Plant';
import { t } from '@logic/items/bags/i18n';

const NAME = () => t('SeedPouch.name');

export class SeedPouch extends Bag {
  constructor() {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.POUCH;

    this.size = 8;
  }

  override grab(item: Item): boolean {
    return item instanceof PlantSeed;
  }

  override price(): number {
    return 50;
  }

  override info(): string {
    return t('SeedPouch.info');
  }
}
