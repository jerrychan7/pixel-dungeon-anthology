// 对应 [BlacksmithPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/BlacksmithPainter.java#BlacksmithPainter,paint)。

import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { ItemCategory } from '@content/ItemCategory';
import { Actor } from '@logic/actors/Actor';
import { Blacksmith } from '@logic/actors/mobs/npcs/Blacksmith';
import { Generator } from '@logic/items/Generator';
import { RoomDoorType } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { Painter } from '@logic/levels/painters/Painter';
import { Random } from '@logic/outside';
import { at } from '@shared/at';

export function paint(level: Level, room: Room): void {
  Painter.fillRect(level, room, Terrain.WALL);
  Painter.fillRect(level, room, 1, Terrain.FIRE_TRAP);
  Painter.fillRect(level, room, 2, Terrain.EMPTY_SP);

  for (let i = 0; i < 2; i += 1) {
    let pos: number;
    do {
      pos = room.random();
    } while (at(level.map, pos) !== Terrain.EMPTY_SP);
    level.drop(Generator.randomOf(Random.oneOf(ItemCategory.ARMOR, ItemCategory.WEAPON)), pos);
  }

  for (const door of room.doors()) {
    door.raiseType(RoomDoorType.UNLOCKED);
    Painter.drawInside(level, room, door, 1, Terrain.EMPTY);
  }

  const npc = new Blacksmith();
  do {
    npc.pos = room.random(1);
  } while (level.heaps.get(npc.pos) !== null);
  level.mobs.add(npc);
  Actor.occupyCell(npc);
}
