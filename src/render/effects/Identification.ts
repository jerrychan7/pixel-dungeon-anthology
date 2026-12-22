// 对应 [Identification.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Identification.java#Identification,DOTS)。
// 内部类 Speck 和 update、draw 在 DotCloud.ts。

import type { PointF } from '@shared/PointF';
import { DotCloud } from './DotCloud';

// prettier-ignore
const DOTS = [-1, -3, 0, -3, 1, -3, -1, -2, 1, -2, 1, -1, 0, 0, 1, 0, 0, 1, 0, 3];

export class Identification extends DotCloud {
  constructor(p: PointF) {
    super(0x4488cc, p, DOTS);
  }
}
