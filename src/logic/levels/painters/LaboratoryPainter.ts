// 对应 [LaboratoryPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/LaboratoryPainter.java#LaboratoryPainter,paint,prize)。
// 选角落的那一段在 far-corner.ts。

import type { Item } from '@logic/items/Item';
import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { ItemCategory } from '@content/ItemCategory';
import { Alchemy } from '@logic/actors/blobs/Alchemy';
import { Generator } from '@logic/items/Generator';
import { IronKey } from '@logic/items/keys/IronKey';
import { Potion } from '@logic/items/potions/Potion';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { RoomDoorType } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { Painter } from '@logic/levels/painters/Painter';
import { farCorner } from '@logic/levels/painters/far-corner';
import { Random } from '@logic/outside';
import { at } from '@shared/at';

export function paint(level: Level, room: Room): void {
  Painter.fillRect(level, room, Terrain.WALL);
  Painter.fillRect(level, room, 1, Terrain.EMPTY_SP);

  const entrance = room.entrance();

  const pot = farCorner(room, entrance);
  Painter.set(level, pot, Terrain.ALCHEMY);

  const alchemy = new Alchemy();
  alchemy.seed(pot.x + LevelGrid.WIDTH * pot.y, 1);
  level.blobs.set(Alchemy, alchemy);

  const n = Random.IntRange(2, 3);
  for (let i = 0; i < n; i += 1) {
    let pos: number;
    do {
      pos = room.random();
    } while (at(level.map, pos) !== Terrain.EMPTY_SP || level.heaps.get(pos) !== null);
    level.drop(prize(level), pos);
  }

  entrance.raiseType(RoomDoorType.LOCKED);
  level.addItemToSpawn(new IronKey());
}

function prize(level: Level): Item {
  const item = level.itemToSpanAsPrize();
  if (item instanceof Potion) {
    return item;
  }
  // 不是药水就放回去，排到最后。
  level.addItemToSpawn(item);

  return Generator.randomOf(ItemCategory.POTION);
}
