// 对应 [CavesBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CavesBossLevel.java#CavesBossLevel,ROOM_LEFT,ROOM_RIGHT,ROOM_TOP,ROOM_BOTTOM,arenaDoor,enteredArena,keyDropped,tilesTex,waterTex,DOOR,ENTERED,DROPPED,storeInBundle,restoreFromBundle,build,decorate,createMobs,respawner,createItems,randomRespawnCell,press,drop,outsideEntraceRoom,tileName,tileDesc)。
// addVisuals 归画面。

import { t } from '@logic/levels/i18n';
import type { Actor } from '@logic/actors/Actor';
import type { Char } from '@logic/actors/Char';
import type { Bundle } from '@logic/Bundlable';
import type { Heap } from '@logic/items/Heap';
import type { Item } from '@logic/items/Item';
import { Assets } from '@content/Assets';
import { Bestiary } from '@logic/actors/mobs/Bestiary';
import { Bones } from '@logic/Bones';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { HeapType } from '@logic/items/HeapType';
import { SkeletonKey } from '@logic/items/keys/SkeletonKey';
import { Level } from '@logic/levels/Level';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Painter } from '@logic/levels/painters/Painter';
import { Patch } from '@logic/levels/Patch';
import { Terrain } from '@logic/levels/Terrain';
import { notify, Random } from '@logic/outside';
import { at, setAt } from '@shared/at';

const { WIDTH, HEIGHT, LENGTH } = LevelGrid;

// 入口小屋里面的范围，墙在外面一圈。
const ROOM_LEFT = Math.trunc(WIDTH / 2) - 2;
const ROOM_RIGHT = Math.trunc(WIDTH / 2) + 2;
const ROOM_TOP = Math.trunc(HEIGHT / 2) - 2;
const ROOM_BOTTOM = Math.trunc(HEIGHT / 2) + 2;

const DOOR = 'door';
const ENTERED = 'entered';
// 原版就多写了一个 p。
const DROPPED = 'droppped';

function outsideEntraceRoom(cell: number): boolean {
  const cx = cell % WIDTH;
  const cy = Math.trunc(cell / WIDTH);
  return cx < ROOM_LEFT - 1 || cx > ROOM_RIGHT + 1 || cy < ROOM_TOP - 1 || cy > ROOM_BOTTOM + 1;
}

export class CavesBossLevel extends Level {
  private arenaDoor = 0;
  private enteredArena = false;
  private keyDropped = false;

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

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(DOOR, this.arenaDoor);
    bundle.put(ENTERED, this.enteredArena);
    bundle.put(DROPPED, this.keyDropped);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.arenaDoor = bundle.getInt(DOOR);
    this.enteredArena = bundle.getBoolean(ENTERED);
    this.keyDropped = bundle.getBoolean(DROPPED);
  }

  protected override build(): boolean {
    const { map } = this;

    this.digArena();

    setAt(map, this.exit, Terrain.LOCKED_EXIT);

    for (let i = 0; i < LENGTH; i += 1) {
      if (map[i] === Terrain.EMPTY && Random.Int(6) === 0) {
        map[i] = Terrain.INACTIVE_TRAP;
      }
    }

    const width = ROOM_RIGHT - ROOM_LEFT + 1;
    const height = ROOM_BOTTOM - ROOM_TOP + 1;
    Painter.fill(this, ROOM_LEFT - 1, ROOM_TOP - 1, width + 2, height + 2, Terrain.WALL);
    Painter.fill(this, ROOM_LEFT, ROOM_TOP + 1, width, height - 1, Terrain.EMPTY);
    Painter.fill(this, ROOM_LEFT, ROOM_TOP, width, 1, Terrain.TOXIC_TRAP);

    this.arenaDoor = Random.Int(ROOM_LEFT, ROOM_RIGHT) + (ROOM_BOTTOM + 1) * WIDTH;
    setAt(map, this.arenaDoor, Terrain.DOOR);

    this.entrance =
      Random.Int(ROOM_LEFT + 1, ROOM_RIGHT - 1) + Random.Int(ROOM_TOP + 1, ROOM_BOTTOM - 1) * WIDTH;
    setAt(map, this.entrance, Terrain.ENTRANCE);

    const patch = Patch.generate(0.45, 6);
    for (let i = 0; i < LENGTH; i += 1) {
      if (map[i] === Terrain.EMPTY && at(patch, i)) {
        map[i] = Terrain.WATER;
      }
    }

    return true;
  }

  // build 的一段：挖八个包住小屋的矩形，出口放在最高的那一个上面。
  private digArena(): void {
    let topMost = Number.POSITIVE_INFINITY;

    for (let i = 0; i < 8; i += 1) {
      let left: number;
      let right: number;
      let top: number;
      let bottom: number;
      if (Random.Int(2) === 0) {
        left = Random.Int(1, ROOM_LEFT - 3);
        right = ROOM_RIGHT + 3;
      } else {
        left = ROOM_LEFT - 3;
        right = Random.Int(ROOM_RIGHT + 3, WIDTH - 1);
      }
      // 原版上边用的是 ROOM_LEFT，下边的随机下限用的是 ROOM_TOP，照原版。
      if (Random.Int(2) === 0) {
        top = Random.Int(2, ROOM_TOP - 3);
        bottom = ROOM_BOTTOM + 3;
      } else {
        top = ROOM_LEFT - 3;
        bottom = Random.Int(ROOM_TOP + 3, HEIGHT - 1);
      }

      Painter.fill(this, left, top, right - left + 1, bottom - top + 1, Terrain.EMPTY);

      if (top < topMost) {
        topMost = top;
        this.exit = Random.Int(left, right) + (top - 1) * WIDTH;
      }
    }
  }

  protected override decorate(): void {
    const { map } = this;

    for (let i = WIDTH + 1; i < LENGTH - WIDTH; i += 1) {
      if (map[i] === Terrain.EMPTY) {
        const n = [i + 1, i - 1, i + WIDTH, i - WIDTH].filter(
          (cell) => map[cell] === Terrain.WALL,
        ).length;
        if (Random.Int(8) <= n) {
          map[i] = Terrain.EMPTY_DECO;
        }
      }
    }

    for (let i = 0; i < LENGTH; i += 1) {
      if (map[i] === Terrain.WALL && Random.Int(8) === 0) {
        map[i] = Terrain.WALL_DECO;
      }
    }

    let sign: number;
    do {
      sign = Random.Int(ROOM_LEFT, ROOM_RIGHT) + Random.Int(ROOM_TOP, ROOM_BOTTOM) * WIDTH;
    } while (sign === this.entrance);
    setAt(map, sign, Terrain.SIGN);
  }

  protected override createMobs(): void {
    // DM-300 在英雄走出小屋时才造。
  }

  override respawner(): Actor | null {
    return null;
  }

  protected override createItems(): void {
    const item = Bones.get();
    if (item !== null) {
      let pos: number;
      do {
        pos =
          Random.IntRange(ROOM_LEFT, ROOM_RIGHT) +
          Random.IntRange(ROOM_TOP + 1, ROOM_BOTTOM) * WIDTH;
      } while (pos === this.entrance || at(this.map, pos) === Terrain.SIGN);
      this.drop(item, pos).type = HeapType.SKELETON;
    }
  }

  override randomRespawnCell(): number {
    return -1;
  }

  override press(cell: number, hero: Char | null): void {
    super.press(cell, hero);

    if (!this.enteredArena && outsideEntraceRoom(cell) && hero === Dungeon.hero) {
      this.enteredArena = true;

      const boss = Bestiary.mob(Dungeon.depth);
      boss.state = boss.HUNTING;
      do {
        boss.pos = Random.Int(LENGTH);
      } while (
        !at(LevelGrid.passable, boss.pos) ||
        !outsideEntraceRoom(boss.pos) ||
        at(Dungeon.visible, boss.pos)
      );
      GameScene.addMob(boss);

      this.set(this.arenaDoor, Terrain.WALL);
      GameScene.updateMap(this.arenaDoor);
      Dungeon.observe();

      this.fallRocks();
      notify({ kind: 'shake', strength: 3, seconds: 0.7 });
      notify({ kind: 'sound', name: Assets.SND_ROCKS });
    }
  }

  override drop(item: Item, cell: number): Heap {
    if (!this.keyDropped && item instanceof SkeletonKey) {
      this.keyDropped = true;

      this.fallRocks();

      this.set(this.arenaDoor, Terrain.EMPTY_DECO);
      GameScene.updateMap(this.arenaDoor);
      Dungeon.observe();
    }

    return super.drop(item, cell);
  }

  private fallRocks(): void {
    notify({
      kind: 'particles',
      at: { cell: this.arenaDoor, part: 'area' },
      name: 'rock',
      count: 10,
      interval: 0.07,
    });
  }

  override tileName(tile: number): string {
    switch (tile) {
      case Terrain.GRASS:
        return t('CavesBossLevel.grassName');
      case Terrain.HIGH_GRASS:
        return t('CavesBossLevel.highGrassName');
      case Terrain.WATER:
        return t('CavesBossLevel.waterName');
      default:
        return super.tileName(tile);
    }
  }

  override tileDesc(tile: number): string {
    switch (tile) {
      case Terrain.ENTRANCE:
        return t('CavesBossLevel.entranceDesc');
      case Terrain.EXIT:
        return t('CavesBossLevel.exitDesc');
      case Terrain.HIGH_GRASS:
        return t('CavesBossLevel.highGrassDesc');
      case Terrain.WALL_DECO:
        return t('CavesBossLevel.wallDecoDesc');
      default:
        return super.tileDesc(tile);
    }
  }
}
