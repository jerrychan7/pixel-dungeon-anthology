// 对应 [StandardPainter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/painters/StandardPainter.java#StandardPainter,paint,paintBurned,paintGraveyard,paintStriped,paintStudy,paintBridge,paintFissure)。
// paint 里选画法的 switch 抽成了 paintSpecial；每种画法的条件从那里移进了各自的函数，不满足时返回假。

import type { Level } from '@logic/levels/Level';
import type { Room } from '@logic/levels/Room';
import { Dungeon } from '@logic/Dungeon';
import { Generator } from '@logic/items/Generator';
import { Gold } from '@logic/items/Gold';
import { HeapType } from '@logic/items/HeapType';
import { LevelFeeling } from '@logic/levels/Level';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { RoomDoorType } from '@logic/levels/Room';
import { Terrain } from '@logic/levels/Terrain';
import { Painter } from '@logic/levels/painters/Painter';
import { Random } from '@logic/outside';
import { at, setAt } from '@shared/at';

export function paint(level: Level, room: Room): void {
  Painter.fillRect(level, room, Terrain.WALL);
  for (const door of room.doors()) {
    door.raiseType(RoomDoorType.REGULAR);
  }

  if (!Dungeon.bossLevel() && Random.Int(5) === 0 && paintSpecial(level, room)) {
    return;
  }

  Painter.fillRect(level, room, 1, Terrain.EMPTY);
}

// 六种特别的画法里选一种。房间不满足条件时什么也不画，返回假。
function paintSpecial(level: Level, room: Room): boolean {
  switch (Random.Int(6)) {
    case 0:
      // 草茂盛的层没有墓地，换成烧过的房间。
      return level.feeling === LevelFeeling.GRASS
        ? paintBurned(level, room)
        : paintGraveyard(level, room);
    case 1:
      return paintBurned(level, room);
    case 2:
      return paintStriped(level, room);
    case 3:
      return paintStudy(level, room);
    case 4:
      // 水多的层没有桥，换成裂缝。
      return level.feeling === LevelFeeling.WATER
        ? paintFissure(level, room)
        : paintBridge(level, room);
    default:
      return paintFissure(level, room);
  }
}

// 墙里面的整块。
function fillInside(level: Level, room: Room, terrain: number): void {
  Painter.fill(level, room.left + 1, room.top + 1, room.width() - 1, room.height() - 1, terrain);
}

function paintBurned(level: Level, room: Room): boolean {
  if (Dungeon.depth <= 1) {
    return false;
  }

  for (let i = room.top + 1; i < room.bottom; i += 1) {
    for (let j = room.left + 1; j < room.right; j += 1) {
      setAt(level.map, i * LevelGrid.WIDTH + j, burnedTile());
    }
  }
  return true;
}

function burnedTile(): number {
  switch (Random.Int(5)) {
    case 0:
      return Terrain.EMPTY;
    case 1:
      return Terrain.FIRE_TRAP;
    case 2:
      return Terrain.SECRET_FIRE_TRAP;
    case 3:
      return Terrain.INACTIVE_TRAP;
    default:
      return Terrain.EMBERS;
  }
}

function paintGraveyard(level: Level, room: Room): boolean {
  if (Math.min(room.width(), room.height()) < 4 || Math.max(room.width(), room.height()) < 6) {
    return false;
  }

  fillInside(level, room, Terrain.GRASS);

  const w = room.width() - 1;
  const h = room.height() - 1;
  const nGraves = Math.trunc(Math.max(w, h) / 2);

  const index = Random.Int(nGraves);

  const shift = Random.Int(2);
  for (let i = 0; i < nGraves; i += 1) {
    const pos =
      w > h
        ? room.left + 1 + shift + i * 2 + (room.top + 2 + Random.Int(h - 2)) * LevelGrid.WIDTH
        : room.left + 2 + Random.Int(w - 2) + (room.top + 1 + shift + i * 2) * LevelGrid.WIDTH;
    level.drop(i === index ? Generator.random() : new Gold(), pos).type = HeapType.TOMB;
  }
  return true;
}

function paintStriped(level: Level, room: Room): boolean {
  if (Math.max(room.width(), room.height()) < 4) {
    return false;
  }

  fillInside(level, room, Terrain.EMPTY_SP);

  if (room.width() > room.height()) {
    for (let i = room.left + 2; i < room.right; i += 2) {
      Painter.fill(level, i, room.top + 1, 1, room.height() - 1, Terrain.HIGH_GRASS);
    }
  } else {
    for (let i = room.top + 2; i < room.bottom; i += 2) {
      Painter.fill(level, room.left + 1, i, room.width() - 1, 1, Terrain.HIGH_GRASS);
    }
  }
  return true;
}

function paintStudy(level: Level, room: Room): boolean {
  if (room.width() < 6 || room.height() < 6) {
    return false;
  }

  fillInside(level, room, Terrain.BOOKSHELF);
  Painter.fillRect(level, room, 2, Terrain.EMPTY_SP);

  for (const door of room.doors()) {
    Painter.drawInside(level, room, door, 1, Terrain.EMPTY);
  }

  Painter.set(level, room.center(), Terrain.PEDESTAL);
  return true;
}

function paintBridge(level: Level, room: Room): boolean {
  if (room.connected.size !== 2 || room.width() < 4 || room.height() < 4) {
    return false;
  }

  const isChasm =
    !Dungeon.bossLevel() && !Dungeon.bossLevel(Dungeon.depth + 1) && Random.Int(3) === 0;
  fillInside(level, room, isChasm ? Terrain.CHASM : Terrain.WATER);

  const doors = room.doors();
  const door1 = at(doors, 0);
  const door2 = at(doors, 1);
  const dx = Math.abs(door1.x - door2.x);
  const dy = Math.abs(door1.y - door2.y);
  const minX = Math.min(door1.x, door2.x);
  const minY = Math.min(door1.y, door2.y);

  if (dx === room.width()) {
    // 左右相对。中心的两个坐标都会取随机数，只用其中一个。
    const s = Math.trunc(room.width() / 2);

    Painter.drawInside(level, room, door1, s, Terrain.EMPTY_SP);
    Painter.drawInside(level, room, door2, s, Terrain.EMPTY_SP);
    Painter.fill(level, room.center().x, minY, 1, dy + 1, Terrain.EMPTY_SP);
  } else if (dy === room.height()) {
    // 上下相对。
    const s = Math.trunc(room.height() / 2);

    Painter.drawInside(level, room, door1, s, Terrain.EMPTY_SP);
    Painter.drawInside(level, room, door2, s, Terrain.EMPTY_SP);
    Painter.fill(level, minX, room.center().y, dx + 1, 1, Terrain.EMPTY_SP);
  } else if (dx === 0) {
    // 都在左边，或者都在右边。
    const x = door1.x === room.left ? room.left + 1 : room.right - 1;
    Painter.fill(level, x, minY, 1, dy + 1, Terrain.EMPTY_SP);
  } else if (dy === 0) {
    // 都在上边，或者都在下边。
    const y = door1.y === room.top ? room.top + 1 : room.bottom - 1;
    Painter.fill(level, minX, y, dx + 1, 1, Terrain.EMPTY_SP);
  } else if (door1.y === room.top || door1.y === room.bottom) {
    // 在相邻的两条边上，往里走到拐角相遇。
    Painter.drawInside(level, room, door1, dy, Terrain.EMPTY_SP);
    Painter.drawInside(level, room, door2, dx, Terrain.EMPTY_SP);
  } else {
    Painter.drawInside(level, room, door1, dx, Terrain.EMPTY_SP);
    Painter.drawInside(level, room, door2, dy, Terrain.EMPTY_SP);
  }
  return true;
}

function paintFissure(level: Level, room: Room): boolean {
  if (
    Dungeon.bossLevel() ||
    Dungeon.bossLevel(Dungeon.depth + 1) ||
    Math.min(room.width(), room.height()) < 5
  ) {
    return false;
  }

  fillInside(level, room, Terrain.EMPTY);

  for (let i = room.top + 2; i < room.bottom - 1; i += 1) {
    for (let j = room.left + 2; j < room.right - 1; j += 1) {
      const v = Math.min(i - room.top, room.bottom - i);
      const h = Math.min(j - room.left, room.right - j);
      // 离墙远的一定是深坑，不取随机数。
      if (Math.min(v, h) > 2 || Random.Int(2) === 0) {
        Painter.set(level, j, i, Terrain.CHASM);
      }
    }
  }
  return true;
}
