// 对应 [CorpseDust.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/CorpseDust.java#CorpseDust,isUpgradable,isIdentified,info)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Item } from '@logic/items/Item';

export class CorpseDust extends Item {
  constructor() {
    super();
    this.nameValue = 'corpse dust';
    this.imageValue = ItemSpriteSheet.DUST;

    this.cursed = true;
    this.cursedKnown = true;
    this.unique = true;
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  override info(): string {
    return (
      "The ball of corpse dust doesn't differ outwardly from a regular dust ball. However, " +
      "you know somehow that it's better to get rid of it as soon as possible."
    );
  }
}
