// 命中与伤害页的取数：摆好场面调用规则代码，比较改一个条件前后的结果。
// 公式本身写在两份 .md 里，category.test.ts 逐条对照规则代码。

import { Random } from '@platform/Random';
import { Combo } from '@logic/actors/buffs/Combo';
import { Buff } from '@logic/actors/buffs/Buff';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Fury } from '@logic/actors/buffs/Fury';
import { Slow } from '@logic/actors/buffs/Slow';
import { SnipersMark } from '@logic/actors/buffs/SnipersMark';
import { Char } from '@logic/actors/Char';
import type { Hero } from '@logic/actors/hero/Hero';
import { HeroActionMove } from '@logic/actors/hero/HeroAction';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { PlateArmor } from '@logic/items/armor/PlateArmor';
import { RingOfAccuracy } from '@logic/items/rings/RingOfAccuracy';
import { RingOfEvasion } from '@logic/items/rings/RingOfEvasion';
import { RingOfHaste } from '@logic/items/rings/RingOfHaste';
import type { Ring } from '@logic/items/rings/Ring';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { WeaponImbue } from '@logic/items/weapon/Weapon';
import { hitChance } from '../../core/hit-chance';
import { cellAt, putTarget, Target, upgradeTo } from '../../core/measure';
import { withRandom } from '../../core/random';
import { openScene, place, type Scene, type SceneOptions } from '../../core/scene';
import { bounds } from '../../core/walk';

// 基础值调得很大再比较，取整不影响倍率。
const BIG = 1_000_000;

// 闪避值和命中值之比，页面上的命中率表按它列。
const HIT_ROWS = [0.25, 0.5, 1, 2, 4];
// 力量差几点的表列到几。
const SHORTFALLS = [1, 2, 3, 4];

const round = (value: number): number => Math.round(value * 10_000) / 10_000;

/** 每次取 Float 都得到范围的正中间。 */
const middle = new Random(() => 0.5);

class Fighter extends Target {
  attackValue = 0;
  defenseValue = 0;

  override attackSkill(_target: Char | null): number {
    return this.attackValue;
  }

  override defenseSkill(_enemy: Char): number {
    return this.defenseValue;
  }
}

// 两边都取正中间时，还能打中的最大闪避值除以命中值。
function reach(magic: boolean): number {
  openScene();
  const attacker = new Fighter();
  const defender = new Fighter();
  attacker.attackValue = 100;
  let hits = 0;
  defender.defenseValue = 1;
  while (withRandom(middle, () => Char.hit(attacker, defender, magic))) {
    hits = defender.defenseValue;
    defender.defenseValue += 1;
  }
  return hits / attacker.attackValue;
}

interface Stand {
  readonly scene: Scene;
  readonly hero: Hero;
}

function stand(options: SceneOptions = {}): Stand {
  const scene = openScene(options);
  return { scene, hero: scene.hero };
}

function bigHero(options: SceneOptions = {}): Stand {
  const made = stand(options);
  Reflect.set(made.hero, 'attackSkillValue', BIG);
  Reflect.set(made.hero, 'defenseSkillValue', BIG);
  return made;
}

function wear(hero: Hero, ring: Ring): void {
  hero.belongings.ring1 = upgradeTo(ring, 1);
  hero.belongings.ring1.activate(hero);
}

function sword(hero: Hero, shortfall: number): ShortSword {
  const weapon = new ShortSword();
  hero.belongings.weapon = weapon;
  hero.STRValue = weapon.STR - shortfall;
  return weapon;
}

function armor(hero: Hero, shortfall: number): PlateArmor {
  const worn = new PlateArmor();
  hero.belongings.armor = worn;
  hero.STRValue = worn.STR - shortfall;
  return worn;
}

// 走一格花几回合。
function stepTime(hero: Hero): number {
  return 1 / hero.speed();
}

// 让英雄花掉 time，实际过去几回合。
function spent(hero: Hero, time: number): number {
  const before = hero.cooldown();
  hero.spend(time);
  return hero.cooldown() - before;
}

function shortfall(points: number) {
  const fit = bigHero();
  sword(fit.hero, 0);
  const fitAccuracy = fit.hero.attackSkill(fit.hero);
  const fitDelay = fit.hero.attackDelay();

  const weak = bigHero();
  sword(weak.hero, points);
  const accuracy = weak.hero.attackSkill(weak.hero) / fitAccuracy;
  const delay = weak.hero.attackDelay() / fitDelay;

  const dressed = bigHero();
  armor(dressed.hero, 0);
  const fitDefense = dressed.hero.defenseSkill(dressed.hero);
  const fitStep = stepTime(dressed.hero);
  armor(dressed.hero, points);
  return {
    points,
    accuracy: round(accuracy),
    delay: round(delay),
    evasion: round(dressed.hero.defenseSkill(dressed.hero) / fitDefense),
    step: round(stepTime(dressed.hero) / fitStep),
  };
}

// 投掷飞镖时，命中和速度开始不再受罚所需的力量，减去飞镖写的力量要求。
function thrownStrength(heroClass: HeroClass, factor: 'acuracyFactor' | 'speedFactor'): number {
  const { hero } = stand({ heroClass });
  const dart = new Dart();
  const at = (strength: number): number => {
    hero.STRValue = strength;
    return dart[factor](hero);
  };
  const full = at(BIG);
  let strength = 0;
  while (at(strength) !== full) {
    strength += 1;
  }
  return strength - dart.STR;
}

function imbued(imbue: WeaponImbue) {
  const { hero } = stand();
  const weapon = sword(hero, 0);
  const accuracy = weapon.acuracyFactor(hero);
  const delay = weapon.speedFactor(hero);
  weapon.imbue = imbue;
  return {
    accuracy: round(weapon.acuracyFactor(hero) / accuracy),
    delay: round(weapon.speedFactor(hero) / delay),
  };
}

function unarmed(strength: number) {
  return bounds(
    () => {
      const made = stand();
      made.hero.STRValue = strength;
      return made;
    },
    ({ hero }) => hero.damageRoll(),
  );
}

// 空手伤害固定是最小值的最大力量。
function unarmedThreshold(): number {
  let strength = 1;
  while (unarmed(strength + 1).max === unarmed(strength).max) {
    strength += 1;
  }
  return strength;
}

function heroNumbers() {
  const first = stand();
  const base = {
    accuracy: first.hero.attackSkill(first.hero),
    evasion: first.hero.defenseSkill(first.hero),
  };
  const second = stand({ heroLevel: 2 });
  const perLevel = {
    accuracy: second.hero.attackSkill(second.hero) - base.accuracy,
    evasion: second.hero.defenseSkill(second.hero) - base.evasion,
  };
  return { base, perLevel };
}

function ringFactors() {
  const accurate = bigHero();
  wear(accurate.hero, new RingOfAccuracy());
  const evasive = bigHero();
  wear(evasive.hero, new RingOfEvasion());
  const hasty = stand();
  wear(hasty.hero, new RingOfHaste());
  const paralysed = bigHero();
  paralysed.hero.paralysed = true;
  return {
    accuracy: round(accurate.hero.attackSkill(accurate.hero) / BIG),
    evasion: round(evasive.hero.defenseSkill(evasive.hero) / BIG),
    haste: round(10 / spent(hasty.hero, 10)),
    paralysedEvasion: round(paralysed.hero.defenseSkill(paralysed.hero) / BIG),
  };
}

function adjacentThrow(): number {
  const { scene, hero } = bigHero();
  hero.rangedWeapon = new Dart();
  hero.STRValue = BIG;
  const far = putTarget(scene, 2);
  const near = putTarget(scene, 1);
  return round(hero.attackSkill(near) / hero.attackSkill(far));
}

function fury() {
  const roll = (furious: boolean): number =>
    bounds(
      () => {
        const made = stand();
        made.hero.STRValue = 29;
        if (furious) {
          Buff.affect(made.hero, Fury);
        }
        return made;
      },
      ({ hero }) => hero.damageRoll(),
    ).max;
  return { factor: round(roll(true) / roll(false)), health: Fury.LEVEL };
}

function armorNumbers() {
  openScene();
  const plain = new PlateArmor().DR();
  const upgraded = upgradeTo(new PlateArmor(), 1).DR();
  const inscribed = new PlateArmor().inscribe().DR();
  const { tier } = new PlateArmor();
  return {
    perTier: plain / tier,
    perLevel: (upgraded - plain) / tier,
    glyph: (inscribed - plain) / tier,
  };
}

function assassin(damage: number) {
  return bounds(
    () => {
      const made = stand();
      made.hero.subClass = HeroSubClass.ASSASSIN;
      return { ...made, target: putTarget(made.scene, 1) };
    },
    ({ hero, target }) => target.defenseProc(hero, damage) - damage,
  );
}

function berserker(neighbours: number): number {
  const { scene, hero } = stand();
  hero.subClass = HeroSubClass.BERSERKER;
  for (let i = 0; i < neighbours; i += 1) {
    place(new Target(), cellAt(scene, i - 1, 1));
  }
  return hero.attackDelay();
}

function sniperMark(): number {
  const { scene, hero } = stand({ heroClass: HeroClass.HUNTRESS });
  const target = putTarget(scene);
  const dart = new Dart();
  hero.STRValue = BIG;
  const delay = (): number => {
    const found: unknown = Reflect.get(dart, 'throwDelay');
    if (typeof found !== 'function') {
      throw new TypeError('投掷武器没有 throwDelay。');
    }
    const value: unknown = Reflect.apply(found, dart, [hero, target]);
    return Number(value);
  };
  const plain = delay();
  Buff.affect(hero, SnipersMark).object = target.id();
  return round(delay() / plain);
}

// 连击从第几下开始加伤害，那一下加百分之多少，往后每下多加多少。
function combo() {
  const { scene, hero } = stand();
  const target = putTarget(scene, 1);
  const buff = Buff.affect(hero, Combo);
  let from = 1;
  let extra = buff.hit(target, BIG);
  while (extra === 0) {
    from += 1;
    extra = buff.hit(target, BIG);
  }
  return {
    from,
    first: round(extra / BIG),
    step: round((buff.hit(target, BIG) - extra) / BIG),
  };
}

function freerunner() {
  const { hero } = bigHero({ heroClass: HeroClass.ROGUE });
  hero.live();
  const still = hero.defenseSkill(hero);
  const walk = stepTime(hero);
  hero.subClass = HeroSubClass.FREERUNNER;
  hero.curAction = new HeroActionMove(0);
  return {
    evasion: round(hero.defenseSkill(hero) / still),
    speed: round(walk / stepTime(hero)),
  };
}

function roguePerPoint(): number {
  const { hero } = stand({ heroClass: HeroClass.ROGUE });
  armor(hero, 0);
  const fit = hero.defenseSkill(hero);
  armor(hero, -1);
  return hero.defenseSkill(hero) - fit;
}

function cripple(): number {
  const { hero } = stand();
  const walk = stepTime(hero);
  Buff.affect(hero, Cripple, Cripple.DURATION);
  return round(stepTime(hero) / walk);
}

// 减速剩 turns 回合时，花时间要乘几。
function slow(turns: number): number {
  const { hero } = stand();
  Buff.affect(hero, Slow, turns);
  return round(spent(hero, 1));
}

export function collect() {
  const slowTurns = 10;
  const none = berserker(0);
  return {
    hit: HIT_ROWS.map((ratio) => ({
      ratio,
      normal: hitChance(1, ratio),
      magic: hitChance(1, ratio, true),
    })),
    magicFactor: round(reach(true) / reach(false)),
    ...heroNumbers(),
    rings: ringFactors(),
    adjacentThrow: adjacentThrow(),
    shortfalls: SHORTFALLS.map(shortfall),
    throwing: {
      warriorAccuracy: thrownStrength(HeroClass.WARRIOR, 'acuracyFactor'),
      huntressAccuracy: -thrownStrength(HeroClass.HUNTRESS, 'acuracyFactor'),
    },
    accurate: imbued(WeaponImbue.ACCURACY),
    speedy: imbued(WeaponImbue.SPEED),
    unarmed: {
      threshold: unarmedThreshold(),
      weak: unarmed(10),
      strong: { strength: 15, ...unarmed(15) },
    },
    fury: fury(),
    armor: armorNumbers(),
    assassin: { damage: 10, ...assassin(10), small: assassin(1).max },
    berserker: {
      // 身边有几个角色起才加快。
      from: [1, 2, 3].find((count) => berserker(count) !== none) ?? 0,
      perNeighbour: round((1 - berserker(2) / none) / 2),
    },
    sniperMark: sniperMark(),
    combo: combo(),
    freerunner: freerunner(),
    roguePerPoint: roguePerPoint(),
    cripple: cripple(),
    slow: { turns: slowTurns, factor: slow(slowTurns) },
  };
}
