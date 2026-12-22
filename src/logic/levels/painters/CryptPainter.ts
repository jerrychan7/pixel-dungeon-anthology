// 对应 [CryptPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/CryptPainter.java#CryptPainter,paint,prize)。

import type { Item } from '@logic/items/Item';
import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { ItemCategory } from '@content/ItemCategory';
import { Generator } from '@logic/items/Generator';
import { HeapType } from '@logic/items/HeapType';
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
    Painter.set(level, room.right - 1, room.top + 1, Terrain.STATUE);
    Painter.set(level, room.right - 1, room.bottom - 1, Terrain.STATUE);
    cx = room.right - 2;
  } else if (door.x === room.right) {
    Painter.set(level, room.left + 1, room.top + 1, Terrain.STATUE);
    Painter.set(level, room.left + 1, room.bottom - 1, Terrain.STATUE);
    cx = room.left + 2;
  } else if (door.y === room.top) {
    Painter.set(level, room.left + 1, room.bottom - 1, Terrain.STATUE);
    Painter.set(level, room.right - 1, room.bottom - 1, Terrain.STATUE);
    cy = room.bottom - 2;
  } else if (door.y === room.bottom) {
    Painter.set(level, room.left + 1, room.top + 1, Terrain.STATUE);
    Painter.set(level, room.right - 1, room.top + 1, Terrain.STATUE);
    cy = room.top + 2;
  }

  level.drop(prize(), cx + cy * LevelGrid.WIDTH).type = HeapType.TOMB;
}

function prize(): Item {
  let best = Generator.randomOf(ItemCategory.ARMOR);

  for (let i = 0; i < 3; i += 1) {
    const another = Generator.randomOf(ItemCategory.ARMOR);
    if (another.level() > best.level()) {
      best = another;
    }
  }

  return best;
}
