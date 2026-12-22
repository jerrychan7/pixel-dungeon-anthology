// 对应 [ArmoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ArmoryPainter.java#paint:38-47)、[LaboratoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LaboratoryPainter.java#paint:40-49)、[PitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PitPainter.java#paint:40-49)。
// 原版三个类各写了一份相同的，这里合成一份。

import type { Room } from '@logic/levels/Room';
import { Random } from '@logic/outside';
import { Point } from '@shared/Point';

// 门对面的两个角里随机选一个，取一个随机数。
export function farCorner(room: Room, entrance: Point): Point {
  if (entrance.x === room.left) {
    return new Point(room.right - 1, Random.Int(2) === 0 ? room.top + 1 : room.bottom - 1);
  }
  if (entrance.x === room.right) {
    return new Point(room.left + 1, Random.Int(2) === 0 ? room.top + 1 : room.bottom - 1);
  }
  if (entrance.y === room.top) {
    return new Point(Random.Int(2) === 0 ? room.left + 1 : room.right - 1, room.bottom - 1);
  }
  if (entrance.y === room.bottom) {
    return new Point(Random.Int(2) === 0 ? room.left + 1 : room.right - 1, room.top + 1);
  }
  // 原版得到 null。门总在边上，走不到。
  throw new Error('farCorner：门不在房间的边上。');
}
