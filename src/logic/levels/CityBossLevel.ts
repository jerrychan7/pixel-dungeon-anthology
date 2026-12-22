// 对应 [CityBossLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/CityBossLevel.java#CityBossLevel,TOP,HALL_WIDTH,HALL_HEIGHT,CHAMBER_HEIGHT,LEFT,CENTER,arenaDoor,enteredArena,keyDropped,tilesTex,waterTex,DOOR,ENTERED,DROPPED,storeInBundle,restoreFromBundle,build,decorate,pedestal,createMobs,respawner,createItems,randomRespawnCell,press,drop,outsideEntraceRoom,tileName,tileDesc)。
// addVisuals 归画面。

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
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';
import { at, setAt } from '@shared/at';

const { WIDTH, LENGTH } = LevelGrid;

const TOP = 2;
const HALL_WIDTH = 7;
const HALL_HEIGHT = 15;
const CHAMBER_HEIGHT = 3;

const LEFT = Math.trunc((WIDTH - HALL_WIDTH) / 2);
const CENTER = LEFT + Math.trunc(HALL_WIDTH / 2);

const DOOR = 'door';
const ENTERED = 'entered';
// 原版就多写了一个 p。
const DROPPED = 'droppped';

export class CityBossLevel extends Level {
  private arenaDoor = 0;
  private enteredArena = false;
  private keyDropped = false;

  constructor() {
    super();
    this.color1 = 0x4b6636;
    this.color2 = 0xf2f2f2;
  }

  override tilesTex(): string {
    return Assets.TILES_CITY;
  }

  override waterTex(): string {
    return Assets.WATER_CITY;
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

    Painter.fill(this, LEFT, TOP, HALL_WIDTH, HALL_HEIGHT, Terrain.EMPTY);
    Painter.fill(this, CENTER, TOP, 1, HALL_HEIGHT, Terrain.EMPTY_SP);

    for (let y = TOP + 1; y < TOP + HALL_HEIGHT; y += 2) {
      setAt(map, y * WIDTH + CENTER - 2, Terrain.STATUE_SP);
      setAt(map, y * WIDTH + CENTER + 2, Terrain.STATUE_SP);
    }

    const left = CityBossLevel.pedestal(true);
    const right = CityBossLevel.pedestal(false);
    setAt(map, left, Terrain.PEDESTAL);
    setAt(map, right, Terrain.PEDESTAL);
    for (let i = left + 1; i < right; i += 1) {
      setAt(map, i, Terrain.EMPTY_SP);
    }

    this.exit = (TOP - 1) * WIDTH + CENTER;
    setAt(map, this.exit, Terrain.LOCKED_EXIT);

    this.arenaDoor = (TOP + HALL_HEIGHT) * WIDTH + CENTER;
    setAt(map, this.arenaDoor, Terrain.DOOR);

    const chamberTop = TOP + HALL_HEIGHT + 1;
    Painter.fill(this, LEFT, chamberTop, HALL_WIDTH, CHAMBER_HEIGHT, Terrain.EMPTY);
    Painter.fill(this, LEFT, chamberTop, 1, CHAMBER_HEIGHT, Terrain.BOOKSHELF);
    Painter.fill(this, LEFT + HALL_WIDTH - 1, chamberTop, 1, CHAMBER_HEIGHT, Terrain.BOOKSHELF);

    // 先取行，再取列。列少加了 1，所以可能落在左边的书架上，照原版。
    this.entrance =
      (TOP + HALL_HEIGHT + 2 + Random.Int(CHAMBER_HEIGHT - 1)) * WIDTH +
      LEFT +
      Random.Int(HALL_WIDTH - 2);
    setAt(map, this.entrance, Terrain.ENTRANCE);

    return true;
  }

  protected override decorate(): void {
    const { map } = this;

    for (let i = 0; i < LENGTH; i += 1) {
      if (map[i] === Terrain.EMPTY && Random.Int(10) === 0) {
        map[i] = Terrain.EMPTY_DECO;
      } else if (map[i] === Terrain.WALL && Random.Int(8) === 0) {
        map[i] = Terrain.WALL_DECO;
      }
    }

    setAt(map, this.arenaDoor + WIDTH + 1, Terrain.SIGN);
  }

  // 大厅里左边或者右边那个基座的格子。
  static pedestal(left: boolean): number {
    const middle = (TOP + Math.trunc(HALL_HEIGHT / 2)) * WIDTH + CENTER;
    return left ? middle - 2 : middle + 2;
  }

  protected override createMobs(): void {
    // 国王在英雄走进大厅时才造。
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
          Random.IntRange(LEFT + 1, LEFT + HALL_WIDTH - 2) +
          Random.IntRange(TOP + HALL_HEIGHT + 1, TOP + HALL_HEIGHT + CHAMBER_HEIGHT) * WIDTH;
      } while (pos === this.entrance || at(this.map, pos) === Terrain.SIGN);
      this.drop(item, pos).type = HeapType.SKELETON;
    }
  }

  override randomRespawnCell(): number {
    return -1;
  }

  override press(cell: number, hero: Char | null): void {
    super.press(cell, hero);

    if (!this.enteredArena && this.outsideEntraceRoom(cell) && hero === Dungeon.hero) {
      this.enteredArena = true;

      const boss = Bestiary.mob(Dungeon.depth);
      boss.state = boss.HUNTING;
      // 因为看得见而被放弃满 20 次以后，看得见的也接受。
      let count = 0;
      const rejectVisible = (): boolean => {
        if (!at(Dungeon.visible, boss.pos)) {
          return false;
        }
        count += 1;
        return count <= 20;
      };
      do {
        boss.pos = Random.Int(LENGTH);
      } while (
        !at(LevelGrid.passable, boss.pos) ||
        !this.outsideEntraceRoom(boss.pos) ||
        rejectVisible()
      );
      GameScene.addMob(boss);

      if (at(Dungeon.visible, boss.pos)) {
        boss.notice();
        boss.sprite.place(boss.pos, 0.1);
      }

      this.set(this.arenaDoor, Terrain.LOCKED_DOOR);
      GameScene.updateMap(this.arenaDoor);
      Dungeon.observe();
    }
  }

  override drop(item: Item, cell: number): Heap {
    if (!this.keyDropped && item instanceof SkeletonKey) {
      this.keyDropped = true;

      this.set(this.arenaDoor, Terrain.DOOR);
      GameScene.updateMap(this.arenaDoor);
      Dungeon.observe();
    }

    return super.drop(item, cell);
  }

  private outsideEntraceRoom(cell: number): boolean {
    return Math.trunc(cell / WIDTH) < Math.trunc(this.arenaDoor / WIDTH);
  }

  override tileName(tile: number): string {
    switch (tile) {
      case Terrain.WATER:
        return 'Suspiciously colored water';
      case Terrain.HIGH_GRASS:
        return 'High blooming flowers';
      default:
        return super.tileName(tile);
    }
  }

  override tileDesc(tile: number): string {
    switch (tile) {
      case Terrain.ENTRANCE:
        return 'A ramp leads up to the upper depth.';
      case Terrain.EXIT:
        return 'A ramp leads down to the lower depth.';
      case Terrain.WALL_DECO:
      case Terrain.EMPTY_DECO:
        return 'Several tiles are missing here.';
      case Terrain.EMPTY_SP:
        return 'Thick carpet covers the floor.';
      case Terrain.STATUE:
      case Terrain.STATUE_SP:
        return 'The statue depicts some dwarf standing in a heroic stance.';
      case Terrain.BOOKSHELF:
        return 'The rows of books on different disciplines fill the bookshelf.';
      default:
        return super.tileDesc(tile);
    }
  }
}
