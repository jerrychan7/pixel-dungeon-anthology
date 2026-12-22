// 对应 [StatuePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StatuePainter.java#StatuePainter,paint)。

import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { Actor } from '@logic/actors/Actor';
import { Statue } from '@logic/actors/mobs/Statue';
import { IronKey } from '@logic/items/keys/IronKey';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { RoomDoorType } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { Painter } from '@logic/levels/painters/Painter';

export function paint(level: Level, room: Room): void {
  Painter.fillRect(level, room, Terrain.WALL);
  Painter.fillRect(level, room, 1, Terrain.EMPTY);

  const c = room.center();
  let cx = c.x;
  let cy = c.y;

  const door = room.entrance();

  door.raiseType(RoomDoorType.LOCKED);
  level.addItemToSpawn(new IronKey());

  if (door.x === room.left) {
    Painter.fill(level, room.right - 1, room.top + 1, 1, room.height() - 1, Terrain.STATUE);
    cx = room.right - 2;
  } else if (door.x === room.right) {
    Painter.fill(level, room.left + 1, room.top + 1, 1, room.height() - 1, Terrain.STATUE);
    cx = room.left + 2;
  } else if (door.y === room.top) {
    Painter.fill(level, room.left + 1, room.bottom - 1, room.width() - 1, 1, Terrain.STATUE);
    cy = room.bottom - 2;
  } else if (door.y === room.bottom) {
    Painter.fill(level, room.left + 1, room.top + 1, room.width() - 1, 1, Terrain.STATUE);
    cy = room.top + 2;
  }

  const statue = new Statue();
  statue.pos = cx + cy * LevelGrid.WIDTH;
  level.mobs.add(statue);
  Actor.occupyCell(statue);
}
