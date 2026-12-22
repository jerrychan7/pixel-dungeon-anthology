// 对应 [GardenPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/GardenPainter.java#GardenPainter,paint)。

import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { Foliage } from '@logic/actors/blobs/Foliage';
import { Honeypot } from '@logic/items/Honeypot';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { RoomDoorType } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { Painter } from '@logic/levels/painters/Painter';
import { Random } from '@logic/outside';
import { SungrassSeed } from '@logic/plants/Sungrass';

export function paint(level: Level, room: Room): void {
  Painter.fillRect(level, room, Terrain.WALL);
  Painter.fillRect(level, room, 1, Terrain.HIGH_GRASS);
  Painter.fillRect(level, room, 2, Terrain.GRASS);

  room.entrance().raiseType(RoomDoorType.REGULAR);

  if (Random.Int(2) === 0) {
    level.drop(new Honeypot(), room.random());
  } else {
    const bushes = Random.Int(5) === 0 ? 2 : 1;
    for (let i = 0; i < bushes; i += 1) {
      const pos = room.random();
      Painter.set(level, pos, Terrain.GRASS);
      // 第二株和第一株在同一格时，这里会抛错，后面的光照效果就没有了，和原版一样。
      level.plant(new SungrassSeed(), pos);
    }
  }

  const light = level.blobOf(Foliage) ?? new Foliage();
  for (let i = room.top + 1; i < room.bottom; i += 1) {
    for (let j = room.left + 1; j < room.right; j += 1) {
      light.seed(j + LevelGrid.WIDTH * i, 1);
    }
  }
  level.blobs.set(Foliage, light);
}
