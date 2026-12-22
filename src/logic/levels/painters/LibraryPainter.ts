// 对应 [LibraryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LibraryPainter.java#LibraryPainter,paint,prize)。

import type { Item } from '@logic/items/Item';
import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { ItemCategory } from '@content/ItemCategory';
import { Generator } from '@logic/items/Generator';
import { IronKey } from '@logic/items/keys/IronKey';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { RoomDoorType } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { Painter } from '@logic/levels/painters/Painter';
import { Random } from '@logic/outside';
import { at } from '@shared/at';

export function paint(level: Level, room: Room): void {
  Painter.fillRect(level, room, Terrain.WALL);
  Painter.fillRect(level, room, 1, Terrain.EMPTY);

  const door = room.entrance();

  // 门对面放一排书架，门里面那一格的两侧放雕像。先放书架，再看两侧是不是空地。
  if (door.x === room.left) {
    Painter.fill(level, room.right - 1, room.top + 1, 1, room.height() - 1, Terrain.BOOKSHELF);
    placeStatue(level, room.left + 1, door.y - 1);
    placeStatue(level, room.left + 1, door.y + 1);
  } else if (door.x === room.right) {
    Painter.fill(level, room.left + 1, room.top + 1, 1, room.height() - 1, Terrain.BOOKSHELF);
    placeStatue(level, room.right - 1, door.y - 1);
    placeStatue(level, room.right - 1, door.y + 1);
  } else if (door.y === room.top) {
    Painter.fill(level, room.left + 1, room.bottom - 1, room.width() - 1, 1, Terrain.BOOKSHELF);
    placeStatue(level, door.x + 1, room.top + 1);
    placeStatue(level, door.x - 1, room.top + 1);
  } else if (door.y === room.bottom) {
    Painter.fill(level, room.left + 1, room.top + 1, room.width() - 1, 1, Terrain.BOOKSHELF);
    placeStatue(level, door.x + 1, room.bottom - 1);
    placeStatue(level, door.x - 1, room.bottom - 1);
  }

  const n = Random.IntRange(2, 3);
  for (let i = 0; i < n; i += 1) {
    let pos: number;
    do {
      pos = room.random();
    } while (at(level.map, pos) !== Terrain.EMPTY || level.heaps.get(pos) !== null);
    level.drop(prize(level), pos);
  }

  door.raiseType(RoomDoorType.LOCKED);
  level.addItemToSpawn(new IronKey());
}

// 门靠近墙角时，有一侧是墙，不放。
function placeStatue(level: Level, x: number, y: number): void {
  if (at(level.map, x + y * LevelGrid.WIDTH) === Terrain.EMPTY) {
    Painter.set(level, x, y, Terrain.STATUE);
  }
}

function prize(level: Level): Item {
  const item = level.itemToSpanAsPrize();
  if (item instanceof Scroll) {
    return item;
  }
  // 不是卷轴就放回去，排到最后。
  level.addItemToSpawn(item);

  return Generator.randomOf(ItemCategory.SCROLL);
}
