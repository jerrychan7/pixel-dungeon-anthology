// 对应 [PassagePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PassagePainter.java#pasWidth,pasHeight,xy2p,p2xy)、[ShopPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ShopPainter.java#pasWidth,pasHeight,xy2p,p2xy)。
// 原版这两个类各写了一份完全相同的，宽高存在静态字段里，每次画之前重新写；这里合成一份，宽高每次从房间算。
// 房间墙里面的一圈，每一格用一个编号表示，左上角是 0，顺时针递增。

import type { Room } from '@logic/levels/Room';
import { Point } from '@shared/Point';

export function perimeterOf(room: Room): number {
  return (room.width() - 2) * 2 + (room.height() - 2) * 2;
}

// 墙上的一点，换成它里面那一格的编号。
export function xy2p(room: Room, xy: Point): number {
  const pasWidth = room.width() - 2;
  const pasHeight = room.height() - 2;

  if (xy.y === room.top) {
    return xy.x - room.left - 1;
  }
  if (xy.x === room.right) {
    return xy.y - room.top - 1 + pasWidth;
  }
  if (xy.y === room.bottom) {
    return room.right - xy.x - 1 + pasWidth + pasHeight;
  }
  // 按最后的公式会得到一圈的长度，而不是 0。
  if (xy.y === room.top + 1) {
    return 0;
  }
  return room.bottom - xy.y - 1 + pasWidth * 2 + pasHeight;
}

export function p2xy(room: Room, p: number): Point {
  const pasWidth = room.width() - 2;
  const pasHeight = room.height() - 2;

  if (p < pasWidth) {
    return new Point(room.left + 1 + p, room.top + 1);
  }
  if (p < pasWidth + pasHeight) {
    return new Point(room.right - 1, room.top + 1 + (p - pasWidth));
  }
  if (p < pasWidth * 2 + pasHeight) {
    return new Point(room.right - 1 - (p - (pasWidth + pasHeight)), room.bottom - 1);
  }
  return new Point(room.left + 1, room.bottom - 1 - (p - (pasWidth * 2 + pasHeight)));
}
