// 对应 [IronKey.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/IronKey.java#IronKey,TXT_FROM_DEPTH,curDepthQuantity,collect,onDetach,toString,info)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Key } from '@logic/items/keys/Key';
import type { Bag } from '@logic/items/bags/Bag';
import { Dungeon } from '@logic/Dungeon';
import { onReset } from '@logic/reset';
import { t } from '@logic/items/keys/i18n';

const NAME = () => t('IronKey.name');

export class IronKey extends Key {
  // 背包里有几把当前层的铁钥匙，给状态栏显示，由 Belongings.countIronKeys 数。
  static curDepthQuantity = 0;

  constructor() {
    super();
    this.nameText = NAME;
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
    return t('IronKey.fromDepth', { depth: this.depth });
  }

  override info(): string {
    return t('IronKey.info');
  }
}

onReset(() => {
  IronKey.curDepthQuantity = 0;
});
