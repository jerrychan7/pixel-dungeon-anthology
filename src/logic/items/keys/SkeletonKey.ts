// 对应 [SkeletonKey.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/SkeletonKey.java#SkeletonKey,info)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Key } from '@logic/items/keys/Key';

export class SkeletonKey extends Key {
  constructor() {
    super();
    this.nameValue = 'skeleton key';
    this.imageValue = ItemSpriteSheet.SKELETON_KEY;
  }

  override info(): string {
    return (
      'This key looks serious: its head is shaped like a skull. ' +
      'Probably it can open some serious door.'
    );
  }
}
