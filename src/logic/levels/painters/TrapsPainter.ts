// 对应 [TrapsPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/TrapsPainter.java#TrapsPainter,paint,prize)。
// 奖品放在哪一格在 far-middle.ts，prize 里造几件、留最好的那一段在 best-of.ts。

import type { Item } from '@logic/items/Item';
import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { Dungeon } from '@logic/Dungeon';
import { HeapType } from '@logic/items/HeapType';
import { PotionOfLevitation } from '@logic/items/potions/PotionOfLevitation';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { RoomDoorType } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { Painter } from '@logic/levels/painters/Painter';
import { bestOf } from '@logic/levels/painters/best-of';
import { farMiddle } from '@logic/levels/painters/far-middle';
import { Random } from '@logic/outside';

export function paint(level: Level, room: Room): void {
  const inside = Random.element([
    Terrain.TOXIC_TRAP,
    Terrain.TOXIC_TRAP,
    Terrain.TOXIC_TRAP,
    Terrain.PARALYTIC_TRAP,
    Terrain.PARALYTIC_TRAP,
    Dungeon.bossLevel(Dungeon.depth + 1) ? Terrain.SUMMONING_TRAP : Terrain.CHASM,
  ]);
  Painter.fillRect(level, room, Terrain.WALL);
  Painter.fillRect(level, room, 1, inside);

  const door = room.entrance();
  door.raiseType(RoomDoorType.REGULAR);

  const lastRow = inside === Terrain.CHASM ? Terrain.CHASM : Terrain.EMPTY;

  const middle = farMiddle(room, door);
  if (door.x === room.left || door.x === room.right) {
    Painter.fill(level, middle.x, room.top + 1, 1, room.height() - 1, lastRow);
  } else {
    Painter.fill(level, room.left + 1, middle.y, room.width() - 1, 1, lastRow);
  }

  const pos = middle.x + middle.y * LevelGrid.WIDTH;
  if (Random.Int(3) === 0) {
    // 先填上地面，否则奖品会掉进深坑。
    if (lastRow === Terrain.CHASM) {
      Painter.set(level, pos, Terrain.EMPTY);
    }
    level.drop(prize(level), pos).type = HeapType.CHEST;
  } else {
    Painter.set(level, pos, Terrain.PEDESTAL);
    level.drop(prize(level), pos);
  }

  level.addItemToSpawn(new PotionOfLevitation());
}

function prize(level: Level): Item {
  return level.itemToSpanAsPrize() ?? bestOf(4);
}
