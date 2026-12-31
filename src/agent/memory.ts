// 一局里要记住的东西：上次看见时的物品、见过的 NPC、敌人的字母、走到过仍没揭开新格子的出口、rev。
// 全新编写，不对应任何 Java 文件。

import type { CharRef, ItemRef } from '@logic/GameEvent';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { Known, KnownEnemy } from '@logic/queries/known';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import type { Enemy, ItemAt, Place, Status } from './types';
import { around, posOf } from './walk';

const LETTERS = 'abcdefghijklmnopqrstuvwxyz';

/** places 里各类的排列次序 */
const KINDS: readonly Place['kind'][] = [
  'stairsDown',
  'stairsUp',
  'lockedDoor',
  'npc',
  'sign',
  'well',
  'alchemy',
];

const TERRAIN_PLACES: ReadonlyMap<number, Place['kind']> = new Map([
  [Terrain.EXIT, 'stairsDown'],
  [Terrain.UNLOCKED_EXIT, 'stairsDown'],
  [Terrain.ENTRANCE, 'stairsUp'],
  [Terrain.LOCKED_DOOR, 'lockedDoor'],
  [Terrain.LOCKED_EXIT, 'lockedDoor'],
  [Terrain.SIGN, 'sign'],
  [Terrain.WELL, 'well'],
  [Terrain.ALCHEMY, 'alchemy'],
]);

/** 一层里记住的东西 */
interface Floor {
  /** 见过的格子。已经知道的格子又变成不知道，说明是另一局的同一层 */
  readonly known: Set<number>;
  readonly heaps: Map<number, string>;
  readonly npcs: Map<number, string>;
  readonly plants: Map<number, string>;
  readonly letters: Map<string, CharRef>;
  readonly tried: Set<number>;
  /** 主动搜过的墙 */
  readonly searched: Set<number>;
  /** 离不开水的敌人 */
  readonly aquatic: Set<CharRef>;
  /** 已知有这种敌人的水面 */
  readonly danger: Set<number>;
}

function newFloor(): Floor {
  return {
    known: new Set(),
    heaps: new Map(),
    npcs: new Map(),
    plants: new Map(),
    letters: new Map(),
    tried: new Set(),
    searched: new Set(),
    aquatic: new Set(),
    danger: new Set(),
  };
}

function percent({ hp, maxHp }: KnownEnemy): number | null {
  // 只是感知到的敌人 hp 是 null。
  return hp === null ? null : Math.max(Math.round((hp * 100) / maxHp), hp > 0 ? 1 : 0);
}

export class Memory {
  private floors = new Map<number, Floor>();
  private depth = 0;
  private turns = 0;
  private heroClass: HeroClass | null = null;

  /** 换一局（开新局、读档）时加 1 */
  generation = 0;
  /** 给 AI 看的物品编号：按第一次出现在身上的顺序从 1 编起，用掉以后不再给别的物品 */
  private readonly numbers = new Map<ItemRef, number>();
  private lastNumber = 0;

  /** rev 的起始值 */
  constructor(public rev: number) {}

  /** 给身上还没编号的物品编号。在固定时机调用，编号就和有没有看过背包无关 */
  numberItems(carried: readonly ItemRef[]): void {
    for (const ref of carried) {
      this.itemNumber(ref);
    }
  }

  itemNumber(ref: ItemRef): number {
    let number = this.numbers.get(ref);
    if (number === undefined) {
      this.lastNumber += 1;
      number = this.lastNumber;
      this.numbers.set(ref, number);
    }
    return number;
  }

  /** 编号对应的物品；没有这个编号时是 null。物品可能已经用掉了 */
  itemOfNumber(number: number): ItemRef | null {
    for (const [ref, given] of this.numbers) {
      if (given === number) {
        return ref;
      }
    }
    return null;
  }

  private get floor(): Floor {
    let floor = this.floors.get(this.depth);
    if (floor === undefined) {
      floor = newFloor();
      this.floors.set(this.depth, floor);
    }
    return floor;
  }

  /** 走到过仍没揭开新格子的出口，存格子；按层分开，换层后是那一层的 */
  get triedExits(): ReadonlySet<number> {
    return this.floor.tried;
  }

  /** 本层离不开水的敌人活动的水面，走过去要挨咬 */
  get danger(): ReadonlySet<number> {
    return this.floor.danger;
  }

  /** 本层已经配过字母的敌人 */
  lettered(): Set<CharRef> {
    return new Set(this.floor.letters.values());
  }

  /** 本层见过的离不开水的敌人，它们再次出现不算新情况 */
  seenAquatic(): ReadonlySet<CharRef> {
    return this.floor.aquatic;
  }

  /** 把这些敌人所在的整片水面记下来；后来才看见的相连水面也补进去 */
  private noteWater(k: Known): void {
    const { danger, aquatic } = this.floor;
    for (const enemy of k.enemies) {
      if (enemy.aquatic) {
        aquatic.add(enemy.ref);
        danger.add(enemy.cell);
      }
    }
    // 遍历时往集合里追加，for…of 会走到新追加的项。
    for (const cell of danger) {
      for (const next of around(cell)) {
        if (k.cells[next]?.tile === Terrain.WATER) {
          danger.add(next);
        }
      }
    }
  }

  get searchedWalls(): ReadonlySet<number> {
    return this.floor.searched;
  }

  /**
   * 主动搜了一次：记下身边看得见的格子。游戏的搜索范围至少是一圈，
   * 范围更大时（探测戒指）多搜到的不记，只会多搜一次。
   */
  markSearched(k: Known): void {
    this.observe(k);
    for (const cell of around(k.hero.cell)) {
      if (k.cells[cell]?.seen === 'visible') {
        this.floor.searched.add(cell);
      }
    }
  }

  markTried(cell: number): void {
    this.floor.tried.add(cell);
  }

  private isAnotherGame(k: Known): boolean {
    return this.heroClass !== null && (this.heroClass !== k.hero.heroClass || k.turns < this.turns);
  }

  /** 原来知道的格子变成不知道：这一层换了一张图（首领层复活重新生成，或另一局的同一层）。 */
  private isRebuilt(k: Known): boolean {
    const known = this.floors.get(k.depth)?.known ?? [];
    return [...known].some((cell) => k.cells[cell] === null);
  }

  /** 按层记下现在看见的物品、植物和 NPC。开新局、读档时全部清空；某一层换了图时只清那一层。 */
  observe(k: Known): void {
    if (this.isAnotherGame(k)) {
      this.clear();
    } else if (this.isRebuilt(k)) {
      this.floors.delete(k.depth);
    }
    this.depth = k.depth;
    this.turns = k.turns;
    this.heroClass = k.hero.heroClass;
    const { known, heaps, plants, npcs } = this.floor;
    k.cells.forEach((cell, index) => {
      if (cell === null) {
        return;
      }
      known.add(index);
      if (cell.seen === 'visible') {
        heaps.delete(index);
        plants.delete(index);
        npcs.delete(index);
      }
    });
    for (const heap of k.heaps) {
      heaps.set(heap.cell, heap.name);
    }
    for (const plant of k.plants) {
      plants.set(plant.cell, plant.name);
    }
    // 走动过的 NPC 只留现在看见的位置。
    const names = new Set(k.npcs.map((npc) => npc.name));
    for (const [cell, name] of npcs) {
      if (names.has(name)) {
        npcs.delete(cell);
      }
    }
    for (const npc of k.npcs) {
      npcs.set(npc.cell, npc.name);
    }
    this.noteWater(k);
  }

  /** 忘掉记过的所有东西 */
  clear(): void {
    this.floors = new Map();
    this.generation += 1;
    this.numbers.clear();
    this.lastNumber = 0;
    this.turns = 0;
    this.heroClass = null;
  }

  status(k: Known): Status {
    this.observe(k);
    const { hero } = k;
    return {
      rev: this.rev,
      depth: k.depth,
      pos: posOf(hero.cell),
      hp: hero.hp,
      maxHp: hero.maxHp,
      str: hero.str,
      level: hero.level,
      xp: hero.xp,
      maxXp: hero.maxXp,
      gold: hero.gold,
      keys: hero.keys,
      buffs: hero.buffs.map((buff) => buff.name),
    };
  }

  /** 本层给这个敌人配过的字母 */
  letterOf(ref: CharRef): string | null {
    for (const [letter, other] of this.floor.letters) {
      if (other === ref) {
        return letter;
      }
    }
    return null;
  }

  private assign(ref: CharRef, present: ReadonlySet<CharRef>): void {
    const { letters } = this.floor;
    // 用过的字母不给别的怪，26 个都用完了才收回现在不在场的。
    const letter =
      LETTERS.split('').find((one) => !letters.has(one)) ??
      [...letters].find(([, other]) => !present.has(other))?.[0] ??
      `z${letters.size}`;
    letters.set(letter, ref);
  }

  /** 给已知敌人配字母。同一只怪的字母在整层里不变。 */
  enemies(k: Known): Enemy[] {
    this.observe(k);
    const dist = (enemy: KnownEnemy): number => LevelGrid.distance(k.hero.cell, enemy.cell);
    const sorted = [...k.enemies].sort((a, b) => dist(a) - dist(b) || a.cell - b.cell);
    const present = new Set(sorted.map((enemy) => enemy.ref));
    for (const enemy of sorted) {
      if (this.letterOf(enemy.ref) === null) {
        this.assign(enemy.ref, present);
      }
    }
    return sorted.map((enemy) => ({
      id: this.letterOf(enemy.ref) ?? '',
      name: enemy.name,
      pos: posOf(enemy.cell),
      hpPct: percent(enemy),
      dist: dist(enemy),
      ...(enemy.state === null ? {} : { state: enemy.state }),
      shot:
        enemy.shot === 'clear'
          ? 'clear'
          : {
              blockedBy: enemy.shot.blockedBy === null ? null : this.letterOf(enemy.shot.blockedBy),
            },
    }));
  }

  /** 字母对应的角色；没有时是 null */
  enemyRef(letter: string): CharRef | null {
    return this.floor.letters.get(letter) ?? null;
  }

  private remembered(k: Known, things: ReadonlyMap<number, string>): ItemAt[] {
    const { cell: hero } = k.hero;
    return [...things]
      .sort(([a], [b]) => LevelGrid.distance(hero, a) - LevelGrid.distance(hero, b) || a - b)
      .map(([cell, name]) => ({
        name,
        pos: posOf(cell),
        seenNow: k.cells[cell]?.seen === 'visible',
      }));
  }

  /** 视野内的物品加上记住的，离英雄近的排前面 */
  items(k: Known): ItemAt[] {
    this.observe(k);
    return this.remembered(k, this.floor.heaps);
  }

  /** 视野内的植物加上记住的，离英雄近的排前面 */
  plants(k: Known): ItemAt[] {
    this.observe(k);
    return this.remembered(k, this.floor.plants);
  }

  /** 楼梯、锁门、见过的 NPC、告示牌、井、炼金锅 */
  places(k: Known): Place[] {
    this.observe(k);
    const places: Place[] = [];
    k.cells.forEach((cell, index) => {
      const kind = cell === null ? undefined : TERRAIN_PLACES.get(cell.tile);
      if (kind !== undefined) {
        places.push({ kind, pos: posOf(index) });
      }
    });
    for (const [cell, name] of this.floor.npcs) {
      places.push({ kind: 'npc', pos: posOf(cell), name });
    }
    return places.sort((a, b) => KINDS.indexOf(a.kind) - KINDS.indexOf(b.kind));
  }
}
