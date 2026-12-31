// 布置场面：改生命、给物品、放怪、换层、显示整张地图。用来复现问题，不属于游戏规则。全新编写。
// 只给命令行（scripts/play/）和以后的测试局用。普通局不能静态 import 这个文件，测试局用动态 import。

import { classIds, classOfId } from '@logic/class-ids';
import { Actor } from '@logic/actors/Actor';
import { Mob } from '@logic/actors/mobs/Mob';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { Item } from '@logic/items/Item';
import { isLeaving, leaveLevel } from '@logic/leaving';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { at } from '@shared/at';

export type DebugCommand =
  | { readonly kind: 'hp'; readonly value: number }
  | { readonly kind: 'give'; readonly name: string; readonly count: number }
  | { readonly kind: 'spawn'; readonly name: string; readonly x: number; readonly y: number }
  | { readonly kind: 'depth'; readonly depth: number }
  | { readonly kind: 'reveal' };

/** 最深的一层 */
const LAST_DEPTH = 26;
/** 一次最多给几件 */
const MAX_COUNT = 99;

export const DEBUG_USAGE = 'hp N | give 物品类名 [数量] | spawn 怪物类名 X Y | depth 1-26 | reveal';

export type Parsed =
  | { readonly ok: true; readonly command: DebugCommand }
  | { readonly ok: false; readonly reason: string };

function integer(word: string | undefined): number | null {
  return word !== undefined && /^\d+$/.test(word) ? Number(word) : null;
}

function bad(reason: string): Parsed {
  return { ok: false, reason: `${reason}。用法：debug ${DEBUG_USAGE}` };
}

function good(command: DebugCommand): Parsed {
  return { ok: true, command };
}

function parseHp([word]: readonly string[]): Parsed {
  const value = integer(word);
  return value === null || value < 1 ? bad('hp 要是正整数') : good({ kind: 'hp', value });
}

function parseDepth([word]: readonly string[]): Parsed {
  const depth = integer(word);
  return depth === null || depth < 1 || depth > LAST_DEPTH
    ? bad(`depth 要在 1 到 ${LAST_DEPTH} 之间`)
    : good({ kind: 'depth', depth });
}

function parseGive([name = '', word]: readonly string[]): Parsed {
  const count = word === undefined ? 1 : integer(word);
  return count === null || count < 1 || count > MAX_COUNT
    ? bad(`give 的数量要在 1 到 ${MAX_COUNT} 之间`)
    : good({ kind: 'give', name, count });
}

function parseSpawn([name = '', first, second]: readonly string[]): Parsed {
  const x = integer(first);
  const y = integer(second);
  return x === null || y === null
    ? bad('spawn 的坐标要是两个非负整数')
    : good({ kind: 'spawn', name, x, y });
}

interface Syntax {
  readonly min: number;
  readonly max: number;
  readonly parse: (args: readonly string[]) => Parsed;
}

const SYNTAX: ReadonlyMap<string, Syntax> = new Map<DebugCommand['kind'], Syntax>([
  ['hp', { min: 1, max: 1, parse: parseHp }],
  ['give', { min: 1, max: 2, parse: parseGive }],
  ['spawn', { min: 3, max: 3, parse: parseSpawn }],
  ['depth', { min: 1, max: 1, parse: parseDepth }],
  ['reveal', { min: 0, max: 0, parse: () => good({ kind: 'reveal' }) }],
]);

/** 只查写法。名字存不存在、坐标能不能放，到 runDebug 时查。 */
export function parseDebug(words: readonly string[]): Parsed {
  const [kind = '', ...args] = words;
  const syntax = SYNTAX.get(kind);
  if (syntax === undefined) {
    return bad(`没有「${kind}」这个命令`);
  }
  return args.length < syntax.min || args.length > syntax.max
    ? bad(`${kind} 的参数个数不对`)
    : syntax.parse(args);
}

export type DebugOutcome =
  /** done 为假时已经要求换层：使用方照常完成换层以后，再用同一条命令调用一次 */
  | { readonly ok: true; readonly done: boolean; readonly message: string }
  | { readonly ok: false; readonly reason: string };

function done(message: string): DebugOutcome {
  return { ok: true, done: true, message };
}

function refuse(reason: string): DebugOutcome {
  return { ok: false, reason };
}

// 按名字找类：完整编号，或者编号最后一段，不分大小写。
function findClass(prefix: string, name: string): (new () => unknown) | string {
  const wanted = name.toLowerCase();
  const ids = classIds().filter((id) => id.startsWith(prefix));
  const matched = ids.filter((id) => {
    const lower = id.toLowerCase();
    return lower === wanted || lower.slice(lower.lastIndexOf('.') + 1) === wanted;
  });
  const [id] = matched;
  if (id === undefined) {
    return `没有叫「${name}」的类`;
  }
  if (matched.length > 1) {
    return `「${name}」对应多个类，写完整编号：${matched.join('、')}`;
  }
  const found = classOfId(id);
  return isConstructor(found) ? found : `${id} 不能直接造出来`;
}

function isConstructor(value: unknown): value is new () => unknown {
  return typeof value === 'function';
}

function give(name: string, count: number): DebugOutcome {
  const found = findClass('items.', name);
  if (typeof found === 'string') {
    return refuse(found);
  }
  let given = 0;
  while (given < count) {
    const item = new found();
    if (!(item instanceof Item)) {
      return refuse(`「${name}」不是物品`);
    }
    // 能叠放的一次给够，不能叠放的一件一件给。
    if (item.stackable) {
      item.setQuantity(count - given);
    }
    const added = item.quantity();
    if (!item.collect(Dungeon.hero.belongings.backpack)) {
      return refuse(`背包放不下，只给了 ${given} 件`);
    }
    given += added;
  }
  return done(`给了 ${name} ×${count}`);
}

function spawn(name: string, x: number, y: number): DebugOutcome {
  const found = findClass('actors.mobs.', name);
  if (typeof found === 'string') {
    return refuse(found);
  }
  if (x >= LevelGrid.WIDTH || y >= LevelGrid.HEIGHT) {
    return refuse(`(${x},${y}) 在地图外面`);
  }
  const cell = y * LevelGrid.WIDTH + x;
  if (!at(LevelGrid.passable, cell)) {
    return refuse(`(${x},${y}) 不是能站的格子`);
  }
  if (Actor.findChar(cell) !== null) {
    return refuse(`(${x},${y}) 已经有角色`);
  }
  const mob = new found();
  if (!(mob instanceof Mob)) {
    return refuse(`「${name}」不是怪物`);
  }
  mob.pos = cell;
  GameScene.addMob(mob);
  Dungeon.observe();
  return done(`在 (${x},${y}) 放了 ${name}`);
}

// 一次只走一层，和正常上下楼一样存下当前层，所以走过的每一层都能再回去。
function moveToward(depth: number): DebugOutcome {
  if (Dungeon.depth === depth) {
    return done(`现在在第 ${depth} 层`);
  }
  if (!Dungeon.hero.ready) {
    return refuse('英雄正忙，不能换层');
  }
  leaveLevel(depth > Dungeon.depth ? 'descend' : 'ascend');
  return { ok: true, done: false, message: `正在去第 ${depth} 层` };
}

// 和魔法地图卷轴改的东西一样：测绘全部能发现的格子，暗门和陷阱现形。
function reveal(): DebugOutcome {
  const { level } = Dungeon;
  for (let cell = 0; cell < LevelGrid.LENGTH; cell += 1) {
    if (!at(LevelGrid.discoverable, cell)) {
      continue;
    }
    level.mapped[cell] = true;
    const terrain = at(level.map, cell);
    if ((Terrain.flags(terrain) & Terrain.SECRET) !== 0) {
      level.set(cell, Terrain.discover(terrain));
      GameScene.updateMap(cell);
    }
  }
  GameScene.updateMap();
  Dungeon.observe();
  return done('整张地图已经测绘');
}

/** 执行一条解析好的命令。不能执行时什么也不改，并说明原因（背包中途放满除外，原因里写明给了几件）。 */
export function runDebug(command: DebugCommand): DebugOutcome {
  if (Dungeon.heroOrNull === null || Dungeon.levelOrNull === null) {
    return refuse('现在没有在地牢里');
  }
  if (!Dungeon.hero.isAlive() || isLeaving()) {
    return refuse('英雄已经死了，或者正在换层');
  }
  switch (command.kind) {
    case 'hp':
      if (command.value > Dungeon.hero.HT) {
        return refuse(`生命上限是 ${Dungeon.hero.HT}`);
      }
      Dungeon.hero.HP = command.value;
      return done(`生命改为 ${command.value}`);
    case 'give':
      return give(command.name, command.count);
    case 'spawn':
      return spawn(command.name, command.x, command.y);
    case 'depth':
      return moveToward(command.depth);
    case 'reveal':
      return reveal();
  }
}
