// 对应 [CavesLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesLevel.java#CavesLevel,L36-L41,tilesTex,waterTex,water,grass,assignRoomType,decorate,tileName,tileDesc)。
// 矿脉的闪光和 addVisuals 归画面。decorate 的几段抽成了 fillCorners、removeDoors、openChasms。

import type { Room } from '@logic/levels/Room';
import { Assets } from '@content/Assets';
import { BlacksmithQuest } from '@logic/actors/mobs/npcs/Blacksmith';
import { Dungeon } from '@logic/Dungeon';
import { LevelFeeling } from '@logic/levels/Level';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Painter } from '@logic/levels/painters/Painter';
import { Patch } from '@logic/levels/Patch';
import { RegularLevel } from '@logic/levels/RegularLevel';
import { RoomType } from '@logic/levels/RoomType';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';
import { at, present, setAt } from '@shared/at';

const { WIDTH, LENGTH } = LevelGrid;

export class CavesLevel extends RegularLevel {
  constructor() {
    super();
    this.color1 = 0x534f3e;
    this.color2 = 0xb9d661;

    this.viewDistance = 6;
  }

  override tilesTex(): string {
    return Assets.TILES_CAVES;
  }

  override waterTex(): string {
    return Assets.WATER_CAVES;
  }

  protected override water(): boolean[] {
    return Patch.generate(this.feeling === LevelFeeling.WATER ? 0.6 : 0.45, 6);
  }

  protected override grass(): boolean[] {
    return Patch.generate(this.feeling === LevelFeeling.GRASS ? 0.55 : 0.35, 3);
  }

  protected override assignRoomType(): void {
    super.assignRoomType();

    BlacksmithQuest.spawn(this.rooms);
  }

  protected override decorate(): void {
    const { map } = this;

    for (const room of this.rooms) {
      if (room.type === RoomType.STANDARD && room.width() > 3 && room.height() > 3) {
        this.fillCorners(room);
        this.removeDoors(room);
      }
    }

    for (let i = WIDTH + 1; i < LENGTH - WIDTH; i += 1) {
      if (map[i] === Terrain.EMPTY) {
        const n = LevelGrid.NEIGHBOURS4.filter((d) => map[i + d] === Terrain.WALL).length;
        if (Random.Int(6) <= n) {
          map[i] = Terrain.EMPTY_DECO;
        }
      }
    }

    for (let i = 0; i < LENGTH; i += 1) {
      if (map[i] === Terrain.WALL && Random.Int(12) === 0) {
        map[i] = Terrain.WALL_DECO;
      }
    }

    const roomEntrance = present(this.roomEntrance, '入口房间');
    let pos: number;
    do {
      pos = roomEntrance.random();
    } while (pos === this.entrance);
    setAt(this.map, pos, Terrain.SIGN);

    if (!Dungeon.bossLevel(Dungeon.depth + 1)) {
      this.openChasms();
    }
  }

  // 四个内角各有机会填成墙，房间越大机会越大。
  private fillCorners(room: Room): void {
    const s = room.square();
    const left = room.left + 1;
    const right = room.right - 1;
    const top = (room.top + 1) * WIDTH;
    const bottom = (room.bottom - 1) * WIDTH;

    this.fillCorner(s, left + top, -1, -WIDTH);
    this.fillCorner(s, right + top, +1, -WIDTH);
    this.fillCorner(s, left + bottom, -1, +WIDTH);
    this.fillCorner(s, right + bottom, +1, +WIDTH);
  }

  // 角的两面都是墙才填，免得堵住紧挨墙角的门。
  private fillCorner(s: number, corner: number, dx: number, dy: number): void {
    if (
      Random.Int(s) > 8 &&
      at(this.map, corner + dx) === Terrain.WALL &&
      at(this.map, corner + dy) === Terrain.WALL
    ) {
      setAt(this.map, corner, Terrain.WALL);
    }
  }

  private removeDoors(room: Room): void {
    for (const [n, door] of room.connected) {
      if ((n.type === RoomType.STANDARD || n.type === RoomType.TUNNEL) && Random.Int(3) === 0) {
        Painter.set(this, present(door, '房间的门'), Terrain.EMPTY_DECO);
      }
    }
  }

  // 相邻而没有连接的两个标准房间，共用的边够长时，中间开一段深坑。每对房间做两次，结果一样。
  private openChasms(): void {
    for (const r of this.rooms) {
      if (r.type === RoomType.STANDARD) {
        for (const n of r.neigbours) {
          if (n.type === RoomType.STANDARD && !r.connected.has(n)) {
            this.openChasm(r, n);
          }
        }
      }
    }
  }

  private openChasm(r: Room, n: Room): void {
    const w = r.intersect(n);
    if (w.left === w.right && w.bottom - w.top >= 5) {
      Painter.fill(this, w.left, w.top + 2, 1, w.height() - 3, Terrain.CHASM);
    } else if (w.top === w.bottom && w.right - w.left >= 5) {
      Painter.fill(this, w.left + 2, w.top, w.width() - 3, 1, Terrain.CHASM);
    }
  }

  override tileName(tile: number): string {
    switch (tile) {
      case Terrain.GRASS:
        return 'Fluorescent moss';
      case Terrain.HIGH_GRASS:
        return 'Fluorescent mushrooms';
      case Terrain.WATER:
        return 'Freezing cold water.';
      default:
        return super.tileName(tile);
    }
  }

  override tileDesc(tile: number): string {
    switch (tile) {
      case Terrain.ENTRANCE:
        return 'The ladder leads up to the upper depth.';
      case Terrain.EXIT:
        return 'The ladder leads down to the lower depth.';
      case Terrain.HIGH_GRASS:
        return 'Huge mushrooms block the view.';
      case Terrain.WALL_DECO:
        return 'A vein of some ore is visible on the wall. Gold?';
      case Terrain.BOOKSHELF:
        return 'Who would need a bookshelf in a cave?';
      default:
        return super.tileDesc(tile);
    }
  }
}
