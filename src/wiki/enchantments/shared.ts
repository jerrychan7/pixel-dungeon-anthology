// 附魔和刻印两边取数都用的部分。

import { enchantmentChances } from '@content/enchantments';
import { glyphChances } from '@content/glyphs';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Burning } from '@logic/actors/buffs/Burning';
import { Charm } from '@logic/actors/buffs/Charm';
import { Frost } from '@logic/actors/buffs/Frost';
import { Paralysis as ParalysisBuff } from '@logic/actors/buffs/Paralysis';
import { Terror } from '@logic/actors/buffs/Terror';
import { Char } from '@logic/actors/Char';
import { Poison as PoisonBuff } from '@logic/actors/buffs/Poison';
import { Slow } from '@logic/actors/buffs/Slow';
import { Luck } from '@logic/items/weapon/enchantments/Luck';
import { Electricity } from '@logic/levels/traps/LightningTrap';
import { Glyph } from '@logic/items/armor/Armor';
import { Death } from '@logic/items/weapon/enchantments/Death';
import { Fire } from '@logic/items/weapon/enchantments/Fire';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { Enchantment } from '@logic/items/weapon/Weapon';
import { ANCHORS } from '../core/anchors';
import { objectOf } from '../core/game';
import { putTarget, type Target, upgradeTo } from '../core/measure';
import { openScene, type Scene } from '../core/scene';
import type { EntryId, Range } from '../core/types';
import { ChoiceRandom, withRandom } from '../core/random';
import { observe } from '../core/walk';

/** 交给刻印的伤害，以及电击、电势两处例子里这一击的伤害。 */
export const HIT = 20;

/** 生命上限取得很大，而且能被 6 到 16 的每个整数整除，按比例的数值不受取整影响。 */
export const BIG_HEALTH = 720_720;

/** 抽样得到的概率只留四位小数。 */
export const rounded = (p: number): number => Math.round(p * 10_000) / 10_000;

export type EnchantmentKey = (typeof enchantmentChances)[number]['id'];

export type GlyphKey = (typeof glyphChances)[number]['id'];

export interface Glow {
  /** 六位十六进制颜色。 */
  readonly color: string;
  readonly period: number;
}

export function glowOf(made: object): Glow {
  if (!(made instanceof Enchantment) && !(made instanceof Glyph)) {
    throw new TypeError('不是附魔，也不是刻印。');
  }
  const { color, period } = made.glowing();
  return { color: color.toString(16).padStart(6, '0'), period };
}

export function shareOf(
  list: readonly { id: string; chance: number }[],
  id: string,
  without = '',
): number {
  const rest = list.filter((one) => one.id !== without);
  const total = rest.reduce((sum, { chance }) => sum + chance, 0);
  return (rest.find((one) => one.id === id)?.chance ?? 0) / total;
}

/**
 * 触发与否只由 proc 里第一次 Int(n) 决定，这些附魔和刻印都是这样。依次让它返回指定的数，看有没有
 * 触发，得到触发的那一段有多长。n 小时逐个试；n 大时触发的是大于某个界限的数，对分找界限。
 * 和整个走一遍分支比，少执行很多次；测试里用固定种子真的调用很多次来核对。
 */
export function firstDrawChance<S>(prepare: () => S, act: (scene: S) => boolean): number {
  const n = observe(prepare, act, 'max').calls.find(({ method }) => method === 'Int')?.args[0];
  if (n === undefined) {
    throw new Error('没有取 Int。');
  }
  const hit = (k: number): boolean => {
    let first = true;
    const random = new ChoiceRandom((weights) => {
      if (first) {
        first = false;
        return k;
      }
      return weights.length - 1;
    });
    const scene = prepare();
    return withRandom(random, () => act(scene));
  };
  if (n <= 8) {
    return Array.from({ length: n }, (_, k) => k).filter(hit).length / n;
  }
  let low = 0;
  let high = n;
  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (hit(middle)) {
      high = middle;
    } else {
      low = middle + 1;
    }
  }
  return (n - low) / n;
}

export function enchantment(id: EnchantmentKey): Enchantment {
  const made = objectOf(id);
  if (!(made instanceof Enchantment)) {
    throw new TypeError(`${id} 不是附魔。`);
  }
  return made;
}

export interface Duel {
  readonly scene: Scene;
  readonly weapon: ShortSword;
  readonly target: Target;
}

/** 拿着短剑的英雄和身边的靶子。 */
export function duel(level: number): Duel {
  const scene = openScene();
  const weapon = upgradeTo(new ShortSword(), level);
  scene.hero.belongings.weapon = weapon;
  // 力量正好够用，伤害里没有多出力量的那一份。
  scene.hero.STRValue = weapon.STR;
  return { scene, weapon, target: putTarget(scene, 1) };
}

export const strike = (
  id: EnchantmentKey,
  { scene, weapon, target }: Duel,
  damage: number,
): boolean => enchantment(id).proc(weapon, scene.hero, target, damage);

// 附魔触发与否和场面无关，一个场面用到底。
export function triggerChance(id: EnchantmentKey, level: number): number {
  const at = duel(level);
  return firstDrawChance(
    () => at,
    () => strike(id, at, HIT),
  );
}

export const FOES: readonly EntryId[] = Object.entries(ANCHORS)
  .filter(([, [page]]) => page === 'monsters' || page === 'bosses')
  .map(([id]) => id);

/**
 * 对别人造成效果时用到的类。测试里真的调用很多次，核对这张表和实际的伤害来源、状态一致。
 * 效果靠这些类起作用：伤害按来源的类查抗性和免疫，状态按状态的类查免疫。
 */
export const EFFECTS: Partial<Record<EnchantmentKey | GlyphKey, readonly unknown[]>> = {
  'items.weapon.enchantments.Fire': [Fire, Burning],
  'items.weapon.enchantments.Poison': [PoisonBuff],
  'items.weapon.enchantments.Death': [Death],
  'items.weapon.enchantments.Paralysis': [ParalysisBuff],
  'items.weapon.enchantments.Horror': [Terror],
  'items.weapon.enchantments.Slowness': [Slow],
  'items.weapon.enchantments.Shock': [Electricity],
  'items.weapon.enchantments.Luck': [Luck],
  'items.armor.glyphs.Potential': [Electricity],
  'items.armor.glyphs.Affection': [Charm],
  'items.armor.glyphs.AntiEntropy': [Frost],
  'items.armor.glyphs.Stench': [ToxicGas],
};

export function against(id: EnchantmentKey | GlyphKey) {
  const effects = EFFECTS[id] ?? [];
  openScene();
  const immune: EntryId[] = [];
  const partly: EntryId[] = [];
  for (const foe of effects.length === 0 ? [] : FOES) {
    const mob = objectOf(foe);
    if (!(mob instanceof Char)) {
      throw new TypeError(`${foe} 不是角色。`);
    }
    const none = mob.immunities();
    const half = mob.resistances();
    if (effects.every((effect) => none.has(effect))) {
      immune.push(foe);
    } else if (effects.some((effect) => none.has(effect) || half.has(effect))) {
      partly.push(foe);
    }
  }
  return { immune, partly };
}

export const exactly = (turns: number): Range => ({ min: turns, max: turns });
