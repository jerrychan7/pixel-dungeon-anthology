// 打法页句子里要填的数。首领和任务的数沿用首领与角色分类的取数，别的现读规则代码。

import { Hunger } from '@logic/actors/buffs/Hunger';
import { Regeneration } from '@logic/actors/buffs/Regeneration';
import { GasesImmunity } from '@logic/actors/buffs/GasesImmunity';
import { Goo } from '@logic/actors/mobs/Goo';
import { Weapon } from '@logic/items/weapon/Weapon';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { Death } from '@logic/items/weapon/enchantments/Death';
import { Food } from '@logic/items/food/Food';
import { CavesLevel } from '@logic/levels/CavesLevel';
import { HallsBossLevel } from '@logic/levels/HallsBossLevel';
import { HallsLevel } from '@logic/levels/HallsLevel';
import { Generator } from '@logic/items/Generator';
import { GameScene } from '@logic/GameScene';
import { DungeonSetup } from '@logic/DungeonSetup';
import { collectBosses } from '../bosses-characters/bosses';
import { collectQuests } from '../bosses-characters/quests';
import { cellAt } from '../core/measure';
import { seededRandom, withRandom } from '../core/random';
import { openScene, place } from '../core/scene';

/** 蓄力中的软泥怪打得到几格远。 */
function gooReach(): number {
  const scene = openScene({ depth: 5 });
  const goo = place(new Goo(), cellAt(scene, 0, 0) + 1);
  Reflect.set(goo, 'pumpedUp', true);
  let reach = 1;
  for (let distance = 1; distance <= 6; distance += 1) {
    scene.hero.pos = goo.pos + distance;
    if (goo.canAttack(scene.hero)) {
      reach = distance;
    }
  }
  return reach;
}

/** 恢复一点生命隔几回合。 */
function regenTurns(): number {
  const { hero } = openScene();
  const buff = new Regeneration();
  buff.attachTo(hero);
  const before = buff.cooldown();
  buff.act();
  return buff.cooldown() - before;
}

/** 吃一份口粮顶几回合。 */
function foodTurns(energy: number): number {
  const { hero } = openScene();
  const buff = new Hunger();
  buff.attachTo(hero);
  const before = buff.cooldown();
  buff.act();
  const grown: unknown = Reflect.get(buff, 'level');
  if (typeof grown !== 'number' || grown <= 0) {
    throw new TypeError('读不到饥饿值的增长。');
  }
  return Math.floor((energy * (buff.cooldown() - before)) / grown);
}

/** 恶魔大厅普通层的层数。每层生成一支火把的就是这几层。 */
function hallsFloors(): number[] {
  return [21, 22, 23, 24, 25, 26].filter((depth) => {
    openScene({ depth: depth - 1 });
    // 画面开着时，放物品会去读当前层，生成期间还没有当前层。
    GameScene.isOpen = false;
    Generator.reset();
    return withRandom(seededRandom(depth), () => DungeonSetup.newLevel()) instanceof HallsLevel;
  });
}

/** 打法页的表里列的状态和气体。 */
export const EFFECTS = [
  'actors.buffs.Paralysis',
  'actors.buffs.Terror',
  'actors.buffs.Sleep',
  'actors.buffs.Poison',
  'actors.buffs.Burning',
  'actors.blobs.ToxicGas',
] as const;

const TABLE_BOSSES = [
  'actors.mobs.Goo',
  'actors.mobs.Tengu',
  'actors.mobs.DM300',
  'actors.mobs.King',
  'actors.mobs.Yog',
  'actors.mobs.Yog.RottingFist',
  'actors.mobs.Yog.BurningFist',
] as const;

/** 附魔武器最高几级时再升级一定不丢附魔。 */
function safeEnchantLevel(): number {
  openScene();
  return withRandom(seededRandom(1), () => {
    for (let level = 0; level < 10; level += 1) {
      for (let i = 0; i < 200; i += 1) {
        const weapon: Weapon = new ShortSword().upgradeBy(level);
        weapon.enchantWith(new Death());
        weapon.upgradeWithEnchantment(false);
        if (!weapon.isEnchanted()) {
          return level - 1;
        }
      }
    }
    throw new Error('附魔一直没丢。');
  });
}

export function collect() {
  const { special, stats } = collectBosses();
  const quests = collectQuests();
  const floors = (quest: { floors: readonly { depth: number }[] }) => ({
    min: Math.min(...quest.floors.map((one) => one.depth)),
    max: Math.max(...quest.floors.map((one) => one.depth)),
  });
  openScene();
  const food: unknown = Reflect.get(new Food(), 'energy');
  if (typeof food !== 'number') {
    throw new TypeError('Food.energy 不是数。');
  }
  const reach = gooReach();
  openScene({ depth: 11 });
  const cavesView = new CavesLevel().viewDistance;
  // 恶魔大厅最靠下的普通层和首领层。
  openScene({ depth: 24 });
  const hallsMin = new HallsLevel().viewDistance;
  openScene({ depth: 25 });
  const hallsBoss = new HallsBossLevel().viewDistance;
  const regen = regenTurns();
  const turns = foodTurns(food);
  const works = TABLE_BOSSES.map((id) => ({
    id,
    immune: EFFECTS.filter((effect) => stats[id].immune.includes(effect)),
    resists: EFFECTS.filter((effect) => stats[id].resists.includes(effect)),
  }));
  const ghost = quests['actors.mobs.npcs.Ghost'];
  const blacksmith = quests['actors.mobs.npcs.Blacksmith'];
  const imp = quests['actors.mobs.npcs.Imp'];
  return {
    regen,
    foodTurns: turns,
    foodHeals: Math.floor(turns / regen),
    hallsMin,
    hallsBoss,
    torchFloors: hallsFloors(),
    purityTurns: GasesImmunity.DURATION,
    works,
    food,
    hungry: Hunger.HUNGRY,
    starving: Hunger.STARVING,
    enchantLose: safeEnchantLevel() + 1,
    cavesView,
    goo: {
      healing: special['actors.mobs.Goo'].healing,
      pumpTurns: special['actors.mobs.Goo'].pumpTurns,
      reach,
      away: reach + 1,
    },
    tenguAttacks: special['actors.mobs.Tengu'].attacksBeforeJump,
    ghost: { floors: floors(ghost), kills: ghost.roseKillsMax },
    wandmaker: { floors: floors(quests['actors.mobs.npcs.Wandmaker']) },
    blacksmith: { floors: floors(blacksmith), gold: blacksmith.gold },
    imp: { floors: floors(imp), golem: imp.golemTokens, monk: imp.monkTokens },
  };
}

export type Tactics = ReturnType<typeof collect>;
