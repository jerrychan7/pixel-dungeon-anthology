// 对应 [Ankh.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/Ankh.java#Ankh,isUpgradable,isIdentified,info,price)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Item } from '@logic/items/Item';

// 自己没有效果，效果在英雄死亡的流程里按类查找。
export class Ankh extends Item {
  constructor() {
    super();
    this.stackable = true;
    this.nameValue = 'Ankh';
    this.imageValue = ItemSpriteSheet.ANKH;
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  override info(): string {
    return (
      'The ancient symbol of immortality grants an ability to return to life after death. ' +
      'Upon resurrection all non-equipped items are lost.'
    );
  }

  override price(): number {
    return 50 * this.quantityValue;
  }
}
