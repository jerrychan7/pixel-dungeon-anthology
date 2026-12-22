// 对应 [RatKingPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/RatKingPainter.java#RatKingPainter,paint,addChest)。
// addChest 里造物品的那一段抽成了 chestItem。

import type { Item } from '@logic/items/Item';
import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { ItemCategory } from '@content/ItemCategory';
import { RatKing } from '@logic/actors/mobs/npcs/RatKing';
import { Generator } from '@logic/items/Generator';
import { Gold } from '@logic/items/Gold';
import { HeapType } from '@logic/items/HeapType';
import { MissileWeapon } from '@logic/items/weapon/missiles/MissileWeapon';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { RoomDoorType } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { Painter } from '@logic/levels/painters/Painter';
import { Random } from '@logic/outside';

export function paint(level: Level, room: Room): void {
  Painter.fillRect(level, room, Terrain.WALL);
  Painter.fillRect(level, room, 1, Terrain.EMPTY_SP);

  const entrance = room.entrance();
  entrance.raiseType(RoomDoorType.HIDDEN);
  const door = entrance.x + entrance.y * LevelGrid.WIDTH;

  for (let i = room.left + 1; i < room.right; i += 1) {
    addChest(level, (room.top + 1) * LevelGrid.WIDTH + i, door);
    addChest(level, (room.bottom - 1) * LevelGrid.WIDTH + i, door);
  }

  for (let i = room.top + 2; i < room.bottom - 1; i += 1) {
    addChest(level, i * LevelGrid.WIDTH + room.left + 1, door);
    addChest(level, i * LevelGrid.WIDTH + room.right - 1, door);
  }

  let chest = level.heaps.get(room.random());
  while (chest === null) {
    chest = level.heaps.get(room.random());
  }
  chest.type = HeapType.MIMIC;

  const king = new RatKing();
  king.pos = room.random(1);
  level.mobs.add(king);
}

function addChest(level: Level, pos: number, door: number): void {
  // 门里面的一格不放，这时不取随机数。
  if (LevelGrid.NEIGHBOURS4.some((n) => pos === door + n)) {
    return;
  }

  level.drop(chestItem(), pos).type = HeapType.CHEST;
}

function chestItem(): Item {
  switch (Random.Int(10)) {
    case 0: {
      const weapon = Generator.randomOf(ItemCategory.WEAPON);
      if (weapon instanceof MissileWeapon) {
        weapon.setQuantity(1);
      } else {
        weapon.degradeBy(Random.Int(3));
      }
      return weapon;
    }
    case 1:
      return Generator.randomOf(ItemCategory.ARMOR).degradeBy(Random.Int(3));
    default:
      return new Gold(Random.IntRange(1, 5));
  }
}
