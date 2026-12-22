// 对应 [PassagePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PassagePainter.java#PassagePainter,paint)。
// xy2p、p2xy 和一圈的长度在 perimeter.ts。

import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { RoomDoorType } from '@logic/levels/Room';
import { Painter } from '@logic/levels/painters/Painter';
import { p2xy, perimeterOf, xy2p } from '@logic/levels/painters/perimeter';
import { at } from '@shared/at';

export function paint(level: Level, room: Room): void {
  const floor = level.tunnelTile();

  const joints = room.doors().map((door) => xy2p(room, door));
  joints.sort((a, b) => a - b);

  const nJoints = joints.length;
  const perimeter = perimeterOf(room);

  // 相邻两个门之间最长的一段空着不铺。先算跨过编号 0 的那一段。
  let start = 0;
  let maxD = at(joints, 0) + perimeter - at(joints, nJoints - 1);
  for (let i = 1; i < nJoints; i += 1) {
    const d = at(joints, i) - at(joints, i - 1);
    if (d > maxD) {
      maxD = d;
      start = i;
    }
  }

  const end = (start + nJoints - 1) % nJoints;

  // 先铺再判断：只有一个门时，起点就是终点，要铺满一整圈。
  let p = at(joints, start);
  do {
    Painter.set(level, p2xy(room, p), floor);
    p = (p + 1) % perimeter;
  } while (p !== at(joints, end));

  Painter.set(level, p2xy(room, p), floor);

  for (const door of room.doors()) {
    door.raiseType(RoomDoorType.TUNNEL);
  }
}
