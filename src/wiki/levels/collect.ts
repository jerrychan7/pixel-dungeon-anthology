// 楼层和房间页上的数：能直接读的直接读，写在方法里的试调用。整局的比例在 statistics.txt 里。

import { mobChances, mobVariants } from '@content/Bestiary';
import { Light } from '@logic/actors/buffs/Light';
import { Disguise } from '@logic/actors/buffs/Disguise';
import { Awareness } from '@logic/actors/buffs/Awareness';
import { Burning } from '@logic/actors/buffs/Burning';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Frost } from '@logic/actors/buffs/Frost';
import { ConfusionGas } from '@logic/actors/blobs/ConfusionGas';
import { ParalyticGas } from '@logic/actors/blobs/ParalyticGas';
import { Regrowth } from '@logic/actors/blobs/Regrowth';
import { Marked, SacrificialFire } from '@logic/actors/blobs/SacrificialFire';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Web } from '@logic/actors/blobs/Web';
import { WellWater } from '@logic/actors/blobs/WellWater';
import { WaterOfTransmutation } from '@logic/actors/blobs/WaterOfTransmutation';
import { Bestiary } from '@logic/actors/mobs/Bestiary';
import { Albino } from '@logic/actors/mobs/Albino';
import { Rat } from '@logic/actors/mobs/Rat';
import { classOfId, idOfClass } from '@logic/class-ids';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSetup } from '@logic/DungeonSetup';
import { buyPrice } from '@logic/items/trade';
import { Potion } from '@logic/items/potions/Potion';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { GameScene } from '@logic/GameScene';
import { Generator } from '@logic/items/Generator';
import { Item } from '@logic/items/Item';
import { HighGrass } from '@logic/levels/features/HighGrass';
import { Chasm } from '@logic/levels/features/Chasm';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { paintRoom } from '@logic/levels/painters/room-painters';
import { Room, RoomDoor, RoomDoorType } from '@logic/levels/Room';
import { SewerLevel } from '@logic/levels/SewerLevel';
import { Terrain } from '@logic/levels/Terrain';
import { GrippingTrap } from '@logic/levels/traps/GrippingTrap';
import { LightningTrap } from '@logic/levels/traps/LightningTrap';
import { PoisonTrap } from '@logic/levels/traps/PoisonTrap';
import { SummoningTrap } from '@logic/levels/traps/SummoningTrap';
import { Rect } from '@shared/Rect';
import { ANCHORS } from '../core/anchors';
import { buffsOn } from '../core/measure';
import { placedUpTo } from '../core/quota';
import { openScene, type Scene } from '../core/scene';
import type { BuffSource, EntryId, Range } from '../core/types';
import { bounds, chanceThat, rangeOf, walk } from '../core/walk';

export const DEPTH_LIST: readonly number[] = Array.from({ length: 26 }, (_, i) => i + 1);
/** 陷阱效果随层数变的表列这几层：各区域第一个有陷阱的层和最后一层。 */
export const TRAP_DEPTHS: readonly number[] = [2, 6, 11, 16, 22, 24];
// 用来把受到的伤害换成百分比的生命值。
const PERCENT_HP = 300;

const BOSSES: ReadonlySet<string> = new Set([
  'actors.mobs.Goo',
  'actors.mobs.Tengu',
  'actors.mobs.DM300',
  'actors.mobs.King',
  'actors.mobs.Yog',
]);

function generated(depth: number) {
  openScene({ depth: depth - 1 });
  // 画面开着时，放物品会去读当前层，生成期间还没有当前层。
  GameScene.isOpen = false;
  Generator.reset();
  return DungeonSetup.newLevel();
}

function floor(depth: number) {
  const level = generated(depth);
  Dungeon.level = level;
  const viewDistance = level.viewDistance;
  // 首领层、商店层和最后一层开局不按这个数放怪物。
  const count = bounds(
    () => null,
    () => level.nMobs(),
  );
  const table = Object.entries(mobChances).find(([key]) => Number(key) === depth)?.[1] ?? [];
  const total = table.reduce((sum, { chance }) => sum + chance, 0);
  const mobs = table.map(({ id, chance }) => ({ id, share: chance / total }));
  const boss = mobs.find(({ id }) => BOSSES.has(id))?.id ?? null;
  return {
    depth,
    viewDistance,
    boss,
    mobs: boss === null ? mobs : [],
    variants:
      boss === null
        ? Object.entries(mobVariants)
            .filter(([common]) => table.some(({ id }) => id === common))
            .map(([, rare]) => rare)
        : [],
    feelings: feelings(depth),
    mobCount: boss !== null || depth === 21 || depth === 26 ? null : count,
    respawns: level.respawner() !== null && count.max > 0,
  };
}

// 补怪的 Actor 行动一次花掉的时间。空场地的怪物上限是 0，不会真的补。
function respawnInterval(night: boolean): number {
  const scene = openScene();
  Dungeon.nightMode = night;
  const actor = scene.level.respawner();
  if (actor === null) {
    throw new Error('空场地没有补怪的 Actor。');
  }
  actor.act();
  const time: unknown = Reflect.get(actor, 'time');
  if (typeof time !== 'number') {
    throw new TypeError('读不到补怪用掉的时间。');
  }
  return time;
}

/** 进一层时设备时间从几点起不算夜里。 */
function nightEnds(): number {
  for (let hour = 0; hour < 24; hour += 1) {
    const scene = openScene({ hour });
    DungeonSetup.switchLevel(scene.level, scene.center);
    if (!Dungeon.nightMode) {
      return hour;
    }
  }
  throw new Error('一天里每个钟点都算夜里。');
}

// 首领层不取特点。chooseFeeling 是关卡类内部的方法，用 Reflect 调用。
function feelings(depth: number): { feeling: string; chance: number }[] {
  if (depth === 1 || depth % 5 === 0 || depth > 24) {
    return [];
  }
  const found = walk(
    () => {
      openScene({ depth });
      return new SewerLevel();
    },
    (level) => {
      const choose: unknown = Reflect.get(level, 'chooseFeeling');
      if (typeof choose !== 'function') {
        throw new TypeError('关卡类没有 chooseFeeling。');
      }
      Reflect.apply(choose, level, []);
      return level.feeling;
    },
  );
  return found.outcomes
    .filter(({ value }) => value !== 'NONE')
    .map(({ value, p }) => ({ feeling: value, chance: p }));
}

/** 画一扇普通的门，是暗门的概率。 */
function secretDoorChance(depth: number): number {
  class Painted extends SewerLevel {
    door(): number {
      const room = new Room().set(new Rect(10, 10, 18, 18));
      const door = new RoomDoor(10, 14);
      door.type = RoomDoorType.REGULAR;
      room.connected.set(new Room(), door);
      this.paintDoors(room);
      return this.map[door.x + door.y * LevelGrid.WIDTH] ?? 0;
    }
  }
  const found = walk(
    () => {
      openScene({ depth });
      const level = new Painted();
      level.map = Array.from({ length: LevelGrid.LENGTH }, () => 0);
      return level;
    },
    (level) => level.door(),
  );
  return chanceThat(found, (terrain) => terrain === Terrain.SECRET_DOOR);
}

/** 定时刷新的怪物换成变种的概率。 */
function variantChance(): number {
  return chanceThat(
    walk(
      () => openScene({ depth: 1 }),
      () => Bestiary.mutable(1) instanceof Albino,
    ),
    (rare) => rare,
  );
}

/** 一个固定大小、只有左边一扇门的房间，用画师画出来。 */
function paintedRoom(scene: Scene, type: 'ALTAR' | 'SHOP'): void {
  const room = new Room().set(new Rect(10, 10, 18, 18));
  room.type = type;
  room.connected.set(new Room(), new RoomDoor(10, 14));
  paintRoom(scene.level, room);
}

function altar(depth: number) {
  const scene = openScene({ depth });
  Generator.reset();
  paintedRoom(scene, 'ALTAR');
  const fire = scene.level.blobOf(SacrificialFire);
  if (fire === null) {
    throw new Error('献祭室里没有献祭之火。');
  }
  return { depth, experience: fire.volume };
}

/** 献祭一只怪物扣掉的量是它经验的几倍。 */
function altarWorth(): Range {
  return rangeOf(
    walk(
      () => {
        const scene = openScene();
        const fire = new SacrificialFire();
        fire.seed(scene.center + 1, 1000);
        scene.level.blobs.set(SacrificialFire, fire);
        return { fire, rat: new Rat() };
      },
      ({ fire, rat }) => {
        SacrificialFire.sacrifice(rat);
        return (1000 - fire.volume) / rat.exp();
      },
    ),
  );
}

function hero(depth: number): Scene {
  return openScene({ depth, heroLevel: depth });
}

function turnsOf(scene: Scene, buff: EntryId): { turns: Range; strength: Range | null } {
  const found = buffsOn(scene.hero).find((one) => idOfClass(classOfId(buff)) === one.id);
  if (found === undefined) {
    throw new Error(`没有挂上 ${buff}。`);
  }
  const single = (n: number): Range => ({ min: n, max: n });
  return {
    turns: single(found.turns ?? 0),
    strength: found.strength === null ? null : single(found.strength),
  };
}

function toxicGas(depth: number) {
  const damage = rangeOf(
    walk(
      () => {
        const scene = hero(depth);
        const gas = new ToxicGas();
        gas.seed(scene.center, 100);
        scene.level.blobs.set(ToxicGas, gas);
        return { scene, gas };
      },
      ({ scene, gas }) => {
        gas.act();
        return scene.hero.HT - scene.hero.HP;
      },
    ),
  );
  return { depth, health: hero(depth).hero.HT, damage };
}

function poison(depth: number) {
  const scene = hero(depth);
  PoisonTrap.trigger(scene.center, scene.hero);
  return { depth, turns: turnsOf(scene, 'actors.buffs.Poison').turns };
}

function gripping(depth: number) {
  const scene = hero(depth);
  GrippingTrap.trigger(scene.center, scene.hero);
  return {
    depth,
    bleeding: turnsOf(scene, 'actors.buffs.Bleeding').strength ?? { min: 0, max: 0 },
  };
}

/** 占当前生命的比例。 */
function lightning(): Range {
  const damage = rangeOf(
    walk(
      () => {
        const scene = openScene();
        scene.hero.HT = PERCENT_HP;
        scene.hero.HP = PERCENT_HP;
        return scene;
      },
      (scene) => {
        LightningTrap.trigger(scene.center, scene.hero);
        return PERCENT_HP - scene.hero.HP;
      },
    ),
  );
  return { min: damage.min / PERCENT_HP, max: damage.max / PERCENT_HP };
}

function summoning() {
  const found = walk(
    () => openScene(),
    (scene) => {
      SummoningTrap.trigger(scene.center + 1, null);
      return scene.level.mobs.size;
    },
    { maxBranches: 1000 },
  );
  return found.outcomes.map(({ value, p }) => ({ count: value, chance: p }));
}

/** 摔进深渊落地时扣掉的生命占生命上限的比例。 */
function fall(): Range {
  const damage = rangeOf(
    walk(
      () => {
        const scene = openScene();
        scene.hero.HT = PERCENT_HP;
        scene.hero.HP = PERCENT_HP;
        return scene;
      },
      (scene) => {
        Chasm.heroLand();
        return PERCENT_HP - scene.hero.HP;
      },
    ),
  );
  return { min: damage.min / PERCENT_HP, max: damage.max / PERCENT_HP };
}

function highGrass() {
  const found = walk(
    () => openScene(),
    (scene) => {
      Generator.reset();
      scene.level.set(scene.center + 1, Terrain.HIGH_GRASS);
      HighGrass.trample(scene.level, scene.center + 1, null);
      const items = scene.level.heaps.get(scene.center + 1)?.items ?? [];
      const ids = items.map((item) => idOfClass(item.constructor));
      return {
        seed: ids.some((id) => id.startsWith('plants.')),
        dew: ids.includes('items.Dewdrop'),
      };
    },
  );
  return {
    seed: chanceThat(found, (one) => one.seed),
    dew: chanceThat(found, (one) => one.dew),
  };
}

// 能放进蜕变之泉的近战武器换成哪一种。
function weaponPairs(): { from: EntryId; to: EntryId }[] {
  return Object.keys(ANCHORS)
    .filter((id) => id.startsWith('items.weapon.melee.'))
    .flatMap((from) => {
      const scene = openScene();
      Generator.reset();
      const cell = scene.center + 1;
      scene.level.set(cell, Terrain.WELL);
      const water = new WaterOfTransmutation();
      water.seed(cell, 1);
      scene.level.blobs.set(WaterOfTransmutation, water);
      const cl = classOfId(from);
      const made: unknown = cl === null ? null : Reflect.construct(cl, []);
      if (!(made instanceof Item)) {
        throw new TypeError(`${from} 造不出物品。`);
      }
      // drop 落在井上时自己会踩一次格子。
      scene.level.drop(made, cell);
      WellWater.affectCell(cell);
      const [result] = scene.level.heaps.get(cell)?.items ?? [];
      const to = result === undefined ? from : idOfClass(result.constructor);
      return to === from ? [] : [{ from, to }];
    });
}

/** 气体、火和地物挂上的状态持续几回合。 */
function statusTurns() {
  const scene = openScene();
  const { hero: target } = scene;
  return {
    burning: Burning.duration(target),
    cripple: Cripple.DURATION,
    marked: Marked.DURATION,
    awareness: Awareness.DURATION,
    disguise: Disguise.DURATION,
    paralysis: gasTurns(ParalyticGas, 'actors.buffs.Paralysis'),
    vertigo: gasTurns(ConfusionGas, 'actors.buffs.Vertigo'),
    roots: gasTurns(Web, 'actors.buffs.Roots'),
    rootsRegrowth: gasTurns(Regrowth, 'actors.buffs.Roots'),
    frost: { min: Frost.duration(target), max: Frost.duration(target) * 1.5 },
  };
}

function gasTurns(Gas: new () => ParalyticGas | ConfusionGas | Web | Regrowth, buff: EntryId) {
  const scene = openScene();
  const gas = new Gas();
  gas.seed(scene.center, 100);
  scene.level.blobs.set(Gas, gas);
  gas.act();
  return turnsOf(scene, buff).turns.min;
}

function source(
  buff: EntryId,
  key: string,
  turns: Range | null,
  extra: Partial<BuffSource> = {},
): BuffSource {
  return {
    buff,
    from: { draft: 'levels', key },
    turns,
    chance: 1,
    sampled: false,
    condition: null,
    strength: null,
    byLevel: null,
    ...extra,
  };
}

const single = (n: number): Range => ({ min: n, max: n });

function span(values: readonly Range[]): Range {
  return {
    min: Math.min(...values.map((one) => one.min)),
    max: Math.max(...values.map((one) => one.max)),
  };
}

// 生成普通层时分配固定物品的三条规则，一层层往下算：count 是此前已经安排了几个。
function quotaChances(
  need: () => boolean,
  setCount: (count: number) => void,
): ReadonlyMap<number, number> {
  let states = new Map([[0, 1]]);
  const found = new Map<number, number>();
  // 只开一次场景：规则只读层数和已经安排的个数，每个分支改这两项就够了。
  openScene();
  // 配额规则把一个随机小数和「还差几个 / 本区域还剩几层」比较，分母不超过 5。
  const cuts = [
    ...new Set([2, 3, 4, 5].flatMap((d) => Array.from({ length: d - 1 }, (_, i) => (i + 1) / d))),
  ];
  for (const depth of DEPTH_LIST) {
    if (depth % 5 === 0 || depth > 24) {
      continue;
    }
    const next = new Map<number, number>();
    const add = (count: number, p: number): void => {
      next.set(count, (next.get(count) ?? 0) + p);
    };
    let total = 0;
    for (const [count, p] of states) {
      const yes = chanceThat(
        walk(
          () => {
            Dungeon.depth = depth;
            setCount(count);
          },
          need,
          { floatCuts: cuts },
        ),
        (value) => value,
      );
      total += p * yes;
      if (yes > 0) {
        add(count + 1, p * yes);
      }
      if (yes < 1) {
        add(count, p * (1 - yes));
      }
    }
    states = next;
    found.set(depth, total);
  }
  return found;
}

// 第 21 层照样分配，但那一层不把分到的物品放出来，所以不给。
function assigned(): Record<string, Partial<Record<EntryId, number>>> {
  const rules: readonly (readonly [EntryId, ReadonlyMap<number, number>])[] = [
    [
      'items.potions.PotionOfStrength',
      quotaChances(
        () => Dungeon.posNeeded(),
        (n) => {
          Dungeon.potionOfStrength = n;
        },
      ),
    ],
    [
      'items.scrolls.ScrollOfUpgrade',
      quotaChances(
        () => Dungeon.souNeeded(),
        (n) => {
          Dungeon.scrollsOfUpgrade = n;
        },
      ),
    ],
    [
      'items.scrolls.ScrollOfEnchantment',
      quotaChances(
        () => Dungeon.soeNeeded(),
        (n) => {
          Dungeon.scrollsOfEnchantment = n;
        },
      ),
    ],
  ];
  return Object.fromEntries(
    DEPTH_LIST.filter((depth) => depth % 5 !== 0 && depth < 25 && depth !== 21).map((depth) => {
      const found: Partial<Record<EntryId, number>> = {};
      for (const [id, chances] of rules) {
        found[id] = chances.get(depth) ?? 0;
      }
      // SewerLevel.createItems：第 d 层放露珠瓶的机会是 1 / (4 - d)，放过就不再放，
      // 所以第 1 到 3 层各占三分之一。
      if (depth < 4) {
        found['items.DewVial'] = 1 / 3;
      }
      return [`floors.${depth}`, found];
    }),
  );
}

// 画师里写定的几个比例。走一遍画师的分支数太多，所以照抄，对应的规则文件记在用到它的句子上。
const ROOM_ODDS = {
  // TreasuryPainter：金币装不装箱。
  treasuryChest: 1 / 2,
  // PoolPainter 和 TrapsPainter：奖品装不装箱。
  prizeChest: 1 / 3,
  // VaultPainter：台座、上锁的箱子、两个水晶箱。
  vaultEach: 1 / 3,
  // GardenPainter：蜂蜜罐还是植物。
  honeypot: 1 / 2,
  // TrapsPainter：六份里毒气三份、麻痹两份、深渊（或召唤）一份。
  toxicRoom: 1 / 2,
  paralyticRoom: 1 / 3,
  chasmRoom: 1 / 6,
};

/** 商店里药剂和卷轴每个层段的买价：没认出时和认出后。 */
function shopPrices() {
  return Object.fromEntries(
    [6, 11, 16, 21].map((depth) => [
      `floors.${depth}`,
      Object.fromEntries(
        Object.keys(ANCHORS)
          .filter((id) => id.startsWith('items.potions.') || id.startsWith('items.scrolls.'))
          // 力量药剂和根骨药剂不在商店的随机货物里，战士又开局就认识力量药剂，算出来没有意义。
          .filter((id) => !/PotionOf(?:Strength|Might)$/u.test(id))
          .flatMap((id) => {
            openScene({ depth });
            const cl = classOfId(id);
            const made: unknown = cl === null ? null : Reflect.construct(cl, []);
            if (!(made instanceof Potion) && !(made instanceof Scroll)) {
              return [];
            }
            const unknown = buyPrice(made);
            made.setKnown();
            return [[id, { unknown, known: buyPrice(made) }] as const];
          }),
      ),
    ]),
  );
}

/**
 * 一家商店固定有几件，和另外随机的药剂、卷轴各几件。随机那几件可能和固定的同名，所以画很多
 * 次，取每种最少的件数当固定件数。
 */
function shopCounts() {
  const stock = (depth: number, seed: number): EntryId[] => {
    const scene = openScene({ depth, seed });
    Generator.reset();
    paintedRoom(scene, 'SHOP');
    return [...scene.level.heaps.values()].flatMap((heap) =>
      heap.items.map((item) => idOfClass(item.constructor)),
    );
  };
  const times = (list: readonly EntryId[], id: EntryId): number =>
    list.filter((one) => one === id).length;
  return Object.fromEntries(
    [6, 11, 16, 21].map((depth) => {
      const shops = Array.from({ length: 40 }, (_, i) => stock(depth, i + 1));
      const [first = []] = shops;
      const fixed = Object.fromEntries(
        [...new Set(shops.flat())]
          .map((id) => [id, Math.min(...shops.map((list) => times(list, id)))] as const)
          .filter(([, n]) => n > 0),
      );
      const random = (kind: string): number =>
        first.filter((id) => id.startsWith(kind)).length -
        Object.entries(fixed).reduce((sum, [id, n]) => sum + (id.startsWith(kind) ? n : 0), 0);
      return [
        `floors.${depth}`,
        {
          fixed,
          randomPotions: random('items.potions.'),
          randomScrolls: random('items.scrolls.'),
        },
      ];
    }),
  );
}

export function collectLevels() {
  const turns = statusTurns();
  const floors = Object.fromEntries(DEPTH_LIST.map((depth) => [`floors.${depth}`, floor(depth)]));
  const poisons = TRAP_DEPTHS.map(poison);
  const grips = TRAP_DEPTHS.map(gripping);
  const lightningShare = lightning();
  const fallShare = fall();
  const grass = highGrass();
  const gas = TRAP_DEPTHS.map(toxicGas);
  const traps = {
    'traps.ToxicTrap': { id: 'traps.ToxicTrap', byDepth: gas, gas: true },
    'traps.FireTrap': { id: 'traps.FireTrap', turns: turns.burning },
    'traps.ParalyticTrap': { id: 'traps.ParalyticTrap', turns: turns.paralysis },
    'traps.PoisonTrap': { id: 'traps.PoisonTrap', byDepth: poisons },
    'traps.AlarmTrap': { id: 'traps.AlarmTrap' },
    'traps.LightningTrap': { id: 'traps.LightningTrap', share: lightningShare },
    'traps.GrippingTrap': { id: 'traps.GrippingTrap', byDepth: grips, cripple: turns.cripple },
    'traps.SummoningTrap': { id: 'traps.SummoningTrap', counts: summoning() },
  };
  const buffSources: BuffSource[] = [
    source('actors.buffs.Burning', 'from.fire', single(turns.burning)),
    source('actors.buffs.Burning', 'from.fireTrap', single(turns.burning)),
    source('actors.buffs.Paralysis', 'from.paralyticTrap', single(turns.paralysis)),
    source('actors.buffs.Paralysis', 'from.paralyticGas', single(turns.paralysis)),
    source('actors.buffs.Vertigo', 'from.confusionGas', single(turns.vertigo)),
    source('actors.buffs.Frost', 'from.freezing', turns.frost),
    source('actors.buffs.Roots', 'from.web', single(turns.roots)),
    source('actors.buffs.Roots', 'from.regrowth', single(turns.rootsRegrowth)),
    source('actors.buffs.Shadows', 'from.foliage', null),
    source('actors.blobs.SacrificialFire.Marked', 'from.sacrificialFire', single(turns.marked)),
    source('actors.buffs.Poison', 'from.poisonTrap', span(poisons.map((one) => one.turns))),
    source('actors.buffs.Bleeding', 'from.grippingTrap', null, {
      strength: span(grips.map((one) => one.bleeding)),
    }),
    source('actors.buffs.Cripple', 'from.grippingTrap', single(turns.cripple)),
    source('actors.buffs.Cripple', 'from.chasm', single(turns.cripple)),
    source('actors.buffs.Barkskin', 'from.highGrass', null, {
      condition: { draft: 'levels', key: 'from.wardenOnly' },
    }),
    source('actors.buffs.Disguise', 'from.transmutationWell', single(turns.disguise)),
  ];
  return {
    floors,
    variantChance: variantChance(),
    respawn: { day: respawnInterval(false), night: respawnInterval(true), nightEnds: nightEnds() },
    secretDoor: {
      early: secretDoorChance(2),
      last: secretDoorChance(5),
      later: secretDoorChance(6),
    },
    assigned: assigned(),
    roomOdds: ROOM_ODDS,
    shopPrices: shopPrices(),
    shopCounts: shopCounts(),
    torchView: Light.DISTANCE,
    // 第 21 层照样安排，但不放到地上。
    placed: {
      strength: placedUpTo('strength', [21]),
      upgrade: placedUpTo('upgrade', [21]),
    },
    traps,
    turns,
    rooms: {
      'rooms.ALTAR': {
        experience: DEPTH_LIST.filter((depth) => depth % 5 !== 0 && depth !== 21 && depth < 26).map(
          altar,
        ),
        worth: altarWorth(),
        marked: turns.marked,
      },
      'rooms.MAGIC_WELL': { weaponPairs: weaponPairs(), disguise: turns.disguise },
    },
    features: {
      'features.chasm': { share: fallShare, cripple: turns.cripple },
      'features.highGrass': grass,
    },
    blobs: {
      'blobs.ConfusionGas': { turns: turns.vertigo },
      'blobs.Fire': { turns: turns.burning },
      'blobs.Foliage': { turns: null },
      'blobs.Freezing': { turns: turns.frost },
      'blobs.Regrowth': { turns: turns.rootsRegrowth },
      'blobs.Web': { turns: turns.roots },
    },
    buffSources,
  };
}

export type LevelsData = ReturnType<typeof collectLevels>;
