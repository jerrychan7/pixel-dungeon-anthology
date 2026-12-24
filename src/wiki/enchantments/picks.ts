// 幸运附魔和不稳定附魔的取数。幸运附魔的结果取决于武器和目标护甲，用固定种子抽样；不稳定
// 附魔按抽到每种附魔的比例把它们各自的概率加起来。

import { enchantmentChances } from '@content/enchantments';
import { Golem } from '@logic/actors/mobs/Golem';
import { idOfClass } from '@logic/class-ids';
import { Luck } from '@logic/items/weapon/enchantments/Luck';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { WarHammer } from '@logic/items/weapon/melee/WarHammer';
import { putTarget, UPGRADE_LEVELS, upgradeTo } from '../core/measure';
import { openScene } from '../core/scene';
import { chanceThat, sample, walk } from '../core/walk';
import { duel, type EnchantmentKey, rounded, shareOf, strike, triggerChance } from './shared';

export const LUCK_RUNS = 2000;

const UNSTABLE = 'items.weapon.enchantments.Instability';

/** 抽样用的几种场面。第一种也是算不稳定附魔时的前提。 */
export const LUCK_SCENES = [
  { Weapon: ShortSword, Foe: null },
  { Weapon: WarHammer, Foe: null },
  { Weapon: ShortSword, Foe: Golem },
] as const;

/** 拿着这把武器、力量正好够用的英雄打身边的靶子。靶子的护甲照怪物的，一定打得中。 */
export function luckScene({ Weapon, Foe }: (typeof LUCK_SCENES)[number], level: number) {
  const scene = openScene();
  const weapon = upgradeTo(new Weapon(), level).enchantWith(new Luck());
  scene.hero.belongings.weapon = weapon;
  scene.hero.STRValue = weapon.STR;
  const armor = Foe === null ? 0 : new Foe().dr();
  const target = putTarget(scene, 1);
  Object.assign(target, { dr: () => armor, defenseSkill: () => 0 });
  return { scene, weapon, target, armor };
}

// 走完整的一次攻击，扣护甲的办法照规则代码；只数幸运附魔追加的那一份。
function luckRow(kind: (typeof LUCK_SCENES)[number], level: number) {
  const at = luckScene(kind, level);
  const result = sample(
    () => {
      at.target.hits.length = 0;
      at.target.HP = at.target.HT;
      at.weapon.fix();
      return at;
    },
    () => {
      at.scene.hero.attack(at.target);
      return at.target.hits
        .filter(({ source }) => source === Luck.name)
        .reduce((sum, { amount }) => sum + amount, 0);
    },
    { runs: LUCK_RUNS },
  );
  const chance = chanceThat(result, (n) => n > 0);
  const sum = result.outcomes.reduce((total, { value, p }) => total + value * p, 0);
  const extra = chance === 0 ? 0 : Math.round((sum / chance) * 10) / 10;
  return { level, chance: rounded(chance), extra };
}

export function luckScenes() {
  return LUCK_SCENES.map((kind) => {
    // 先布置场面，类的编号表在这时填好。
    const { armor } = luckScene(kind, 0);
    return {
      weapon: idOfClass(kind.Weapon),
      foe: kind.Foe === null ? null : idOfClass(kind.Foe),
      armor,
      levels: UPGRADE_LEVELS.map((level) => luckRow(kind, level)),
    };
  });
}

// 短剑打中时血饮附魔回到血的概率。英雄缺着血；伤害按短剑实际掷出的每一种算。
function leechChance(level: number): number {
  const at = duel(level);
  const result = walk(
    () => {
      at.scene.hero.HT = 100;
      at.scene.hero.HP = 1;
      return at;
    },
    () => strike('items.weapon.enchantments.Leech', at, at.scene.hero.damageRoll()),
  );
  return chanceThat(result, (healed) => healed);
}

export function instability(scenes: ReturnType<typeof luckScenes>) {
  const picks = enchantmentChances
    .filter(({ id }) => id !== UNSTABLE)
    .map(({ id }) => ({ pick: id, share: shareOf(enchantmentChances, id, UNSTABLE) }));
  // 这三种不是只看第一次取数，单独算。
  const chanceOf = (id: EnchantmentKey, level: number): number => {
    if (id === 'items.weapon.enchantments.Luck') {
      return scenes[0]?.levels[level]?.chance ?? 0;
    }
    if (id === 'items.weapon.enchantments.Leech') {
      return leechChance(level);
    }
    return id === 'items.weapon.enchantments.Tempering' ? 1 : triggerChance(id, level);
  };
  const levels = UPGRADE_LEVELS.map((level) => ({
    level,
    chance: rounded(picks.reduce((sum, { pick, share }) => sum + share * chanceOf(pick, level), 0)),
  }));
  return { levels, picks };
}
