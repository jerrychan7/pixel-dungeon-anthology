// 首领和角色的取数。

import type { BuffSource, Drop } from '../core/types';
import { collectBosses } from './bosses';
import { bossDrops, categoryShares, thornsLevel } from './drops';
import { collectOthers } from './others';
import { collectQuests } from './quests';

// 任务角色给的奖励，物品页反查用。
function rewardDrops(quests: ReturnType<typeof collectQuests>): Drop[] {
  const reward = (
    source: string,
    item: string,
    chance: number,
    sampled: boolean,
    key: string | null,
  ): Drop => ({
    source,
    item,
    how: 'reward',
    chance,
    sampled,
    viaCategory: null,
    quantity: null,
    condition: key === null ? null : { draft: 'bosses-characters', key },
  });
  const ghost = quests['actors.mobs.npcs.Ghost'];
  const wandmaker = quests['actors.mobs.npcs.Wandmaker'];
  return [
    ...ghost.weaponTypes.map((one) =>
      reward('actors.mobs.npcs.Ghost', one.key, one.chance, true, 'ghostWeaponCondition'),
    ),
    ...ghost.armorTypes.map((one) =>
      reward('actors.mobs.npcs.Ghost', one.key, one.chance, true, 'ghostArmorCondition'),
    ),
    ...[wandmaker.battle, wandmaker.other].flatMap((kinds) =>
      kinds.map((id) =>
        reward('actors.mobs.npcs.Wandmaker', id, 1 / kinds.length, false, 'wandCondition'),
      ),
    ),
    ...categoryShares('RING').map((one) =>
      reward('actors.mobs.npcs.Imp', one.id, one.chance, false, null),
    ),
    reward('actors.mobs.npcs.Blacksmith', 'items.quest.Pickaxe', 1, false, 'pickaxeCondition'),
  ];
}

// 首领和部件给英雄挂上的状态。
function buffSources(bosses: ReturnType<typeof collectBosses>): BuffSource[] {
  const { special } = bosses;
  const source = (
    buff: string,
    from: string,
    chance: number,
    turns: number | null,
    condition: string | null,
  ): BuffSource => ({
    buff,
    from,
    turns: turns === null ? null : { min: turns, max: turns },
    chance,
    sampled: false,
    condition: condition === null ? null : { draft: 'bosses-characters', key: condition },
    strength: null,
    byLevel: null,
  });
  const goo = special['actors.mobs.Goo'].ooze;
  const fist = special['actors.mobs.Yog.RottingFist'].ooze;
  const undead = special['actors.mobs.King.Undead'].paralysis;
  const dm = special['actors.mobs.DM300'];
  const ooze = 'actors.buffs.Ooze';
  const paralysis = 'actors.buffs.Paralysis';
  return [
    source(ooze, 'actors.mobs.Goo', goo.chance, goo.turns, 'onHit'),
    source(ooze, 'actors.mobs.Yog.RottingFist', fist.chance, fist.turns, 'onHit'),
    source(paralysis, 'actors.mobs.King.Undead', undead.chance, undead.turns, 'onHit'),
    source(paralysis, 'actors.mobs.DM300', dm.rockChance, dm.rockTurns, 'rockCondition'),
  ];
}

export function collect() {
  const bosses = collectBosses();
  const quests = collectQuests();
  return {
    bosses,
    thorns: thornsLevel(),
    characters: { ...quests, ...collectOthers() },
    drops: [...bossDrops(), ...rewardDrops(quests)],
    buffSources: buffSources(bosses),
  };
}
