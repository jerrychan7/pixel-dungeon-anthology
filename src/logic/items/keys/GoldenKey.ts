// 对应 [GoldenKey.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/GoldenKey.java#GoldenKey,info)。

import { ItemSpriteSheet } from '@content/ItemSpriteSheet';
import { Key } from '@logic/items/keys/Key';

export class GoldenKey extends Key {
  constructor() {
    super();
    this.nameValue = 'golden key';
    this.imageValue = ItemSpriteSheet.GOLDEN_KEY;
  }

  override info(): string {
    return (
      'The notches on this golden key are tiny and intricate. ' +
      'Maybe it can open some chest lock?'
    );
  }
}
