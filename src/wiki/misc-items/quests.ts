// 任务和任务物品的取数。
import type { Range } from '../core/types';
import { Buff } from '@logic/actors/buffs/Buff';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Blacksmith, BlacksmithQuest } from '@logic/actors/mobs/npcs/Blacksmith';
import { Imp, ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { DarkGold } from '@logic/items/quest/DarkGold';
import { DwarfToken } from '@logic/items/quest/DwarfToken';
import { Pickaxe } from '@logic/items/quest/Pickaxe';
import { Terrain } from '@logic/levels/Terrain';
import { HeapType } from '@logic/items/HeapType';
import { GhostQuest } from '@logic/actors/mobs/npcs/Ghost';
import type { RegularLevel } from '@logic/levels/RegularLevel';
import { Random } from '@platform/Random';
import { itemOf } from '../core/game';
import { cellAt } from '../core/measure';
import { withRandom } from '../core/random';
import { openScene, place, type Scene, settle } from '../core/scene';
import { carried, healthy, one, need } from './helpers';

// 打开装着尸尘的遗骨、又没有地方出怨灵时扣掉当前生命的比例。
export function curseDamage(): number {
  const scene = openScene();
  healthy(scene, 100);
  // 墙里出不了怨灵。
  const cell = cellAt(scene, 2);
  scene.level.set(cell, Terrain.WALL);
  const heap = scene.level.drop(itemOf('items.quest.CorpseDust'), cell);
  heap.type = HeapType.SKELETON;
  heap.open(scene.hero);
  return (100 - scene.hero.HP) / 100;
}

// 出任务人物时要在关卡里挑一格。场景里的关卡整层可见，挑不出来，这里直接给一格。
function questLevel(scene: Scene): RegularLevel {
  const cell = cellAt(scene, 3);
  Reflect.set(scene.level, 'randomRespawnCell', () => cell);
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion, eslint-js/no-restricted-syntax -- 场景里的关卡有出任务人物用到的那几样。
  return scene.level as unknown as RegularLevel;
}

// 玫瑰任务最多杀几只就一定掉：每次都取到最大的随机数。
export function roseKills(): number {
  let scene = openScene({ depth: 4 });
  do {
    scene = openScene({ depth: 4 });
    Reflect.set(GhostQuest, 'spawned', false);
    GhostQuest.spawn(questLevel(scene));
  } while (Reflect.get(GhostQuest, 'type') !== 'ROSE');
  Reflect.set(GhostQuest, 'given', true);
  const cell = cellAt(scene, 2);
  return withRandom(new Random(() => 1 - 1e-9), () => {
    let kills = 0;
    while (Reflect.get(GhostQuest, 'processed') !== true) {
      GhostQuest.processSewersKill(cell);
      kills += 1;
    }
    return kills;
  });
}

// 固定种子的随机数，让结果每次一样。
function seeded(seed: number): Random {
  let state = seed;
  return new Random(() => {
    state = (state * 48271) % 2147483647;
    return state / 2147483647;
  });
}

// 小恶魔奖励的戒指的强化等级：抽 40 次，取出现过的最低和最高。
export function impRewardLevels(): Range {
  const levels = Array.from({ length: 40 }, (_, i) => {
    // 第 19 层一定出现小恶魔。
    const level = questLevel(openScene({ depth: 19 }));
    Reflect.set(ImpQuest, 'spawned', false);
    withRandom(seeded(i + 1), () => {
      ImpQuest.spawn(level);
    });
    return need(ImpQuest.reward ?? undefined).level();
  });
  return { min: Math.min(...levels), max: Math.max(...levels) };
}

export function pickaxe() {
  const scene = openScene({ depth: 11 });
  const pick = new Pickaxe();
  const hunger = Buff.affect(scene.hero, Hunger);
  carried(scene, pick);
  scene.level.set(cellAt(scene, 1), Terrain.WALL_DECO);
  const before = Number(Reflect.get(hunger, 'level'));
  const time = scene.hero.cooldown();
  pick.execute(scene.hero, 'MINE');
  // 挖完才捡起暗金矿，捡起也花时间。
  settle(scene);
  const mineTurns = scene.hero.cooldown() - time;
  return {
    strength: pick.STR,
    damage: { min: pick.min(), max: pick.max() },
    mineTurns,
    mineHunger: Number(Reflect.get(hunger, 'level')) - before,
  };
}

// 单独一个函数：直接读的话类型检查会认为它还是上面设的 false。
const questDone = (): boolean => BlacksmithQuest.completed;

/** 铁匠收下几块暗金矿才算完成。 */
export function goldWanted(): number {
  for (let count = 1; ; count += 1) {
    const scene = openScene({ depth: 12 });
    BlacksmithQuest.given = true;
    BlacksmithQuest.completed = false;
    BlacksmithQuest.alternative = false;
    carried(scene, new Pickaxe());
    carried(scene, new DarkGold(), count);
    place(new Blacksmith(), cellAt(scene, 1)).interact();
    if (questDone()) {
      return count;
    }
  }
}

/** 小恶魔要几个矮人徽记才给奖励。monks 是让杀武僧的那种任务。 */
export function tokensWanted(monks: boolean): number {
  for (let count = 1; ; count += 1) {
    const scene = openScene({ depth: 17 });
    ImpQuest.given = true;
    ImpQuest.completed = false;
    ImpQuest.alternative = monks;
    carried(scene, new DwarfToken(), count);
    place(new Imp(), cellAt(scene, 1)).interact();
    const question = scene.questions.at(-1);
    if (question?.kind === 'dialog' && question.options.length > 0) {
      return count;
    }
  }
}

export function phantomFish() {
  const scene = openScene();
  carried(scene, itemOf('items.quest.PhantomFish')).execute(scene.hero, 'EAT');
  return { invisibilityTurns: one(scene.hero, 'actors.buffs.Invisibility').turns };
}
