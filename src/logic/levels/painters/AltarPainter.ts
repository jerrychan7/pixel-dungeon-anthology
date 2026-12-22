// 对应 [AltarPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/AltarPainter.java#AltarPainter,paint)。

import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { Dungeon } from '@logic/Dungeon';
import { SacrificialFire } from '@logic/actors/blobs/SacrificialFire';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { RoomDoorType } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { Painter } from '@logic/levels/painters/Painter';

export function paint(level: Level, room: Room): void {
  Painter.fillRect(level, room, Terrain.WALL);
  const inside = Dungeon.bossLevel(Dungeon.depth + 1) ? Terrain.HIGH_GRASS : Terrain.CHASM;
  Painter.fillRect(level, room, 1, inside);

  const c = room.center();
  const door = room.entrance();
  if (door.x === room.left || door.x === room.right) {
    const p = Painter.drawInside(level, room, door, Math.abs(door.x - c.x) - 2, Terrain.EMPTY_SP);
    for (; p.y !== c.y; p.y += p.y < c.y ? 1 : -1) {
      Painter.set(level, p, Terrain.EMPTY_SP);
    }
  } else {
    const p = Painter.drawInside(level, room, door, Math.abs(door.y - c.y) - 2, Terrain.EMPTY_SP);
    for (; p.x !== c.x; p.x += p.x < c.x ? 1 : -1) {
      Painter.set(level, p, Terrain.EMPTY_SP);
    }
  }

  Painter.fill(level, c.x - 1, c.y - 1, 3, 3, Terrain.EMBERS);
  Painter.set(level, c, Terrain.PEDESTAL);

  const fire = level.blobOf(SacrificialFire) ?? new SacrificialFire();
  fire.seed(c.x + c.y * LevelGrid.WIDTH, 5 + Dungeon.depth * 5);
  level.blobs.set(SacrificialFire, fire);

  door.raiseType(RoomDoorType.EMPTY);
}
