// 组出 look 的各个视图，以及 act 返回里共有的局面部分。全新编写。

import type { Question } from '@logic/questions';
import type { KnownGas } from '@logic/queries/known';
import { GameQueries } from '@logic/GameQueries';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { bagItem, bagItems, carriedList, questionView } from './bag';
import { findExits } from './exits';
import { drawMap } from './map';
import type { Memory } from './memory';
import { nearest } from './nearest';
import type { Gas, ItemAt, Kinds, LookArgs, LookResult, Pos, Snapshot } from './types';
import { posOf } from './walk';

function gasNear(hero: number, { name, cells }: KnownGas): Gas {
  const sorted = cells.toSorted(
    (a, b) => LevelGrid.distance(hero, a) - LevelGrid.distance(hero, b) || a - b,
  );
  return { name, cells: sorted.map(posOf), here: cells.includes(hero) };
}

/** 现在的局面。question 是最后提出、还没回答的那个问题。 */
export function snapshot(memory: Memory, question: Question | null): Snapshot {
  const k = GameQueries.known();
  memory.observe(k);
  const { exits, more } = findExits(k, memory.triedExits);
  return {
    status: memory.status(k),
    enemies: memory.enemies(k),
    items: memory.items(k),
    places: memory.places(k),
    gas: k.gases.map((gas) => gasNear(k.hero.cell, gas)),
    exits,
    moreExits: more,
    question: questionView(memory, question),
  };
}

/** 查看一格。看不见的格子补上记住的物品和植物。 */
function lookAt(memory: Memory, pos: Pos): LookResult {
  const [x, y] = pos;
  if (x < 0 || y < 0 || x >= LevelGrid.WIDTH || y >= LevelGrid.HEIGHT) {
    return { view: 'error', message: `outside the map: ${x},${y}` };
  }
  const info = GameQueries.describeKnownCell(y * LevelGrid.WIDTH + x);
  const k = GameQueries.known();
  const old = (kind: 'item' | 'plant', things: readonly ItemAt[]) =>
    things
      .filter((one) => !one.seenNow && one.pos[0] === x && one.pos[1] === y)
      .map((one) => ({ kind, name: `${one.name} (old)`, desc: '' }));
  return {
    view: 'at',
    pos,
    ...info,
    things: [...info.things, ...old('item', memory.items(k)), ...old('plant', memory.plants(k))],
  };
}

/** 图鉴窗口里看得到的内容 */
function kinds(kind: 'potions' | 'scrolls'): Kinds {
  const entries = GameQueries.catalogue(kind);
  return {
    identified: entries
      .filter((one) => one.known)
      .map((one) => ({ name: one.name, quantity: one.held?.quantity ?? 0 })),
    unidentified: entries.filter((one) => !one.known).map((one) => one.name),
  };
}

export function look(memory: Memory, question: Question | null, args: LookArgs): LookResult {
  switch (args.view) {
    case 'status':
      return { view: 'status', ...snapshot(memory, question) };
    case 'map': {
      const k = GameQueries.known();
      return { view: 'map', status: memory.status(k), map: drawMap(k, memory, args.map) };
    }
    case 'nearest': {
      const k = GameQueries.known();
      memory.observe(k);
      return { view: 'nearest', only: args.only, hits: nearest(k, memory, args.only) };
    }
    case 'at':
      return lookAt(memory, args.pos);
    case 'bag':
      return { view: 'bag', items: bagItems(memory), gold: GameQueries.bags().gold };
    case 'journal': {
      const notes = GameQueries.journal().map(({ text, depth, current }) => ({
        name: text,
        depth,
        here: current,
      }));
      return { view: 'journal', notes };
    }
    case 'catalogue':
      return { view: 'catalogue', potions: kinds('potions'), scrolls: kinds('scrolls') };
    case 'item': {
      const found = bagItem(memory, args.item);
      return found === null
        ? { view: 'error', message: `no item ${args.item}; you have: ${carriedList(memory)}` }
        : { view: 'item', ...found };
    }
  }
}
