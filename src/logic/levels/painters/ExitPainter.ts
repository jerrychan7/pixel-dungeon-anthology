// 对应 [ExitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ExitPainter.java#ExitPainter,paint)。

import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { RoomDoorType } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { Painter } from '@logic/levels/painters/Painter';

export function paint(level: Level, room: Room): void {
  Painter.fillRect(level, room, Terrain.WALL);
  Painter.fillRect(level, room, 1, Terrain.EMPTY);

  for (const door of room.doors()) {
    door.raiseType(RoomDoorType.REGULAR);
  }

  level.exit = room.random(1);
  Painter.set(level, level.exit, Terrain.EXIT);
}
