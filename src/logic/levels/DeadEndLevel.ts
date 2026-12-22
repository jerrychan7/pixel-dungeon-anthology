// 对应 [DeadEndLevel.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/levels/DeadEndLevel.java#DeadEndLevel,L29-L32,SIZE,tilesTex,waterTex,build,decorate,createMobs,createItems,randomRespawnCell)。

import { Assets } from '@content/Assets';
import { Level } from '@logic/levels/Level';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { Random } from '@logic/outside';

const SIZE = 5;
const { WIDTH, LENGTH } = LevelGrid;

export class DeadEndLevel extends Level {
  constructor() {
    super();
    this.color1 = 0x534f3e;
    this.color2 = 0xb9d661;
  }

  override tilesTex(): string {
    return Assets.TILES_CAVES;
  }

  override waterTex(): string {
    return Assets.WATER_HALLS;
  }

  protected override build(): boolean {
    this.map.fill(Terrain.WALL);

    for (let i = 2; i < SIZE; i += 1) {
      for (let j = 2; j < SIZE; j += 1) {
        this.map[i * WIDTH + j] = Terrain.EMPTY;
      }
    }

    for (let i = 1; i <= SIZE; i += 1) {
      this.map[WIDTH + i] = Terrain.WATER;
      this.map[WIDTH * SIZE + i] = Terrain.WATER;
      this.map[WIDTH * i + 1] = Terrain.WATER;
      this.map[WIDTH * i + SIZE] = Terrain.WATER;
    }

    const half = Math.trunc(SIZE / 2);
    this.entrance = SIZE * WIDTH + half + 1;
    this.map[this.entrance] = Terrain.ENTRANCE;

    this.exit = -1;

    this.map[(half + 1) * (WIDTH + 1)] = Terrain.SIGN;

    return true;
  }

  protected override decorate(): void {
    for (let i = 0; i < LENGTH; i += 1) {
      if (this.map[i] === Terrain.EMPTY && Random.Int(10) === 0) {
        this.map[i] = Terrain.EMPTY_DECO;
      } else if (this.map[i] === Terrain.WALL && Random.Int(8) === 0) {
        this.map[i] = Terrain.WALL_DECO;
      }
    }
  }

  protected override createMobs(): void {
    // 这一层没有怪物。
  }

  protected override createItems(): void {
    // 这一层没有物品。
  }

  override randomRespawnCell(): number {
    return -1;
  }
}
