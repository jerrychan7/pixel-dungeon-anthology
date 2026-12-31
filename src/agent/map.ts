// 把已知地图画成字符行，范围和 only 见方案第 3 节。全新编写。

import type { Known } from '@logic/queries/known';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { isFrontier } from './exits';
import type { Memory } from './memory';
import type { MapRequest, MapView, Only } from './types';
import { around, stepsFromHero } from './walk';

/** 常用符号，工具说明里的图例逐个写着它们（tools.ts 的测试对照这张表）。 */
export const LEGEND: Readonly<Record<string, string>> = {
  '@': 'you',
  '#': 'wall',
  '.': 'floor',
  '+': 'door',
  '/': 'open door',
  L: 'locked',
  '<': 'up',
  '>': 'down',
  '~': 'water',
  '"': 'grass',
  ':': 'tall grass',
  '^': 'trap',
  '*': 'item',
  N: 'npc',
};

/** 少见的符号，只在这次地图里出现时附在末尾。 */
export const RARE: Readonly<Record<string, string>> = {
  '&': 'statue',
  '=': 'bookshelf',
  '!': 'barricade',
  '|': 'pedestal',
  S: 'sign',
  O: 'well',
  U: 'empty well',
  P: 'alchemy pot',
  ',': 'embers',
  _: 'chasm',
  '%': 'plant',
};

const SYMBOLS: ReadonlyMap<number, string> = new Map([
  [Terrain.WALL, '#'],
  [Terrain.WALL_DECO, '#'],
  [Terrain.SECRET_DOOR, '#'],
  [Terrain.DOOR, '+'],
  [Terrain.OPEN_DOOR, '/'],
  [Terrain.LOCKED_DOOR, 'L'],
  [Terrain.LOCKED_EXIT, 'L'],
  [Terrain.ENTRANCE, '<'],
  [Terrain.EXIT, '>'],
  [Terrain.UNLOCKED_EXIT, '>'],
  [Terrain.GRASS, '"'],
  [Terrain.HIGH_GRASS, ':'],
  [Terrain.STATUE, '&'],
  [Terrain.STATUE_SP, '&'],
  [Terrain.BOOKSHELF, '='],
  [Terrain.BARRICADE, '!'],
  [Terrain.PEDESTAL, '|'],
  [Terrain.SIGN, 'S'],
  [Terrain.WELL, 'O'],
  [Terrain.EMPTY_WELL, 'U'],
  [Terrain.ALCHEMY, 'P'],
  [Terrain.EMBERS, ','],
  [Terrain.CHASM, '_'],
  [Terrain.CHASM_FLOOR, '_'],
  [Terrain.CHASM_FLOOR_SP, '_'],
  [Terrain.CHASM_WALL, '_'],
  [Terrain.CHASM_WATER, '_'],
  [Terrain.WATER, '~'],
]);

/** 已发现、还能触发的陷阱 */
const TRAPS: ReadonlySet<number> = new Set([
  Terrain.TOXIC_TRAP,
  Terrain.FIRE_TRAP,
  Terrain.PARALYTIC_TRAP,
  Terrain.POISON_TRAP,
  Terrain.ALARM_TRAP,
  Terrain.LIGHTNING_TRAP,
  Terrain.GRIPPING_TRAP,
  Terrain.SUMMONING_TRAP,
]);

export function isDoorTile(tile: number): boolean {
  return tile === Terrain.DOOR || tile === Terrain.OPEN_DOOR || tile === Terrain.LOCKED_DOOR;
}

export function isTrapTile(tile: number): boolean {
  return TRAPS.has(tile);
}

export function isWaterTile(tile: number): boolean {
  return (Terrain.flags(tile) & Terrain.LIQUID) !== 0;
}

/** 按玩家看得见的地形；暗门在 known() 里已经是墙。 */
export function isFlammableTile(tile: number): boolean {
  return (Terrain.flags(tile) & Terrain.FLAMABLE) !== 0;
}

function symbolOf(tile: number): string {
  if (isTrapTile(tile)) {
    return '^';
  }
  return SYMBOLS.get(tile) ?? (isWaterTile(tile) ? '~' : '.');
}

/** 按门扩散时不往外走的地形 */
const BLOCKS: ReadonlySet<number> = new Set([
  Terrain.WALL,
  Terrain.WALL_DECO,
  Terrain.SECRET_DOOR,
  Terrain.STATUE,
  Terrain.STATUE_SP,
  Terrain.BOOKSHELF,
  Terrain.BARRICADE,
  Terrain.LOCKED_EXIT,
]);

function tileAt(k: Known, cell: number): number | null {
  return k.cells[cell]?.tile ?? null;
}

/** 从英雄起扩散，最多穿过 max 道门。门算近的那一侧，从门走到不是门的格子才加一。 */
function withinDoors(k: Known, max: number): Set<number> {
  const found = new Set<number>();
  let layer = [k.hero.cell];
  for (let doors = 0; doors <= max && layer.length > 0; doors += 1) {
    const later: number[] = [];
    // 同一层里往 layer 后面追加，for…of 会走到。
    for (const cell of layer) {
      found.add(cell);
      const tile = tileAt(k, cell);
      const leavingDoor = cell !== k.hero.cell && tile !== null && isDoorTile(tile);
      for (const next of around(cell)) {
        const to = tileAt(k, next);
        if (to === null || BLOCKS.has(to) || found.has(next)) {
          continue;
        }
        if (leavingDoor && !isDoorTile(to)) {
          later.push(next);
        } else {
          found.add(next);
          layer.push(next);
        }
      }
    }
    layer = later.filter((cell) => !found.has(cell));
  }
  return found;
}

function withinSteps(k: Known, max: number): Set<number> {
  const steps = stepsFromHero(k);
  return new Set(
    [...steps.keys()].filter((cell) => {
      const count = steps[cell] ?? -1;
      return count >= 0 && count <= max;
    }),
  );
}

/** 范围内的格子，加上挨着它们的墙和别的挡路地形。 */
function shownCells(k: Known, { range, steps }: MapRequest): number[] {
  const all = [...k.cells.keys()].filter((cell) => k.cells[cell] !== null);
  if (steps === undefined && range === 'all') {
    return all;
  }
  const inside =
    steps === undefined ? withinDoors(k, range === 'all' ? 0 : range) : withinSteps(k, steps);
  const edge = (cell: number): boolean => {
    const tile = tileAt(k, cell);
    // 按步数时，水面以外走不上去的地形都要画出边界；按门时只有挡住扩散的地形。
    const blocking =
      tile !== null &&
      (steps === undefined ? BLOCKS.has(tile) : (Terrain.flags(tile) & Terrain.PASSABLE) === 0);
    return blocking && around(cell).some((next) => inside.has(next));
  };
  return all.filter((cell) => inside.has(cell) || edge(cell));
}

/** only 模式下也保留原符号：走不上去的地形（画成地面会让人以为能走过去）和告示牌。 */
function keepsSymbol(tile: number): boolean {
  return tile === Terrain.SIGN || (Terrain.flags(tile) & Terrain.PASSABLE) === 0;
}

function matches(k: Known, cell: number, only: Only, tried: ReadonlySet<number>): boolean {
  const tile = tileAt(k, cell) ?? Terrain.EMPTY;
  switch (only) {
    case 'water':
      return isWaterTile(tile);
    case 'flammable':
      return isFlammableTile(tile);
    case 'door':
      return isDoorTile(tile);
    case 'trap':
      return isTrapTile(tile);
    case 'unexplored':
      return isFrontier(k, cell) && !tried.has(cell);
    case 'item':
      return false;
  }
}

/** 盖在地形上面的符号：自己、敌人、NPC、物品、植物。 */
function overlay(k: Known, memory: Memory, only: Only | undefined): Map<number, string> {
  const marks = new Map<number, string>();
  if (only === undefined) {
    for (const plant of memory.plants(k)) {
      marks.set(plant.pos[1] * LevelGrid.WIDTH + plant.pos[0], '%');
    }
  }
  if (only === undefined || only === 'item') {
    for (const item of memory.items(k)) {
      marks.set(item.pos[1] * LevelGrid.WIDTH + item.pos[0], '*');
    }
  }
  if (only === undefined) {
    for (const place of memory.places(k)) {
      if (place.kind === 'npc') {
        marks.set(place.pos[1] * LevelGrid.WIDTH + place.pos[0], 'N');
      }
    }
    for (const enemy of memory.enemies(k)) {
      marks.set(enemy.pos[1] * LevelGrid.WIDTH + enemy.pos[0], enemy.id.slice(-1));
    }
  }
  marks.set(k.hero.cell, '@');
  return marks;
}

export function drawMap(k: Known, memory: Memory, request: MapRequest): MapView {
  const { only } = request;
  const marks = overlay(k, memory, only);
  const symbols = new Map<number, string>();
  for (const cell of shownCells(k, request)) {
    const tile = tileAt(k, cell) ?? Terrain.EMPTY;
    let symbol = symbolOf(tile);
    if (only !== undefined) {
      const matched = matches(k, cell, only, memory.triedExits);
      if (matched && only === 'unexplored') {
        symbol = '?';
      } else if (!matched && !keepsSymbol(tile)) {
        symbol = '.';
      }
    }
    symbols.set(cell, marks.get(cell) ?? symbol);
  }
  // 范围外记得或感知到的东西不单独画出来。
  const xs = [...symbols.keys()].map((cell) => cell % LevelGrid.WIDTH);
  const ys = [...symbols.keys()].map((cell) => Math.floor(cell / LevelGrid.WIDTH));
  const x0 = Math.min(...xs);
  const y0 = Math.min(...ys);
  const width = Math.max(...xs) - x0 + 1;
  const rows = Array.from({ length: Math.max(...ys) - y0 + 1 }, (_row, dy) =>
    Array.from(
      { length: width },
      (_column, dx) => symbols.get((y0 + dy) * LevelGrid.WIDTH + x0 + dx) ?? ' ',
    )
      .join('')
      .trimEnd(),
  );
  const present = new Set(symbols.values());
  const notes = Object.entries(RARE)
    .filter(([symbol]) => present.has(symbol))
    .map(([symbol, name]) => `${symbol} ${name}`);
  return { x0, y0, rows, notes };
}
