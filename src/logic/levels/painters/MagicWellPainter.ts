// 对应 [MagicWellPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/MagicWellPainter.java#MagicWellPainter,WATERS,paint)。

import type { WellWater } from '@logic/actors/blobs/WellWater';
import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { WaterOfAwareness } from '@logic/actors/blobs/WaterOfAwareness';
import { WaterOfHealth } from '@logic/actors/blobs/WaterOfHealth';
import { WaterOfTransmutation } from '@logic/actors/blobs/WaterOfTransmutation';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { RoomDoorType } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { Painter } from '@logic/levels/painters/Painter';
import { Random } from '@logic/outside';

export function paint(level: Level, room: Room): void {
  Painter.fillRect(level, room, Terrain.WALL);
  Painter.fillRect(level, room, 1, Terrain.EMPTY);

  const c = room.center();
  Painter.set(level, c.x, c.y, Terrain.WELL);

  const waters: (new () => WellWater)[] = [WaterOfAwareness, WaterOfHealth, WaterOfTransmutation];
  const waterClass = Random.element(waters);

  const water = level.blobOf(waterClass) ?? new waterClass();
  water.seed(c.x + LevelGrid.WIDTH * c.y, 1);
  level.blobs.set(waterClass, water);

  room.entrance().raiseType(RoomDoorType.REGULAR);
}
