// 测试用：从字符画手写一个 Known，不需要开局。全新编写。

import type { Known, KnownCell } from '@logic/queries/known';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';

const TILES: Readonly<Record<string, number>> = {
  '#': Terrain.WALL,
  '.': Terrain.EMPTY,
  '+': Terrain.DOOR,
  '/': Terrain.OPEN_DOOR,
  L: Terrain.LOCKED_DOOR,
  '<': Terrain.ENTRANCE,
  '>': Terrain.EXIT,
  '~': Terrain.WATER,
  '"': Terrain.GRASS,
  ':': Terrain.HIGH_GRASS,
  '^': Terrain.TOXIC_TRAP,
  '&': Terrain.STATUE,
  '=': Terrain.BOOKSHELF,
  '|': Terrain.PEDESTAL,
  S: Terrain.SIGN,
  O: Terrain.WELL,
  P: Terrain.ALCHEMY,
  ',': Terrain.EMBERS,
  _: Terrain.CHASM,
};

export function cellAt(x: number, y: number): number {
  return y * LevelGrid.WIDTH + x;
}

/** 字符画左上角是 (0,0)。空格是完全不知道，@ 是英雄站着的空地，m 是只被测绘过的空地。 */
export function knownFrom(rows: readonly string[], overrides: Partial<Known> = {}): Known {
  const cells: (KnownCell | null)[] = Array.from({ length: LevelGrid.LENGTH }, () => null);
  let hero = cellAt(0, 0);
  rows.forEach((row, y) => {
    row.split('').forEach((char, x) => {
      if (char === ' ') {
        return;
      }
      if (char === '@') {
        hero = cellAt(x, y);
      }
      cells[cellAt(x, y)] =
        char === 'm'
          ? { seen: 'mapped', tile: Terrain.EMPTY }
          : { seen: 'visible', tile: TILES[char] ?? Terrain.EMPTY };
    });
  });
  return {
    depth: 1,
    turns: 0,
    cells,
    hero: {
      heroClass: 'WARRIOR',
      cell: hero,
      hp: 20,
      maxHp: 20,
      str: 10,
      level: 1,
      xp: 0,
      maxXp: 10,
      gold: 0,
      keys: { iron: 0, golden: 0, skeleton: 0 },
      buffs: [],
      alive: true,
      ready: true,
      paralysed: false,
      resting: false,
    },
    enemies: [],
    heaps: [],
    npcs: [],
    plants: [],
    gases: [],
    ...overrides,
  };
}
