// 对应 [HallsBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/HallsBossLevel.java#HallsBossLevel,ROOM_LEFT,ROOM_RIGHT,ROOM_TOP,ROOM_BOTTOM,stairs,enteredArena,keyDropped,tilesTex,waterTex,STAIRS,ENTERED,DROPPED,storeInBundle,restoreFromBundle,build,decorate,createMobs,respawner,createItems,randomRespawnCell,press,doMagic,drop,tileName,tileDesc)。
// addVisuals 归画面。

import { t } from '@logic/levels/i18n';
import type { Actor } from '@logic/actors/Actor';
import type { Char } from '@logic/actors/Char';
import type { Bundle } from '@logic/Bundlable';
import type { Heap } from '@logic/items/Heap';
import type { Item } from '@logic/items/Item';
import { Assets } from '@content/Assets';
import { Yog } from '@logic/actors/mobs/Yog';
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
const ROOM_LEFT = Math.trunc(WIDTH / 2) - 1;
const ROOM_RIGHT = Math.trunc(WIDTH / 2) + 1;
const ROOM_TOP = Math.trunc(HEIGHT / 2) - 1;
const ROOM_BOTTOM = Math.trunc(HEIGHT / 2) + 1;

const STAIRS = 'stairs';
const ENTERED = 'entered';
// 原版就多写了一个 p。
const DROPPED = 'droppped';

export class HallsBossLevel extends Level {
  // 入口消失以后，记着它原来的格子。
  private stairs = -1;
  private enteredArena = false;
  private keyDropped = false;

  constructor() {
    super();
    this.color1 = 0x801500;
    this.color2 = 0xa68521;

    this.viewDistance = 3;
  }

  override tilesTex(): string {
    return Assets.TILES_HALLS;
  }

  override waterTex(): string {
    return Assets.WATER_HALLS;
  }

  override storeInBundle(bundle: Bundle): void {
    super.storeInBundle(bundle);
    bundle.put(STAIRS, this.stairs);
    bundle.put(ENTERED, this.enteredArena);
    bundle.put(DROPPED, this.keyDropped);
  }

  override restoreFromBundle(bundle: Bundle): void {
    super.restoreFromBundle(bundle);
    this.stairs = bundle.getInt(STAIRS);
    this.enteredArena = bundle.getBoolean(ENTERED);
    this.keyDropped = bundle.getBoolean(DROPPED);
  }

  protected override build(): boolean {
    const { map } = this;

    for (let i = 0; i < 5; i += 1) {
      const top = Random.IntRange(2, ROOM_TOP - 1);
      const bottom = Random.IntRange(ROOM_BOTTOM + 1, 22);
      Painter.fill(this, 2 + i * 4, top, 4, bottom - top + 1, Terrain.EMPTY);

      if (i === 2) {
        this.exit = i * 4 + 3 + (top - 1) * WIDTH;
      }

      // 列没有加上矩形左边的 2，整体偏左两格，照原版。
      for (let j = 0; j < 4; j += 1) {
        if (Random.Int(2) === 0) {
          const y = Random.IntRange(top + 1, bottom - 1);
          setAt(map, i * 4 + j + y * WIDTH, Terrain.WALL_DECO);
        }
      }
    }

    setAt(map, this.exit, Terrain.LOCKED_EXIT);

    const width = ROOM_RIGHT - ROOM_LEFT + 1;
    const height = ROOM_BOTTOM - ROOM_TOP + 1;
    Painter.fill(this, ROOM_LEFT - 1, ROOM_TOP - 1, width + 2, height + 2, Terrain.WALL);
    Painter.fill(this, ROOM_LEFT, ROOM_TOP, width, height, Terrain.EMPTY);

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

  protected override decorate(): void {
    const { map } = this;

    for (let i = 0; i < LENGTH; i += 1) {
      if (map[i] === Terrain.EMPTY && Random.Int(10) === 0) {
        map[i] = Terrain.EMPTY_DECO;
      }
    }
  }

  protected override createMobs(): void {
    // 尤格在英雄离开入口时才造。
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

    if (!this.enteredArena && hero === Dungeon.hero && cell !== this.entrance) {
      this.enteredArena = true;

      for (let i = ROOM_LEFT - 1; i <= ROOM_RIGHT + 1; i += 1) {
        this.doMagic((ROOM_TOP - 1) * WIDTH + i);
        this.doMagic((ROOM_BOTTOM + 1) * WIDTH + i);
      }
      for (let i = ROOM_TOP; i < ROOM_BOTTOM + 1; i += 1) {
        this.doMagic(i * WIDTH + ROOM_LEFT - 1);
        this.doMagic(i * WIDTH + ROOM_RIGHT + 1);
      }
      this.doMagic(this.entrance);
      GameScene.updateMap();

      // 墙没了，看得见的范围变了，要在选尤格的格子之前更新。
      Dungeon.observe();

      const boss = new Yog();
      do {
        boss.pos = Random.Int(LENGTH);
      } while (!at(LevelGrid.passable, boss.pos) || at(Dungeon.visible, boss.pos));
      GameScene.addMob(boss);
      boss.spawnFists();

      this.stairs = this.entrance;
      this.entrance = -1;
    }
  }

  private doMagic(cell: number): void {
    this.set(cell, Terrain.EMPTY_SP);
    notify({
      kind: 'particles',
      at: { cell, part: 'area' },
      name: 'flame',
      count: 3,
      interval: 0.1,
    });
  }

  override drop(item: Item, cell: number): Heap {
    if (!this.keyDropped && item instanceof SkeletonKey) {
      this.keyDropped = true;

      this.entrance = this.stairs;
      this.set(this.entrance, Terrain.ENTRANCE);
      GameScene.updateMap(this.entrance);
    }

    return super.drop(item, cell);
  }

  override tileName(tile: number): string {
    switch (tile) {
      case Terrain.WATER:
        return t('HallsBossLevel.waterName');
      case Terrain.GRASS:
        return t('HallsBossLevel.grassName');
      case Terrain.HIGH_GRASS:
        return t('HallsBossLevel.highGrassName');
      case Terrain.STATUE:
      case Terrain.STATUE_SP:
        return t('HallsBossLevel.statueName');
      default:
        return super.tileName(tile);
    }
  }

  override tileDesc(tile: number): string {
    switch (tile) {
      case Terrain.WATER:
        return t('HallsBossLevel.waterDesc');
      case Terrain.STATUE:
      case Terrain.STATUE_SP:
        return t('HallsBossLevel.statueDesc');
      default:
        return super.tileDesc(tile);
    }
  }
}
