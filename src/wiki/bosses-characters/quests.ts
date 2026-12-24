// 任务角色：出现在哪一层、要什么、给什么。

import { GhostQuest } from '@logic/actors/mobs/npcs/Ghost';
import { Blacksmith, BlacksmithQuest } from '@logic/actors/mobs/npcs/Blacksmith';
import { Imp, ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { WandmakerQuest } from '@logic/actors/mobs/npcs/Wandmaker';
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
import { openScene, place, type Scene } from '../core/scene';
import { sample, walk } from '../core/walk';
import { categoryShares } from './drops';
import { field, floorChances, itemId, round } from './tools';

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

function ghost() {
  const floors = floorChances([2, 3, 4], (depth) => {
    const scene = openScene({ depth });
    const level = useLevel(scene, new SewerLevel());
    return () => {
      GhostQuest.spawn(level);
    };
  });
  // 奖励在出现时就定好了。抽样看它是什么。
  // 抽样的几千次共用一个场面，每次只把任务和物品权重清回初始状态。
  const sewer = openScene({ depth: 4 });
  const sewerLevel = useLevel(sewer, new SewerLevel());
  const rewards = sample(
    () => {
      GhostQuest.reset();
      Generator.reset();
      sewerLevel.mobs.clear();
      Actor.clear();
      return sewerLevel;
    },
    (level) => {
      GhostQuest.spawn(level);
      const { weapon, armor } = GhostQuest;
      if (weapon === null || armor === null) {
        throw new Error('幽灵没有准备奖励。');
      }
      const type = String(field(GhostQuest, 'type'));
      return {
        type,
        kills: type === 'ROSE' ? Number(field(GhostQuest, 'left2kill')) : 0,
        weapon: itemId(weapon),
        weaponLevel: weapon.level(),
        enchanted: weapon.glowing() !== null,
        armor: itemId(armor),
        armorLevel: armor.level(),
        inscribed: armor.glyph !== null,
      };
    },
    { runs: 2000 },
  );
  type Reward = (typeof rewards.outcomes)[number]['value'];
  const shares = <K>(of: (reward: Reward) => K): { key: K; chance: number }[] => {
    const found = new Map<K, number>();
    for (const { value, p } of rewards.outcomes) {
      found.set(of(value), (found.get(of(value)) ?? 0) + p);
    }
    return [...found].map(([key, chance]) => ({ key, chance: round(chance) }));
  };
  // 第一次打中要找玫瑰时，任务怪物掉玫瑰的概率。
  const firstRose = walk(
    () => {
      const scene = openScene({ depth: 2 });
      Object.assign(GhostQuest, {
        spawned: true,
        given: true,
        processed: false,
        type: 'ROSE',
        left2kill: Math.max(...rewards.outcomes.map(({ value }) => value.kills)),
        depth: 2,
      });
      return scene;
    },
    (scene) => {
      GhostQuest.processSewersKill(cellAt(scene, 1));
      return scene.level.heaps.get(cellAt(scene, 1)) !== null;
    },
  );
  return {
    floors,
    quests: shares((r) => r.type),
    roseKillsMax: Math.max(...rewards.outcomes.map(({ value }) => value.kills)),
    roseFirstChance: round(
      firstRose.outcomes.reduce((sum, { value, p }) => (value ? sum + p : sum), 0),
    ),
    weaponLevels: shares((r) => r.weaponLevel).toSorted((a, b) => a.key - b.key),
    armorLevels: shares((r) => r.armorLevel).toSorted((a, b) => a.key - b.key),
    weaponTypes: shares((r) => r.weapon).toSorted((a, b) => b.chance - a.chance),
    armorTypes: shares((r) => r.armor).toSorted((a, b) => b.chance - a.chance),
    enchantedChance: round(shares((r) => r.enchanted).find((s) => s.key)?.chance ?? 0),
    inscribedChance: round(shares((r) => r.inscribed).find((s) => s.key)?.chance ?? 0),
  };
}

function wandmaker() {
  const floors = floorChances([7, 8, 9], (depth) => {
    const scene = openScene({ depth });
    const level = useLevel(scene, new PrisonLevel());
    return () => {
      WandmakerQuest.spawn(level, smallRoom(scene));
    };
  });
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
  const levels = wands.outcomes.flatMap(({ value }) => value.map(({ level }) => level));
  return {
    floors,
    battle: kinds(0),
    other: kinds(1),
    level: { min: Math.min(...levels), max: Math.max(...levels) },
  };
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
  return { floors, gold: goldNeeded(), reforgeTurns: reforgeTurns() };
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
    golemTokens: tokensNeeded(false),
    monkTokens: tokensNeeded(true),
    tokensTaken: tokensTaken(),
    tokenPrice: new DwarfToken().price(),
    ringLevel: { min: Math.min(...levels), max: Math.max(...levels) },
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
