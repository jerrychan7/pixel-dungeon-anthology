// 对应 [SkeletonKey.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/SkeletonKey.java#SkeletonKey,info)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Key } from '@logic/items/keys/Key';
import { t } from '@logic/items/keys/i18n';

const NAME = () => t('SkeletonKey.name');

export class SkeletonKey extends Key {
  constructor() {
    super();
    this.nameText = NAME;
    this.imageValue = ItemSpriteSheet.SKELETON_KEY;
  }

  override info(): string {
    return t('SkeletonKey.info');
  }
}
