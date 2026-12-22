// 对应 [StoragePainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StoragePainter.java#StoragePainter,paint,prize)。

import type { Item } from '@logic/items/Item';
import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { ItemCategory } from '@content/ItemCategory';
import { Generator } from '@logic/items/Generator';
import { PotionOfLiquidFlame } from '@logic/items/potions/PotionOfLiquidFlame';
import { RoomDoorType } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { Painter } from '@logic/levels/painters/Painter';
import { Random } from '@logic/outside';
import { at } from '@shared/at';

export function paint(level: Level, room: Room): void {
  Painter.fillRect(level, room, Terrain.WALL);
  Painter.fillRect(level, room, 1, Terrain.EMPTY_SP);

  const n = Random.IntRange(3, 4);
  for (let i = 0; i < n; i += 1) {
    let pos: number;
    do {
      pos = room.random();
    } while (at(level.map, pos) !== Terrain.EMPTY_SP);
    level.drop(prize(level), pos);
  }

  room.entrance().raiseType(RoomDoorType.BARRICADE);
  level.addItemToSpawn(new PotionOfLiquidFlame());
}

function prize(level: Level): Item {
  return (
    level.itemToSpanAsPrize() ??
    Generator.randomOf(
      Random.oneOf(
        ItemCategory.POTION,
        ItemCategory.SCROLL,
        ItemCategory.FOOD,
        ItemCategory.GOLD,
        ItemCategory.MISC,
      ),
    )
  );
}
