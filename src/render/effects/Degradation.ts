// 对应 [Degradation.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Degradation.java#Degradation,WEAPON,ARMOR,RING,WAND,weapon,armor,ring,wand)。
// 内部类 Speck 和 update、draw 在 DotCloud.ts。

import type { PointF } from '@shared/PointF';
import { DotCloud } from './DotCloud';

// prettier-ignore
const WEAPON = [2, -2, 1, -1, 0, 0, -1, 1, -2, 2, -2, 0, 0, 2];
// prettier-ignore
const ARMOR = [-2, -1, -1, -1, 1, -1, 2, -1, -2, 0, -1, 0, 0, 0, 1, 0, 2, 0, -1, 1, 1, 1, -1, 2, 0, 2, 1, 2];
// prettier-ignore
const RING = [0, -1, -1, 0, 0, 0, 1, 0, -1, 1, 1, 1, -1, 2, 0, 2, 1, 2];
// prettier-ignore
const WAND = [2, -2, 1, -1, 0, 0, -1, 1, -2, 2, 1, -2, 2, -1];

const COLOR = 0xff4422;

export class Degradation {
  static weapon(p: PointF): DotCloud {
    return new DotCloud(COLOR, p, WEAPON);
  }

  static armor(p: PointF): DotCloud {
    return new DotCloud(COLOR, p, ARMOR);
  }

  static ring(p: PointF): DotCloud {
    return new DotCloud(COLOR, p, RING);
  }

  static wand(p: PointF): DotCloud {
    return new DotCloud(COLOR, p, WAND);
  }
}
