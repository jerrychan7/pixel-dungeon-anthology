// 对应 [IronKey.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/IronKey.java#IronKey,TXT_FROM_DEPTH,curDepthQuantity,collect,onDetach,toString,info)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Key } from '@logic/items/keys/Key';
import type { Bag } from '@logic/items/bags/Bag';
import { Dungeon } from '@logic/Dungeon';
import { onReset } from '@logic/reset';
import { Utils } from '@shared/Utils';

const TXT_FROM_DEPTH = 'iron key from depth %d';

export class IronKey extends Key {
  // 背包里有几把当前层的铁钥匙，给状态栏显示，由 Belongings.countIronKeys 数。
  static curDepthQuantity = 0;

  constructor() {
    super();
    this.nameValue = 'iron key';
    this.imageValue = ItemSpriteSheet.IRON_KEY;
  }

  override collect(bag: Bag): boolean {
    const result = super.collect(bag);
    const hero = Dungeon.heroOrNull;
    if (result && this.depth === Dungeon.depth && hero !== null) {
      hero.belongings.countIronKeys();
    }
    return result;
  }

  override onDetach(): void {
    if (this.depth === Dungeon.depth) {
      Dungeon.hero.belongings.countIronKeys();
    }
  }

  override toString(): string {
    return Utils.format(TXT_FROM_DEPTH, this.depth);
  }

  override info(): string {
    return (
      'The notches on this ancient iron key are well worn; its leather lanyard ' +
      'is battered by age. What door might it open?'
    );
  }
}

onReset(() => {
  IronKey.curDepthQuantity = 0;
});
