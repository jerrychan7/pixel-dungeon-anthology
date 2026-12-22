// 对应 [PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#paint:43-65)、[TrapsPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TrapsPainter.java#paint:46-64)。
// 原版两个类各写了一份相同的，这里合成一份；陷阱房间在同一段里填的那一排，留在它自己的文件里。

import type { Room } from '@logic/levels/Room';
import { Point } from '@shared/Point';

// 门对面那面墙里面一格的正中，不取随机数。
export function farMiddle(room: Room, door: Point): Point {
  if (door.x === room.left) {
    return new Point(room.right - 1, room.top + Math.trunc(room.height() / 2));
  }
  if (door.x === room.right) {
    return new Point(room.left + 1, room.top + Math.trunc(room.height() / 2));
  }
  if (door.y === room.top) {
    return new Point(room.left + Math.trunc(room.width() / 2), room.bottom - 1);
  }
  if (door.y === room.bottom) {
    return new Point(room.left + Math.trunc(room.width() / 2), room.top + 1);
  }
  // 原版得到地图外面的格子，随后数组越界。门总在边上，走不到。
  throw new Error('farMiddle：门不在房间的边上。');
}
