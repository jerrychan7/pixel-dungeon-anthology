// 对应 [TunnelPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TunnelPainter.java#TunnelPainter,paint)。
// paint 的两个分支抽成了 paintHorizontal 和 paintVertical。

import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { RoomDoorType } from '@logic/levels/Room';
import { Painter } from '@logic/levels/painters/Painter';
import { Random } from '@logic/outside';
import { Point } from '@shared/Point';

// 横的主干在中心那一行。
function paintHorizontal(level: Level, room: Room, c: Point, floor: number): void {
  let from = room.right - 1;
  let to = room.left + 1;

  for (const door of room.doors()) {
    const step = door.y < c.y ? 1 : -1;

    if (door.x === room.left) {
      from = room.left + 1;
      for (let i = door.y; i !== c.y; i += step) {
        Painter.set(level, from, i, floor);
      }
    } else if (door.x === room.right) {
      to = room.right - 1;
      for (let i = door.y; i !== c.y; i += step) {
        Painter.set(level, to, i, floor);
      }
    } else {
      from = Math.min(from, door.x);
      to = Math.max(to, door.x);
      for (let i = door.y + step; i !== c.y; i += step) {
        Painter.set(level, door.x, i, floor);
      }
    }
  }

  for (let i = from; i <= to; i += 1) {
    Painter.set(level, i, c.y, floor);
  }
}

// 竖的主干在中心那一列。
function paintVertical(level: Level, room: Room, c: Point, floor: number): void {
  let from = room.bottom - 1;
  let to = room.top + 1;

  for (const door of room.doors()) {
    const step = door.x < c.x ? 1 : -1;

    if (door.y === room.top) {
      from = room.top + 1;
      for (let i = door.x; i !== c.x; i += step) {
        Painter.set(level, i, from, floor);
      }
    } else if (door.y === room.bottom) {
      to = room.bottom - 1;
      for (let i = door.x; i !== c.x; i += step) {
        Painter.set(level, i, to, floor);
      }
    } else {
      from = Math.min(from, door.y);
      to = Math.max(to, door.y);
      for (let i = door.x + step; i !== c.x; i += step) {
        Painter.set(level, i, door.y, floor);
      }
    }
  }

  for (let i = from; i <= to; i += 1) {
    Painter.set(level, c.x, i, floor);
  }
}

export function paint(level: Level, room: Room): void {
  const floor = level.tunnelTile();

  const c = room.center();

  // 只有宽高相等时才取随机数。
  if (room.width() > room.height() || (room.width() === room.height() && Random.Int(2) === 0)) {
    paintHorizontal(level, room, c, floor);
  } else {
    paintVertical(level, room, c, floor);
  }

  for (const door of room.doors()) {
    door.raiseType(RoomDoorType.TUNNEL);
  }
}
