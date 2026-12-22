// 对应 [DwarfToken.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/quest/DwarfToken.java#DwarfToken,isUpgradable,isIdentified,info,price)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Item } from '@logic/items/Item';

export class DwarfToken extends Item {
  constructor() {
    super();
    this.nameValue = 'dwarf token';
    this.imageValue = ItemSpriteSheet.TOKEN;

    this.stackable = true;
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
      'Many dwarves and some of their larger creations carry these small pieces of metal of unknown purpose. ' +
      'Maybe they are jewelry or maybe some kind of ID. Dwarves are strange folk.'
    );
  }

  override price(): number {
    return this.quantityValue * 100;
  }
}
