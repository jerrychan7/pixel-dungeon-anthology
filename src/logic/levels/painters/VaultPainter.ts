// 对应 [VaultPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/VaultPainter.java#VaultPainter,paint,prize)。

import type { Item } from '@logic/items/Item';
import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { ItemCategory } from '@content/ItemCategory';
import { Generator } from '@logic/items/Generator';
import { HeapType } from '@logic/items/HeapType';
import { GoldenKey } from '@logic/items/keys/GoldenKey';
import { IronKey } from '@logic/items/keys/IronKey';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { RoomDoorType } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { Painter } from '@logic/levels/painters/Painter';
import { Random } from '@logic/outside';
import { at } from '@shared/at';

export function paint(level: Level, room: Room): void {
  Painter.fillRect(level, room, Terrain.WALL);
  Painter.fillRect(level, room, 1, Terrain.EMPTY_SP);
  Painter.fillRect(level, room, 2, Terrain.EMPTY);

  const cx = Math.trunc((room.left + room.right) / 2);
  const cy = Math.trunc((room.top + room.bottom) / 2);
  const c = cx + cy * LevelGrid.WIDTH;

  switch (Random.Int(3)) {
    case 0:
      level.drop(prize(), c).type = HeapType.LOCKED_CHEST;
      level.addItemToSpawn(new GoldenKey());
      break;

    case 1: {
      let i1: Item;
      let i2: Item;
      do {
        i1 = prize();
        i2 = prize();
      } while (i1.constructor === i2.constructor);
      level.drop(i1, c).type = HeapType.CRYSTAL_CHEST;
      level.drop(i2, c + at(LevelGrid.NEIGHBOURS8, Random.Int(8))).type = HeapType.CRYSTAL_CHEST;
      level.addItemToSpawn(new GoldenKey());
      break;
    }

    default:
      level.drop(prize(), c);
      Painter.set(level, c, Terrain.PEDESTAL);
      break;
  }

  room.entrance().raiseType(RoomDoorType.LOCKED);
  level.addItemToSpawn(new IronKey());
}

function prize(): Item {
  return Generator.randomOf(Random.oneOf(ItemCategory.WAND, ItemCategory.RING));
}
