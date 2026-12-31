// 玩家此刻能知道些什么。全新编写，不对应任何 Java 文件。
// 给 src/agent/ 用：它读地图和角色只经这里，「给什么、不给什么」只在这一个文件决定。
//
// 不能透露的东西（同一种子的两局只改这些，这里返回的内容必须完全一样）：没去过也没测绘过的格子；
// 暗门（当成墙）和没发现的陷阱（当成地面）；看不见的角色；视野外物品的增减、隐藏的物品堆、箱子里的东西、
// 宝箱怪的真身；视野外的气体；未鉴定物品的真名、未知的诅咒和等级。
// 只读：不改变任何东西，不取随机数。
// 调用方要保证：没有英雄或关卡时、换层途中（leaving.ts 的 isLeaving 为真）不要调用这里的函数。

import type { Buff } from '@logic/actors/buffs/Buff';
import type { Char } from '@logic/actors/Char';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { Mob } from '@logic/actors/mobs/Mob';
import { Piranha } from '@logic/actors/mobs/Piranha';
import type { CharRef, ItemRef } from '@logic/GameEvent';
import type { Heap } from '@logic/items/Heap';
import { BuffIcon } from '@content/BuffIcon';
import { Actor } from '@logic/actors/Actor';
import { ConfusionGas } from '@logic/actors/blobs/ConfusionGas';
import { Fire } from '@logic/actors/blobs/Fire';
import { ParalyticGas } from '@logic/actors/blobs/ParalyticGas';
import { SacrificialFire } from '@logic/actors/blobs/SacrificialFire';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Web } from '@logic/actors/blobs/Web';
import { Amok } from '@logic/actors/buffs/Amok';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Blindness } from '@logic/actors/buffs/Blindness';
import { Burning } from '@logic/actors/buffs/Burning';
import { Charm } from '@logic/actors/buffs/Charm';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Frost } from '@logic/actors/buffs/Frost';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Ooze } from '@logic/actors/buffs/Ooze';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Poison } from '@logic/actors/buffs/Poison';
import { Roots } from '@logic/actors/buffs/Roots';
import { Slow } from '@logic/actors/buffs/Slow';
import { Terror } from '@logic/actors/buffs/Terror';
import { Vertigo } from '@logic/actors/buffs/Vertigo';
import { Weakness } from '@logic/actors/buffs/Weakness';
import { idOfClass } from '@logic/class-ids';
import { Dungeon } from '@logic/Dungeon';
import { DeferedDamage } from '@logic/items/armor/glyphs/Viscosity';
import { HeapType } from '@logic/items/HeapType';
import { GoldenKey } from '@logic/items/keys/GoldenKey';
import { IronKey } from '@logic/items/keys/IronKey';
import { SkeletonKey } from '@logic/items/keys/SkeletonKey';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { itemOf } from '@logic/item-refs';
import { Item } from '@logic/items/Item';
import { Wand } from '@logic/items/wands/Wand';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { WandOfFlock } from '@logic/items/wands/WandOfFlock';
import { WandOfRegrowth } from '@logic/items/wands/WandOfRegrowth';
import { heapView, mobView } from '@logic/queries/describe-cell';
import { Statistics } from '@logic/Statistics';
import { at } from '@shared/at';
import { capitalizeShown } from '@shared/i18n';

/** visible：现在看得见。visited：亲眼看过。mapped：只被测绘过（例如魔法地图），没亲眼看过。 */
export type Seen = 'visible' | 'visited' | 'mapped';

export interface KnownCell {
  readonly seen: Seen;
  /** Terrain 的编号，是玩家看到的样子：暗门是墙，没发现的陷阱是地面。水和深渊按原版画面取 WATER、CHASM */
  readonly tile: number;
}

/** clear：按快捷栏挑准星目标的判断打得到。blockedBy 是挡路的已知敌人；挡路的是别的东西时是 null。 */
export type Shot = 'clear' | { readonly blockedBy: CharRef | null };

export interface KnownEnemy {
  /** 只供内部跟踪同一只怪，不能写进返回给 AI 的内容：编号之间的间隔会透露看不见的角色有多少 */
  readonly ref: CharRef;
  readonly name: string;
  readonly cell: number;
  /** 只是感知到、没看见时是 null。对外只给它占 maxHp 的百分比 */
  readonly hp: number | null;
  readonly maxHp: number;
  /** 画面上看得见它。假表示只是英雄感知到了（女猎手） */
  readonly seenNow: boolean;
  /** 离不开水（食人鱼） */
  readonly aquatic: boolean;
  /** 只对看得见的给 */
  readonly state: 'sleeping' | 'fleeing' | 'passive' | null;
  readonly shot: Shot;
}

export type HeapKind =
  | 'item'
  | 'forSale'
  | 'chest'
  | 'lockedChest'
  | 'crystalChest'
  | 'tomb'
  | 'skeleton';

/** 视野内的一个物品堆。看不见的物品堆不在这里，记住「上次看见时」是调用方的事。 */
export interface KnownHeap {
  readonly cell: number;
  readonly kind: HeapKind;
  /** 最上面那件物品或容器的名字，和查看这一格看到的一样 */
  readonly name: string;
}

export interface KnownThing {
  readonly cell: number;
  readonly name: string;
}

export interface KnownGas {
  /** 气体的类编号，和语言无关 */
  readonly id: string;
  readonly name: string;
  /** 视野内有它的格子 */
  readonly cells: readonly number[];
}

export interface KnownBuff {
  /** 状态的类编号，和语言无关 */
  readonly id: string;
  readonly name: string;
  /** 坏的状态 */
  readonly harmful: boolean;
  /** 会持续掉血 */
  readonly damaging: boolean;
}

export interface KnownHero {
  readonly heroClass: HeroClass;
  readonly cell: number;
  readonly hp: number;
  readonly maxHp: number;
  readonly str: number;
  readonly level: number;
  readonly xp: number;
  readonly maxXp: number;
  readonly gold: number;
  /** 三种钥匙都只算本层能用的 */
  readonly keys: { readonly iron: number; readonly golden: number; readonly skeleton: number };
  readonly buffs: readonly KnownBuff[];
  readonly alive: boolean;
  readonly ready: boolean;
  readonly paralysed: boolean;
  /** 正在休息到满 */
  readonly resting: boolean;
}

export interface Known {
  readonly depth: number;
  /** 这一局过了多少回合 */
  readonly turns: number;
  /** 长度是 LevelGrid.LENGTH，下标是格子；完全不知道的格子是 null */
  readonly cells: readonly (KnownCell | null)[];
  readonly hero: KnownHero;
  /** 视野内的敌人加上英雄计入危险提示的 */
  readonly enemies: readonly KnownEnemy[];
  readonly heaps: readonly KnownHeap[];
  readonly npcs: readonly KnownThing[];
  readonly plants: readonly KnownThing[];
  readonly gases: readonly KnownGas[];
}

export type KnownCellThing = {
  readonly kind: 'hero' | 'enemy' | 'npc' | 'item' | 'plant' | 'gas';
  readonly name: string;
  readonly desc: string;
};

/** 查看一格。不知道的格子 seen 是 null，其余项都是空的。 */
export interface KnownCellInfo {
  readonly seen: Seen | null;
  readonly terrain: { readonly name: string; readonly desc: string } | null;
  readonly things: readonly KnownCellThing[];
}

/** 一件物品能不能拿来打敌人。 */
export interface ItemUse {
  /** ok：默认动作就是投掷或施法。use：默认动作是别的。utility：已认出的闪现、羊群、再生法杖 */
  readonly attack: 'ok' | 'use' | 'utility';
  /** 默认动作 */
  readonly action: string | null;
  /** 剩下的次数；看不出次数时是 null */
  readonly charges: number | null;
}

// 列进 gases 的几种：会伤人、缠人或挡路的。井水、炼金锅、花园的光不算。名字用查看格子时的那一句。
function gasBlobs() {
  const listed = [Fire, ToxicGas, ParalyticGas, ConfusionGas, Web, SacrificialFire];
  return [...Dungeon.level.blobs.values()].filter((blob) =>
    listed.some((kind) => blob instanceof kind),
  );
}

function seenAt(cell: number): Seen | null {
  const { level, visible } = Dungeon;
  if (at(visible, cell)) {
    return 'visible';
  }
  if (at(level.visited, cell)) {
    return 'visited';
  }
  return at(level.mapped, cell) ? 'mapped' : null;
}

// 玩家看到的地形编号。暗门画出来是墙，没发现的陷阱画出来是地面。
function shownTile(cell: number): number {
  if (at(LevelGrid.water, cell)) {
    return Terrain.WATER;
  }
  if (at(LevelGrid.pit, cell)) {
    return Terrain.CHASM;
  }
  const tile = at(Dungeon.level.map, cell);
  if (tile === Terrain.SECRET_DOOR) {
    return Terrain.WALL;
  }
  return at(LevelGrid.secret, cell) ? Terrain.EMPTY : tile;
}

// 视野内的敌人，加上危险提示计数的那些（女猎手能感知到画面上没有的怪）。由近到远，一样远的按格子号。
// 危险提示的名单是英雄上一次行动时记下的，坐标却是现在的。英雄走动途中或麻痹时怪可能已经走出视野，
// 所以只在轮到玩家操作（hero.ready）时才用名单。
function knownEnemies(): Mob[] {
  const { hero, level, visible } = Dungeon;
  const found = new Set<Mob>();
  for (const mob of level.mobs) {
    if (at(visible, mob.pos)) {
      found.add(mob);
    }
  }
  const listed = hero.ready ? hero.visibleEnemies() : 0;
  for (let i = 0; i < listed; i += 1) {
    const mob = hero.visibleEnemy(i);
    // 换层以后名单里还会留着上一层的怪。
    if (level.mobs.has(mob)) {
      found.add(mob);
    }
  }
  return [...found]
    .filter((mob) => mob.hostile && mob.isAlive())
    .toSorted(
      (a, b) =>
        LevelGrid.distance(hero.pos, a.pos) - LevelGrid.distance(hero.pos, b.pos) || a.pos - b.pos,
    );
}

// 沿 Ballistica.cast(from, to, false, true) 走的那条线走一遍，结果是不是打到 to；不记弹道。
// stops 决定线上的角色算不算数，unseen 决定走到这一格要不要直接当成打不到。
function trace(
  from: number,
  to: number,
  enemies: readonly Mob[],
  stops: (ch: Char) => boolean,
  unseen: (cell: number) => boolean,
): Shot {
  const w = LevelGrid.WIDTH;
  let dx = (to % w) - (from % w);
  let dy = Math.trunc(to / w) - Math.trunc(from / w);
  const stepX = dx > 0 ? +1 : -1;
  const stepY = dy > 0 ? +w : -w;
  dx = Math.abs(dx);
  dy = Math.abs(dy);
  const [stepA, stepB, dA, dB] = dx > dy ? [stepX, stepY, dx, dy] : [stepY, stepX, dy, dx];

  let cell = from;
  let err = Math.trunc(dA / 2);
  while (cell !== to) {
    cell += stepA;
    err += dB;
    if (err >= dA) {
      err -= dA;
      cell += stepB;
    }

    if (unseen(cell) || (!at(LevelGrid.passable, cell) && !at(LevelGrid.avoid, cell))) {
      return { blockedBy: null };
    }

    const ch = Actor.findChar(cell);
    const hit = ch !== null && stops(ch);
    if (at(LevelGrid.losBlocking, cell) || hit) {
      if (cell === to) {
        return 'clear';
      }
      const blocker = enemies.find((mob) => mob === ch);
      return { blockedBy: blocker === undefined ? null : blocker.sprite.ref };
    }
  }
  return 'clear';
}

// 目标是已知敌人时，和快捷栏挑准星目标的判断完全一样（线上看不见的角色也挡）。
// 目标是别的格子时，看不见的角色和没去过的格子不能影响结果，否则可以靠一格格地问把它们找出来。
function shotFrom(cell: number, enemies: readonly Mob[]): Shot {
  const { hero, visible } = Dungeon;
  if (enemies.some((mob) => mob.pos === cell)) {
    return trace(
      hero.pos,
      cell,
      enemies,
      () => true,
      () => false,
    );
  }
  if (cell < 0 || cell >= LevelGrid.LENGTH || seenAt(cell) === null) {
    return { blockedBy: null };
  }
  return trace(
    hero.pos,
    cell,
    enemies,
    (ch) => at(visible, ch.pos) || enemies.some((mob) => mob === ch),
    (passed) => seenAt(passed) === null,
  );
}

// 数组写在函数里：模块顶层用到别的逻辑文件里的类会碰上循环 import。
function harmful(buff: Buff): boolean {
  return [
    Amok,
    Bleeding,
    Blindness,
    Burning,
    Charm,
    Cripple,
    DeferedDamage,
    Frost,
    Hunger,
    Ooze,
    Paralysis,
    Poison,
    Roots,
    Slow,
    Terror,
    Vertigo,
    Weakness,
  ].some((kind) => buff instanceof kind);
}

function damaging(buff: Buff): boolean {
  if (buff instanceof Hunger) {
    return buff.isStarving();
  }
  return [Bleeding, Burning, DeferedDamage, Ooze, Poison].some((kind) => buff instanceof kind);
}

function knownHero(): KnownHero {
  const { hero, gold } = Dungeon;
  const carried = [...hero.belongings];
  // 别的层的钥匙打不开这一层的锁。
  const keysHere = (kind: typeof GoldenKey | typeof SkeletonKey): number =>
    carried.filter((item) => item instanceof kind && item.depth === Dungeon.depth).length;
  return {
    heroClass: hero.heroClass,
    cell: hero.pos,
    hp: hero.HP,
    maxHp: hero.HT,
    str: hero.STR(),
    level: hero.lvl,
    xp: hero.exp,
    maxXp: hero.maxExp(),
    gold,
    keys: {
      iron: IronKey.curDepthQuantity,
      golden: keysHere(GoldenKey),
      skeleton: keysHere(SkeletonKey),
    },
    // 没有图标的状态玩家看不到，不列。
    buffs: [...hero.buffs()]
      .filter((buff) => buff.icon() !== BuffIcon.NONE)
      .map((buff) => {
        // 有图标的状态都自己写了 toString。
        const named: { toString(): string } = buff;
        return {
          id: idOfClass(buff.constructor),
          name: capitalizeShown(named.toString()),
          harmful: harmful(buff),
          damaging: damaging(buff),
        };
      }),
    alive: hero.isAlive(),
    ready: hero.ready,
    paralysed: hero.paralysed,
    resting: hero.restoreHealth,
  };
}

function knownEnemy(mob: Mob, enemies: readonly Mob[]): KnownEnemy {
  const seenNow = at(Dungeon.visible, mob.pos);
  let state: KnownEnemy['state'] = null;
  if (seenNow && mob.state === mob.SLEEPEING) {
    state = 'sleeping';
  } else if (seenNow && mob.state === mob.FLEEING) {
    state = 'fleeing';
  } else if (seenNow && mob.state === mob.PASSIVE) {
    state = 'passive';
  }
  return {
    ref: mob.sprite.ref,
    name: mob.name,
    cell: mob.pos,
    hp: seenNow ? mob.HP : null,
    maxHp: mob.HT,
    seenNow,
    aquatic: mob instanceof Piranha,
    state,
    shot: shotFrom(mob.pos, enemies),
  };
}

function knownHeap(heap: Heap): KnownHeap {
  const view = heapView(heap);
  let kind: HeapKind;
  switch (heap.type) {
    case HeapType.CHEST:
    // 宝箱怪和箱子看起来一样。
    case HeapType.MIMIC:
      kind = 'chest';
      break;
    case HeapType.LOCKED_CHEST:
      kind = 'lockedChest';
      break;
    case HeapType.CRYSTAL_CHEST:
      kind = 'crystalChest';
      break;
    case HeapType.TOMB:
      kind = 'tomb';
      break;
    case HeapType.SKELETON:
      kind = 'skeleton';
      break;
    case HeapType.HEAP:
    case HeapType.FOR_SALE:
    case HeapType.HIDDEN:
      // 隐藏的物品堆不会传进来。
      kind = view.kind === 'forSale' ? 'forSale' : 'item';
      break;
  }
  return { cell: heap.pos, kind, name: view.title };
}

/** 画面上看得见的一个角色：英雄和看得见的怪。看不见时是 null */
export function charSeen(ref: CharRef): { readonly name: string; readonly hero: boolean } | null {
  const { hero, level, visible } = Dungeon;
  if (hero.sprite.ref === ref) {
    return { name: hero.name, hero: true };
  }
  const mob = [...level.mobs].find((one) => one.spriteOrNull?.ref === ref);
  return mob !== undefined && at(visible, mob.pos) ? { name: mob.name, hero: false } : null;
}

export function known(): Known {
  const { level, visible, depth } = Dungeon;
  const enemies = knownEnemies();
  const byCell = <T extends { readonly cell: number }>(things: T[]): T[] =>
    things.toSorted((a, b) => a.cell - b.cell);

  return {
    depth,
    turns: Math.floor(Statistics.duration + Actor.elapsed()),
    cells: Array.from({ length: LevelGrid.LENGTH }, (_, cell) => {
      const seen = seenAt(cell);
      return seen === null ? null : { seen, tile: shownTile(cell) };
    }),
    hero: knownHero(),
    enemies: enemies.map((mob) => knownEnemy(mob, enemies)),
    heaps: byCell(
      [...level.heaps.values()]
        .filter((heap) => at(visible, heap.pos) && heap.type !== HeapType.HIDDEN)
        .map((heap) => knownHeap(heap)),
    ),
    npcs: byCell(
      [...level.mobs]
        .filter((mob) => !mob.hostile && mob.isAlive() && at(visible, mob.pos))
        .map((mob) => ({ cell: mob.pos, name: mob.name })),
    ),
    plants: byCell(
      [...level.plants.values()]
        .filter((plant) => at(visible, plant.pos))
        .map((plant) => ({ cell: plant.pos, name: capitalizeShown(plant.plantName) })),
    ),
    gases: gasBlobs()
      .map((blob) => ({
        id: idOfClass(blob.constructor),
        name: blob.tileDesc() ?? '',
        cells: blob.cur.flatMap((value, cell) => (value > 0 && at(visible, cell) ? [cell] : [])),
      }))
      .filter((gas) => gas.cells.length > 0)
      .toSorted((a, b) => (a.id < b.id ? -1 : 1)),
  };
}

// 角色只给 known() 里有的：看得见的，和危险提示计数的敌人。后者画面上没有它，只给名字。
function charThings(cell: number): KnownCellThing[] {
  const { hero, level, visible } = Dungeon;
  if (cell === hero.pos) {
    return [{ kind: 'hero', name: hero.name, desc: '' }];
  }
  const sensed = knownEnemies().find((mob) => mob.pos === cell);
  if (!at(visible, cell)) {
    return sensed === undefined ? [] : [{ kind: 'enemy', name: sensed.name, desc: '' }];
  }
  return [...level.mobs]
    .filter((mob) => mob.pos === cell && mob.isAlive())
    .map((mob) => {
      // 查看窗口里状态是一排图标，这里把名字接在说明后面。
      const { text, buffs } = mobView(mob);
      return {
        kind: mob.hostile ? 'enemy' : 'npc',
        name: mob.name,
        desc: [text, ...buffs.map((buff) => buff.name)].join('\n'),
      };
    });
}

// 物品堆、植物、气体只给视野内的。
function groundThings(cell: number): KnownCellThing[] {
  const { level, visible } = Dungeon;
  if (!at(visible, cell)) {
    return [];
  }
  const things: KnownCellThing[] = [];
  const heap = level.heaps.get(cell);
  if (heap !== null && heap.type !== HeapType.HIDDEN) {
    const view = heapView(heap);
    things.push({ kind: 'item', name: view.title, desc: view.text });
  }
  const plant = level.plants.get(cell);
  if (plant !== null) {
    things.push({
      kind: 'plant',
      name: capitalizeShown(plant.plantName),
      desc: plant.desc() ?? '',
    });
  }
  for (const blob of level.blobs.values()) {
    const name = blob.tileDesc();
    if (name !== null && at(blob.cur, cell) > 0) {
      things.push({ kind: 'gas', name, desc: '' });
    }
  }
  return things;
}

export function describeKnownCell(cell: number): KnownCellInfo {
  const seen = cell < 0 || cell >= LevelGrid.LENGTH ? null : seenAt(cell);
  if (seen === null) {
    return { seen, terrain: null, things: [] };
  }
  const { level } = Dungeon;
  const tile = shownTile(cell);
  return {
    seen,
    terrain: { name: capitalizeShown(level.tileName(tile)), desc: level.tileDesc(tile) },
    things: [...charThings(cell), ...groundThings(cell)],
  };
}

/** 现在向这一格扔东西或施法打不打得到。不改写 Ballistica 的弹道记录。 */
export function shotAt(cell: number): Shot {
  return shotFrom(cell, knownEnemies());
}

// 默认动作就是投掷或施法的才能拿来打敌人。已认出的这三种法杖不是用来打怪的；没认出时不能区别对待。
function attackUse(item: Item, action: string | null): ItemUse['attack'] {
  if (action !== Item.AC_THROW && action !== Wand.AC_ZAP) {
    return 'use';
  }
  const utility = [WandOfBlink, WandOfFlock, WandOfRegrowth].some((kind) => item instanceof kind);
  return utility && item instanceof Wand && item.isKnown() ? 'utility' : 'ok';
}

// 剩下的次数。法杖看它名字后面显示的「剩几次/最多几次」，没显示或者显示问号时是 null。
function chargesOf(item: Item): number | null {
  if (item instanceof Wand) {
    const left = Number.parseInt(item.status() ?? '', 10);
    return Number.isNaN(left) ? null : left;
  }
  return item.stackable ? item.quantity() : null;
}

/** 编号已经失效时返回 null。 */
export function itemUse(ref: ItemRef): ItemUse | null {
  const item = itemOf(ref);
  if (item === null) {
    return null;
  }
  const action = item.defaultAction;
  return { attack: attackUse(item, action), action, charges: chargesOf(item) };
}
