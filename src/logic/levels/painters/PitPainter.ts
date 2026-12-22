// 对应 [PitPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PitPainter.java#PitPainter,paint,prize)。
// 选角落的那一段在 far-corner.ts。

import type { Item } from '@logic/items/Item';
import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { ItemCategory } from '@content/ItemCategory';
import { Generator } from '@logic/items/Generator';
import { HeapType } from '@logic/items/HeapType';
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
  entrance.raiseType(RoomDoorType.LOCKED);

  Painter.set(level, farCorner(room, entrance), Terrain.EMPTY_WELL);

  let remains = room.random();
  while (at(level.map, remains) === Terrain.EMPTY_WELL) {
    remains = room.random();
  }

  level.drop(new IronKey(), remains).type = HeapType.SKELETON;

  if (Random.Int(5) === 0) {
    level.drop(Generator.randomOf(ItemCategory.RING), remains);
  } else {
    level.drop(Generator.randomOf(Random.oneOf(ItemCategory.WEAPON, ItemCategory.ARMOR)), remains);
  }

  const n = Random.IntRange(1, 2);
  for (let i = 0; i < n; i += 1) {
    level.drop(prize(level), remains);
  }
}

function prize(level: Level): Item {
  return (
    level.itemToSpanAsPrize() ??
    Generator.randomOf(
      Random.oneOf(ItemCategory.POTION, ItemCategory.SCROLL, ItemCategory.FOOD, ItemCategory.GOLD),
    )
  );
}
