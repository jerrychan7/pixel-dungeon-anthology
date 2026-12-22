// 对应 [Key.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/items/keys/Key.java#Key) 的全部成员。

import type { Bundle } from '@logic/Bundlable';
import { Dungeon } from '@logic/Dungeon';
import { Item } from '@logic/items/Item';

const DEPTH = 'depth';

export class Key extends Item {
  static readonly TIME_TO_UNLOCK: number = 1;

  // 能用在哪一层。
  depth: number;

  constructor() {
    super();
    this.stackable = false;
    this.depth = Dungeon.depth;
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(DEPTH, this.depth);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.depth = bundle.getInt(DEPTH);
  }

  override isUpgradable(): boolean {
    return false;
  }

  override isIdentified(): boolean {
    return true;
  }

  // 最后一个字符在网页字体里没有图形，由界面换成别的符号。
  override status(): string {
    return `${this.depth}\u007F`;
  }
}
