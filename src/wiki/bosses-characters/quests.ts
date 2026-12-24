// 任务角色：出现在哪一层、要什么、给什么。

import { GhostQuest } from '@logic/actors/mobs/npcs/Ghost';
import { Blacksmith, BlacksmithQuest } from '@logic/actors/mobs/npcs/Blacksmith';
import { Imp, ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { WandmakerQuest } from '@logic/actors/mobs/npcs/Wandmaker';
import { Buff } from '@logic/actors/buffs/Buff';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { RingOfAccuracy } from '@logic/items/rings/RingOfAccuracy';
import { WandOfBlink } from '@logic/items/wands/WandOfBlink';
import { LevelGrid, writableGrid } from '@logic/levels/LevelGrid';
import { RoomType } from '@logic/levels/RoomType';
import { Terrain } from '@logic/levels/Terrain';
import { Actor } from '@logic/actors/Actor';
import { Dungeon } from '@logic/Dungeon';
import { Generator } from '@logic/items/Generator';
import { DarkGold } from '@logic/items/quest/DarkGold';
import { DwarfToken } from '@logic/items/quest/DwarfToken';
import { Pickaxe } from '@logic/items/quest/Pickaxe';
import { CavesLevel } from '@logic/levels/CavesLevel';
import { Ring } from '@logic/items/rings/Ring';
import { CityLevel } from '@logic/levels/CityLevel';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { PrisonLevel } from '@logic/levels/PrisonLevel';
import { Room } from '@logic/levels/Room';
import { SewerLevel } from '@logic/levels/SewerLevel';
import { answerQuestion } from '@logic/questions';
import { objectOf } from '../core/game';
import { cellAt } from '../core/measure';
import { openScene, place, type Scene, settle } from '../core/scene';
import { chanceThat, observe, sample, walk } from '../core/walk';
import { storedStatistics } from '../levels/statistics';
import { categoryShares } from './drops';
import { field, floorChances, itemId, numberField, round } from './tools';

// 空地上换一种关卡，任务角色的 spawn 只认自己那一区的关卡类。
function useLevel<T extends SewerLevel | PrisonLevel | CityLevel>(scene: Scene, level: T): T {
  Object.assign(level, {
    map: scene.level.map,
    mobs: scene.level.mobs,
    heaps: scene.level.heaps,
    plants: scene.level.plants,
    blobs: scene.level.blobs,
  });
  level.randomRespawnCell = () => cellAt(scene, 3);
  Dungeon.level = level;
  return level;
}

function smallRoom(scene: Scene): Room {
  const room = new Room();
  room.random = () => cellAt(scene, 3);
  return room;
}

/** 执行一次，看第二次取随机数是几选一。任务角色的 spawn 先按层数掷一次，再掷种类。 */
function kindChance<S>(prepare: () => S, run: (scene: S) => void): number {
  const [, draw] = observe(prepare, run).calls;
  const n = draw?.method === 'Int' && draw.args.length === 1 ? draw.args[0] : undefined;
  if (n === undefined) {
    throw new Error('spawn 第二次取随机数不是在选种类。');
  }
  return round(1 / n);
}

// 整局统计里某一项的各种结果。
function inRuns(quest: string): { key: string; chance: number }[] {
  const found = storedStatistics()
    .quests.filter((one) => one.quest === quest)
    .map(({ value, chance }) => ({ key: value, chance }));
  if (found.length === 0) {
    throw new Error(`statistics.txt 里没有 ${quest}。`);
  }
  return found;
}

const typeRows = (quest: string) => inRuns(quest).toSorted((a, b) => b.chance - a.chance);

// 原版 bestWeapon、bestArmor 抽几件，取强化等级最高的。
const CANDIDATES = 4;

/**
 * 几件里取强化等级最高的那件（相同时是先抽到的），它的等级和有没有附魔的概率。各件独立，
 * 所以最高等级是 L 的概率是 F(L)^n - F(L-1)^n，附魔的比例和单件等级为 L 时一样。哪一种装备
 * 和强化等级无关，这里拿一种来试。
 */
function bestOf<T extends { random(): unknown; level(): number }>(
  make: () => T,
  special: (item: T) => boolean,
) {
  const one = walk(
    () => {
      openScene({ depth: 4 });
      return make();
    },
    (item) => {
      item.random();
      return { level: item.level(), special: special(item) };
    },
    { floatCuts: [0.4], maxBranches: 5000 },
  );
  const levels = [...new Set(one.outcomes.map(({ value }) => value.level))].toSorted(
    (a, b) => a - b,
  );
  let below = 0;
  let specialChance = 0;
  const rows = levels.map((level) => {
    const here = chanceThat(one, (value) => value.level === level);
    const chance = (below + here) ** CANDIDATES - below ** CANDIDATES;
    below += here;
    specialChance +=
      (chance / here) * chanceThat(one, (value) => value.level === level && value.special);
    return { key: level, chance: round(chance) };
  });
  return { levels: rows.filter((row) => row.chance > 0), special: round(specialChance) };
}

function ghost() {
  const floors = floorChances([2, 3, 4], (depth) => {
    const scene = openScene({ depth });
    const level = useLevel(scene, new SewerLevel());
    return () => {
      GhostQuest.spawn(level);
    };
  });
  const prepare = () => useLevel(openScene({ depth: 4 }), new SewerLevel());
  const spawn = (level: SewerLevel): void => {
    GhostQuest.spawn(level);
  };
  const questChance = kindChance(prepare, spawn);
  // 每次取最小结果时是玫瑰任务。
  const { value: roseKillsMax } = observe(prepare, (level) => {
    spawn(level);
    return Number(field(GhostQuest, 'left2kill'));
  });
  // 第一次打中要找玫瑰时，任务怪物掉玫瑰的概率。
  const firstRose = walk(
    () => {
      const scene = openScene({ depth: 2 });
      Object.assign(GhostQuest, {
        spawned: true,
        given: true,
        processed: false,
        type: 'ROSE',
        left2kill: roseKillsMax,
        depth: 2,
      });
      return scene;
    },
    (scene) => {
      GhostQuest.processSewersKill(cellAt(scene, 1));
      return scene.level.heaps.get(cellAt(scene, 1)) !== null;
    },
  );
  const weapon = bestOf(
    () => new ShortSword(),
    (item) => item.glowing() !== null,
  );
  const armor = bestOf(
    () => new ClothArmor(),
    (item) => item.glyph !== null,
  );
  return {
    floors,
    questChance,
    roseKillsMax,
    roseFirstChance: round(chanceThat(firstRose, (dropped) => dropped)),
    // 奖励挑选看这一局到那时出过几瓶力量药剂，单独造场面会偏，用整局统计。
    runs: storedStatistics().runs,
    weaponLevels: weapon.levels,
    armorLevels: armor.levels,
    weaponTypes: typeRows('ghostWeapon'),
    armorTypes: typeRows('ghostArmor'),
    enchantedChance: weapon.special,
    inscribedChance: armor.special,
  };
}

// 把前 count 格设成水，看老杖匠还会不会要鱼。
function fishAllowed(count: number): boolean {
  const { value } = observe(
    () => {
      const scene = openScene({ depth: 9 });
      const level = useLevel(scene, new PrisonLevel());
      writableGrid.water.fill(false);
      writableGrid.water.fill(true, 0, count);
      return { level, room: smallRoom(scene) };
    },
    ({ level, room }) => {
      WandmakerQuest.spawn(level, room);
      return WandmakerQuest.type;
    },
    // 最后一种是鱼。
    'max',
  );
  return value === 'FISH';
}

/** 水超过几格就不会要鱼。 */
function fishWaterLimit(): number {
  let count = 0;
  while (fishAllowed(count + 1)) {
    count += 1;
    if (count >= LevelGrid.LENGTH) {
      throw new Error('老杖匠在任何水量下都会要鱼。');
    }
  }
  return count;
}

// 新造一根法杖，交给奖励那段代码同样的两步：random 再升一级。
function wandLevels(): { level: number; chance: number }[] {
  const found = walk(
    () => {
      openScene({ depth: 9 });
      return new WandOfBlink();
    },
    (wand) => {
      wand.random();
      wand.upgrade();
      return wand.level();
    },
    { floatCuts: [0.5, 0.15] },
  );
  return found.outcomes
    .map(({ value, p }) => ({ level: value, chance: round(p) }))
    .toSorted((a, b) => a.level - b.level);
}

function wandmaker() {
  const floors = floorChances([7, 8, 9], (depth) => {
    const scene = openScene({ depth });
    const level = useLevel(scene, new PrisonLevel());
    return () => {
      WandmakerQuest.spawn(level, smallRoom(scene));
    };
  });
  const questChance = kindChance(
    () => {
      const scene = openScene({ depth: 9 });
      return { level: useLevel(scene, new PrisonLevel()), room: smallRoom(scene) };
    },
    ({ level, room }) => {
      WandmakerQuest.spawn(level, room);
    },
  );
  const prison = openScene({ depth: 9 });
  const prisonLevel = useLevel(prison, new PrisonLevel());
  const wands = sample(
    () => {
      WandmakerQuest.reset();
      prisonLevel.mobs.clear();
      Actor.clear();
      return { level: prisonLevel, room: smallRoom(prison) };
    },
    ({ level, room }) => {
      WandmakerQuest.spawn(level, room);
      const { wand1, wand2 } = WandmakerQuest;
      if (wand1 === null || wand2 === null) {
        throw new Error('法杖匠没有准备奖励。');
      }
      return [
        { id: itemId(wand1), level: wand1.level() },
        { id: itemId(wand2), level: wand2.level() },
      ];
    },
    { runs: 2000 },
  );
  const kinds = (slot: number) =>
    [...new Set(wands.outcomes.map(({ value }) => value[slot]?.id ?? ''))].toSorted((a, b) =>
      a.localeCompare(b, 'en'),
    );
  return {
    floors,
    questChance,
    fishWaterLimit: fishWaterLimit(),
    types: typeRows('wandmakerType'),
    battle: kinds(0),
    other: kinds(1),
    levels: wandLevels(),
  };
}

// 在矿脉边上挖一次：花几回合，饱食度少多少。黑金收进背包也花时间。
function mine() {
  const scene = openScene({ depth: 12 });
  const { hero, level } = scene;
  level.set(cellAt(scene, 1), Terrain.WALL_DECO);
  const pickaxe = new Pickaxe();
  pickaxe.collect(hero.belongings.backpack);
  Buff.affect(hero, Hunger);
  const hunger = hero.buff(Hunger);
  if (hunger === null) {
    throw new Error('英雄没有饥饿状态。');
  }
  const time = hero.cooldown();
  const before = numberField(hunger, 'level');
  pickaxe.execute(hero, Pickaxe.AC_MINE);
  settle(scene);
  return { turns: hero.cooldown() - time, hunger: numberField(hunger, 'level') - before };
}

// 把一件任务物品放进背包 count 个，再和角色说话。
function talkWith(
  scene: Scene,
  npc: Imp | Blacksmith,
  items: readonly { item: DarkGold | DwarfToken | Pickaxe; count: number }[],
): void {
  for (const { item, count } of items) {
    item.setQuantity(count);
    item.collect(scene.hero.belongings.backpack);
  }
  scene.questions.length = 0;
  npc.interact();
}

/** 交任务要多少黑金：从一块开始试，直到铁匠认为任务完成。 */
function goldNeeded(): number {
  for (let count = 1; count <= 100; count += 1) {
    const scene = openScene({ depth: 12 });
    const npc = place(new Blacksmith(), cellAt(scene, 1));
    Object.assign(BlacksmithQuest, { given: true, completed: false, alternative: false });
    talkWith(scene, npc, [
      { item: new Pickaxe(), count: 1 },
      { item: new DarkGold(), count },
    ]);
    if (BlacksmithQuest.completed) {
      return count;
    }
  }
  throw new Error('铁匠一直不认为任务完成。');
}

/** 重铸花几回合。 */
function reforgeTurns(): number {
  const { hero } = openScene({ depth: 12 });
  const items = [new ShortSword(), new ShortSword()];
  for (const item of items) {
    item.identify();
    item.collect(hero.belongings.backpack);
  }
  const [first, second] = items;
  if (first === undefined || second === undefined) {
    throw new Error('没有两件物品。');
  }
  const before = hero.cooldown();
  Blacksmith.upgrade(first, second);
  return hero.cooldown() - before;
}

function blacksmith() {
  const floors = floorChances([12, 13, 14], (depth) => {
    openScene({ depth });
    Dungeon.level = Object.assign(new CavesLevel(), { map: Dungeon.level.map });
    return () => {
      BlacksmithQuest.spawn([]);
    };
  });
  const questChance = kindChance(
    () => {
      openScene({ depth: 14 });
      Dungeon.level = Object.assign(new CavesLevel(), { map: Dungeon.level.map });
      return Object.assign(new Room(), { right: 10, bottom: 10, type: RoomType.STANDARD });
    },
    (room) => {
      BlacksmithQuest.spawn([room]);
    },
  );
  return {
    floors,
    questChance,
    gold: goldNeeded(),
    mining: mine(),
    reforgeTurns: reforgeTurns(),
  };
}

// 奖励戒指的等级（随机生成不出的两种戒指另有规则，这里拿精准之戒试）：random 掷出没被诅咒的那些，再由小恶魔统一加几级。lowest 是加完以后最低的一级。
function ringLevels(lowest: number): { level: number; chance: number }[] {
  const found = walk(
    () => {
      openScene({ depth: 19 });
      return new RingOfAccuracy();
    },
    (ring) => {
      ring.random();
      return { level: ring.level(), cursed: ring.cursed };
    },
    { floatCuts: [0.3] },
  );
  const kept = found.outcomes.filter(({ value }) => !value.cursed);
  const total = kept.reduce((sum, { p }) => sum + p, 0);
  const least = Math.min(...kept.map(({ value }) => value.level));
  return kept
    .map(({ value, p }) => ({ level: value.level - least + lowest, chance: round(p / total) }))
    .toSorted((a, b) => a.level - b.level);
}

function impScene(alternative: boolean) {
  const scene = openScene({ depth: 18 });
  const npc = place(new Imp(), cellAt(scene, 1));
  Object.assign(ImpQuest, { alternative, given: true, completed: false });
  return { scene, npc };
}

/** 交任务要几个徽记。 */
function tokensNeeded(alternative: boolean): number {
  for (let count = 1; count <= 100; count += 1) {
    const { scene, npc } = impScene(alternative);
    talkWith(scene, npc, [{ item: new DwarfToken(), count }]);
    const question = scene.questions.at(-1);
    if (question?.kind === 'dialog' && question.options.length > 0) {
      return count;
    }
  }
  throw new Error('小恶魔一直不给奖励。');
}

// 身上有很多徽记时领奖，拿走几个。
function tokensTaken(): number {
  const { scene, npc } = impScene(false);
  const held = 20;
  const ring = categoryShares('RING')[0];
  const reward = objectOf(ring?.id ?? '');
  if (!(reward instanceof Ring)) {
    throw new TypeError('奖励应该是戒指。');
  }
  ImpQuest.reward = reward;
  talkWith(scene, npc, [{ item: new DwarfToken(), count: held }]);
  const question = scene.questions.at(-1);
  if (question === undefined) {
    throw new Error('小恶魔没有问话。');
  }
  answerQuestion(question.id, { option: 0 });
  return held - (scene.hero.belongings.getItem(DwarfToken)?.quantity() ?? 0);
}

function imp() {
  const floors = floorChances([17, 18, 19], (depth) => {
    const scene = openScene({ depth });
    const level = useLevel(scene, new CityLevel());
    return () => {
      ImpQuest.spawn(level);
    };
  });
  const questChance = kindChance(
    () => useLevel(openScene({ depth: 19 }), new CityLevel()),
    (level) => {
      ImpQuest.spawn(level);
    },
  );
  const city = openScene({ depth: 19 });
  const cityLevel = useLevel(city, new CityLevel());
  const rewards = sample(
    () => {
      ImpQuest.reset();
      Generator.reset();
      cityLevel.mobs.clear();
      Actor.clear();
      return cityLevel;
    },
    (level) => {
      ImpQuest.spawn(level);
      const { reward } = ImpQuest;
      if (reward === null) {
        throw new Error('小恶魔没有准备奖励。');
      }
      return { level: reward.level(), cursed: reward.cursed };
    },
  );
  const levels = rewards.outcomes.map(({ value }) => value.level);
  openScene({ depth: 18 });
  return {
    floors,
    questChance,
    golemTokens: tokensNeeded(false),
    monkTokens: tokensNeeded(true),
    tokensTaken: tokensTaken(),
    tokenPrice: new DwarfToken().price(),
    ringLevels: ringLevels(Math.min(...levels)),
    cursed: rewards.outcomes.every(({ value }) => value.cursed),
  };
}

export function collectQuests() {
  return {
    'actors.mobs.npcs.Ghost': ghost(),
    'actors.mobs.npcs.Wandmaker': wandmaker(),
    'actors.mobs.npcs.Blacksmith': blacksmith(),
    'actors.mobs.npcs.Imp': imp(),
  };
}
