// 对应 [PoolPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/PoolPainter.java#PoolPainter,NPIRANHAS,paint,prize)。
// 奖品放在哪一格在 far-middle.ts，prize 里造几件、留最好的那一段在 best-of.ts。

import type { Item } from '@logic/items/Item';
import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { Actor } from '@logic/actors/Actor';
import { Piranha } from '@logic/actors/mobs/Piranha';
import { HeapType } from '@logic/items/HeapType';
import { PotionOfInvisibility } from '@logic/items/potions/PotionOfInvisibility';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { RoomDoorType } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { Painter } from '@logic/levels/painters/Painter';
import { bestOf } from '@logic/levels/painters/best-of';
import { farMiddle } from '@logic/levels/painters/far-middle';
import { Random } from '@logic/outside';
import { at } from '@shared/at';

const NPIRANHAS = 3;

export function paint(level: Level, room: Room): void {
  Painter.fillRect(level, room, Terrain.WALL);
  Painter.fillRect(level, room, 1, Terrain.WATER);

  const door = room.entrance();
  door.raiseType(RoomDoorType.REGULAR);

  const middle = farMiddle(room, door);
  const pos = middle.x + middle.y * LevelGrid.WIDTH;
  // 先造奖品，再取是不是箱子；陷阱房间的次序相反。
  level.drop(prize(level), pos).type = Random.Int(3) === 0 ? HeapType.CHEST : HeapType.HEAP;
  Painter.set(level, pos, Terrain.PEDESTAL);

  level.addItemToSpawn(new PotionOfInvisibility());

  for (let i = 0; i < NPIRANHAS; i += 1) {
    const piranha = new Piranha();
    do {
      piranha.pos = room.random();
    } while (at(level.map, piranha.pos) !== Terrain.WATER || Actor.findChar(piranha.pos) !== null);
    level.mobs.add(piranha);
    Actor.occupyCell(piranha);
  }
}

function prize(level: Level): Item {
  return level.itemToSpanAsPrize() ?? bestOf(5);
}
