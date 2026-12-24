// 示例分类的取数：闪电法杖（伤害在 fx 里，要走完整的施放流程）、雕像（数值随层数变）、
// 幸运附魔（触发时重掷 NormalIntRange，分支很多）。

import { itemChances } from '@content/item-chances';
import { Statue } from '@logic/actors/mobs/Statue';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { Luck } from '@logic/items/weapon/enchantments/Luck';
import { WandOfLightning } from '@logic/items/wands/WandOfLightning';
import { castWand, DEPTHS, over, putTarget, UPGRADE_LEVELS, upgradeTo } from '../core/measure';
import { openScene } from '../core/scene';
import type { Drop, Range } from '../core/types';
import { chanceThat, rangeOf, walk, walkOrSample } from '../core/walk';

// 幸运附魔的抽样慢，示例只列三个强化等级。
const LUCK_LEVELS = [0, 1, 10];

function lightning(level: number) {
  const cast = walk(
    () => {
      const scene = openScene();
      return { scene, target: putTarget(scene), wand: upgradeTo(new WandOfLightning(), level) };
    },
    ({ scene, target, wand }) => {
      castWand(scene, wand, target.pos);
      return target.taken();
    },
  );
  return { level, damage: rangeOf(cast) };
}

function statue(depth: number) {
  const scene = openScene({ depth });
  const mob = new Statue();
  // 没发现英雄时闪避值是 0。
  mob.enemySeen = true;
  return { depth, health: mob.HT, defense: mob.defenseSkill(scene.hero), armorMax: mob.dr() };
}

function luck(level: number) {
  // 拿着短剑的英雄和身边的靶子。
  const result = walkOrSample(
    () => {
      const scene = openScene();
      const weapon = upgradeTo(new ShortSword(), level);
      scene.hero.belongings.weapon = weapon;
      return { scene, weapon, target: putTarget(scene, 1) };
    },
    ({ scene, weapon, target }) => {
      const damage = scene.hero.damageRoll();
      new Luck().proc(weapon, scene.hero, target, damage);
      return target.taken();
    },
    // +0 正好走得完；强化以后分支成倍增加，早点改为抽样。
    { maxBranches: 200, runs: 1000 },
  );
  const extra: Range = rangeOf(result);
  return { level, chance: chanceThat(result, (n) => n > 0), extra, sampled: result.sampled };
}

/** 雕像掉它拿的武器：随机的近战武器。 */
function statueDrops(): Drop[] {
  const melee = itemChances.WEAPON.filter(
    ({ id, chance }) => chance > 0 && id.startsWith('items.weapon.melee.'),
  );
  const total = melee.reduce((sum, { chance }) => sum + chance, 0);
  return melee.map(({ id, chance }) => ({
    source: 'actors.mobs.Statue',
    item: id,
    how: 'kill',
    chance: chance / total,
    sampled: false,
    viaCategory: 'WEAPON',
    quantity: null,
    condition: null,
  }));
}

export function collect() {
  return {
    wand: UPGRADE_LEVELS.map(lightning),
    statue: over(DEPTHS, statue).map(({ value }) => value),
    luck: LUCK_LEVELS.map(luck),
    drops: statueDrops(),
  };
}
