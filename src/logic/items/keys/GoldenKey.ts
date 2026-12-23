// 对应 [GoldenKey.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/GoldenKey.java#GoldenKey,info)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Key } from '@logic/items/keys/Key';
import { t } from '@logic/items/keys/i18n';

const NAME = () => t('GoldenKey.name');

export class GoldenKey extends Key {
  constructor() {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.GOLDEN_KEY;
  }

  override info(): string {
    return t('GoldenKey.info');
  }
}
