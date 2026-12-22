// 对应 [BossExitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/BossExitPainter.java#BossExitPainter,paint)。

import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { RoomDoorType } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { Painter } from '@logic/levels/painters/Painter';

export function paint(level: Level, room: Room): void {
  Painter.fillRect(level, room, Terrain.WALL);
  Painter.fillRect(level, room, 1, Terrain.EMPTY);

  for (const door of room.doors()) {
    door.raiseType(RoomDoorType.REGULAR);
  }

  level.exit = room.top * LevelGrid.WIDTH + Math.trunc((room.left + room.right) / 2);
  Painter.set(level, level.exit, Terrain.LOCKED_EXIT);
}
