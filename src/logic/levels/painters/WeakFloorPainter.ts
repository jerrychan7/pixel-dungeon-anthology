// 对应 [WeakFloorPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/WeakFloorPainter.java#WeakFloorPainter,paint)。

import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { RoomDoorType } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { Painter } from '@logic/levels/painters/Painter';
import { Random } from '@logic/outside';
import { Point } from '@shared/Point';

export function paint(level: Level, room: Room): void {
  Painter.fillRect(level, room, Terrain.WALL);
  Painter.fillRect(level, room, 1, Terrain.CHASM);

  const door = room.entrance();
  door.raiseType(RoomDoorType.REGULAR);

  if (door.x === room.left || door.x === room.right) {
    for (let i = room.top + 1; i < room.bottom; i += 1) {
      const n = Random.IntRange(1, room.width() - 2);
      Painter.drawInside(level, room, new Point(door.x, i), n, Terrain.EMPTY_SP);
    }
  } else if (door.y === room.top || door.y === room.bottom) {
    for (let i = room.left + 1; i < room.right; i += 1) {
      const n = Random.IntRange(1, room.height() - 2);
      Painter.drawInside(level, room, new Point(i, door.y), n, Terrain.EMPTY_SP);
    }
  }
}
