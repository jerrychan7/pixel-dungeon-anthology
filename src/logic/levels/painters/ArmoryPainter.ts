// 对应 [ArmoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/ArmoryPainter.java#ArmoryPainter,paint,prize)。
// 选角落的那一段在 far-corner.ts。

import type { Item } from '@logic/items/Item';
import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { ItemCategory } from '@content/ItemCategory';
import { Bomb } from '@logic/items/Bomb';
import { Generator } from '@logic/items/Generator';
import { IronKey } from '@logic/items/keys/IronKey';
import { RoomDoorType } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { Painter } from '@logic/levels/painters/Painter';
import { farCorner } from '@logic/levels/painters/far-corner';
import { Random } from '@logic/outside';
import { at } from '@shared/at';

export function paint(level: Level, room: Room): void {
  Painter.fillRect(level, room, Terrain.WALL);
  Painter.fillRect(level, room, 1, Terrain.EMPTY);

  const entrance = room.entrance();
  Painter.set(level, farCorner(room, entrance), Terrain.STATUE);

  const n = 3 + (Random.Int(4) === 0 ? 1 : 0);
  for (let i = 0; i < n; i += 1) {
    let pos: number;
    do {
      pos = room.random();
    } while (at(level.map, pos) !== Terrain.EMPTY || level.heaps.get(pos) !== null);
    level.drop(prize(), pos);
  }

  entrance.raiseType(RoomDoorType.LOCKED);
  level.addItemToSpawn(new IronKey());
}

function prize(): Item {
  return Random.Int(6) === 0
    ? new Bomb().random()
    : Generator.randomOf(Random.oneOf(ItemCategory.ARMOR, ItemCategory.WEAPON));
}
