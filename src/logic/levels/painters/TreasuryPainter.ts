// 对应 [TreasuryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TreasuryPainter.java#TreasuryPainter,paint)。

import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { Gold } from '@logic/items/Gold';
import { HeapType } from '@logic/items/HeapType';
import { IronKey } from '@logic/items/keys/IronKey';
import { RoomDoorType } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { Painter } from '@logic/levels/painters/Painter';
import { Random } from '@logic/outside';
import { at } from '@shared/at';

export function paint(level: Level, room: Room): void {
  Painter.fillRect(level, room, Terrain.WALL);
  Painter.fillRect(level, room, 1, Terrain.EMPTY);

  Painter.set(level, room.center(), Terrain.STATUE);

  const heapType = Random.Int(2) === 0 ? HeapType.CHEST : HeapType.HEAP;

  const n = Random.IntRange(2, 3);
  for (let i = 0; i < n; i += 1) {
    let pos: number;
    do {
      pos = room.random();
    } while (at(level.map, pos) !== Terrain.EMPTY || level.heaps.get(pos) !== null);
    level.drop(new Gold().random(), pos).type =
      i === 0 && heapType === HeapType.CHEST ? HeapType.MIMIC : heapType;
  }

  if (heapType === HeapType.HEAP) {
    for (let i = 0; i < 6; i += 1) {
      let pos: number;
      do {
        pos = room.random();
      } while (at(level.map, pos) !== Terrain.EMPTY);
      level.drop(new Gold(Random.IntRange(1, 3)), pos);
    }
  }

  room.entrance().raiseType(RoomDoorType.LOCKED);
  level.addItemToSpawn(new IronKey());
}
