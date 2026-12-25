// 打法页句子里要填的数。首领和任务的数沿用首领与角色分类的取数，别的现读规则代码。

import { Hunger } from '@logic/actors/buffs/Hunger';
import { Regeneration } from '@logic/actors/buffs/Regeneration';
import { Goo } from '@logic/actors/mobs/Goo';
import { Weapon } from '@logic/items/weapon/Weapon';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { Death } from '@logic/items/weapon/enchantments/Death';
import { Food } from '@logic/items/food/Food';
import { CavesLevel } from '@logic/levels/CavesLevel';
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
  const { special } = collectBosses();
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
  const ghost = quests['actors.mobs.npcs.Ghost'];
  const blacksmith = quests['actors.mobs.npcs.Blacksmith'];
  const imp = quests['actors.mobs.npcs.Imp'];
  return {
    regen: regenTurns(),
    food,
    hungry: Hunger.HUNGRY,
    starving: Hunger.STARVING,
    enchantSafe: safeEnchantLevel(),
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
