// 状态页的取数：每个状态的数值都靠摆场面试出来。来源的时长由各分类交出，这里不重复。

import type { Char } from '@logic/actors/Char';
import { Marked } from '@logic/actors/blobs/SacrificialFire';
import { WaterOfHealth } from '@logic/actors/blobs/WaterOfHealth';
import { ChargrilledMeat } from '@logic/items/food/ChargrilledMeat';
import { Food } from '@logic/items/food/Food';
import { MysteryMeat } from '@logic/items/food/MysteryMeat';
import { OverpricedRation } from '@logic/items/food/OverpricedRation';
import { Pasty } from '@logic/items/food/Pasty';
import type { Hero } from '@logic/actors/hero/Hero';
import { Barkskin } from '@logic/actors/buffs/Barkskin';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Buff } from '@logic/actors/buffs/Buff';
import { Burning } from '@logic/actors/buffs/Burning';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Disguise } from '@logic/actors/buffs/Disguise';
import { Fury } from '@logic/actors/buffs/Fury';
import { GasesImmunity } from '@logic/actors/buffs/GasesImmunity';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Light } from '@logic/actors/buffs/Light';
import { Ooze } from '@logic/actors/buffs/Ooze';
import { Paralysis } from '@logic/actors/buffs/Paralysis';
import { Poison } from '@logic/actors/buffs/Poison';
import { Shadows } from '@logic/actors/buffs/Shadows';
import { Slow } from '@logic/actors/buffs/Slow';
import { SnipersMark } from '@logic/actors/buffs/SnipersMark';
import { Terror } from '@logic/actors/buffs/Terror';
import { Weakness } from '@logic/actors/buffs/Weakness';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { classOfId, idOfClass } from '@logic/class-ids';
import { FrozenCarpaccio } from '@logic/items/food/FrozenCarpaccio';
import { DeferedDamage } from '@logic/items/armor/glyphs/Viscosity';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { RingOfElements } from '@logic/items/rings/RingOfElements';
import { ScrollOfRemoveCurse } from '@logic/items/scrolls/ScrollOfRemoveCurse';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { Earthroot, EarthrootArmor } from '@logic/plants/Earthroot';
import { SungrassHealth } from '@logic/plants/Sungrass';
import { ANCHORS } from '../core/anchors';
import { objectOf } from '../core/game';
import { putTarget, Target, UPGRADE_LEVELS, upgradeTo, cellAt } from '../core/measure';
import { openScene, place, type Scene } from '../core/scene';
import type { EntryId, Range } from '../core/types';
import { bounds, chanceThat, walk } from '../core/walk';
import { ownSources } from './sources';

const round = (value: number): number => Math.round(value * 10000) / 10000;

export const BUFF_IDS: readonly EntryId[] = Object.entries(ANCHORS)
  .filter(([, [page]]) => page === 'effects')
  .map(([id]) => id);

function buffClass(id: EntryId): new () => Buff {
  const cl: unknown = classOfId(id);
  if (typeof cl !== 'function' || !(cl.prototype instanceof Buff)) {
    throw new TypeError(`${id} 不是状态。`);
  }
  // 上面查过是 Buff 的子类，锚点表里的状态都有无参构造函数。
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  return cl as new () => Buff;
}

/** 让状态行动一次，返回过了几回合。 */
function tick(buff: Buff): number {
  const before = buff.cooldown();
  buff.act();
  return round(buff.cooldown() - before);
}

/** 只记下受到的伤害、不扣血的靶子，生命比例保持不变。 */
class Dummy extends Target {
  override damage(amount: number, source: object): void {
    this.hits.push({ amount, source: source.constructor.name });
  }
}

function ringAt(level: number) {
  const wear = (): Scene => {
    const scene = openScene();
    const ring = upgradeTo(new RingOfElements(), level);
    scene.hero.belongings.ring1 = ring;
    ring.activate(scene.hero);
    return scene;
  };
  const duration = round(Buff.durationFactor(wear().hero));
  const resisted = walk(wear, ({ hero }) => hero.resistances().size > 0);
  return { level, duration, resist: round(chanceThat(resisted, (yes) => yes)) };
}

/** 免疫这种状态的怪物和角色。 */
function immuneTo(id: EntryId): EntryId[] {
  const cl = buffClass(id);
  openScene();
  return Object.entries(ANCHORS)
    .filter(([, [page]]) => page === 'monsters' || page === 'bosses' || page === 'characters')
    .map(([who]) => who)
    .filter((who) => {
      const made = objectOf(who);
      const immunities: unknown = Reflect.get(made, 'immunities');
      if (typeof immunities !== 'function') {
        return false;
      }
      const set: unknown = Reflect.apply(immunities, made, []);
      return set instanceof Set && set.has(cl);
    });
}

function withBuff(id: EntryId): Scene {
  const scene = openScene();
  scene.hero.HP = 1;
  // 吃东西要用到英雄开局就有的饥饿状态。
  scene.hero.live();
  Buff.affect(scene.hero, buffClass(id));
  return scene;
}

/** 用一次之后能把状态去掉的东西，和每次去掉的概率。 */
function curesOf(id: EntryId) {
  const gone = ({ hero }: Scene): boolean => hero.buff(buffClass(id)) === null;
  const tries: readonly (readonly [string, (scene: Scene) => void])[] = [
    [
      'healing',
      ({ hero }) => {
        PotionOfHealing.heal(hero);
      },
    ],
    [
      'removeCurse',
      ({ hero }) => {
        const scroll = new ScrollOfRemoveCurse();
        scroll.collect(hero.belongings.backpack);
        scroll.execute(hero, 'READ');
      },
    ],
    [
      'carpaccio',
      ({ hero }) => {
        const food = new FrozenCarpaccio();
        food.collect(hero.belongings.backpack);
        food.execute(hero, 'EAT');
      },
    ],
  ];
  return tries.flatMap(([how, use]) => {
    const result = walk(
      () => withBuff(id),
      (scene) => {
        // 有的状态行动后自己消失，这里只看用东西这一下。
        use(scene);
        return gone(scene);
      },
    );
    const chance = round(chanceThat(result, (yes) => yes));
    return chance > 0 ? [{ how, chance }] : [];
  });
}

function burning() {
  const turns = Burning.duration(openScene().hero);
  const at = (health: number) => {
    const result = walk(
      () => {
        const scene = openScene();
        const target = place(new Dummy(), cellAt(scene, 2));
        target.HP = Math.round(target.HT * health);
        const buff = Buff.affect(target, Burning);
        buff.reignite(target);
        return { target, buff };
      },
      ({ target, buff }) => {
        buff.act();
        return { damage: target.taken(), out: target.buff(Burning) === null };
      },
      { floatCuts: [(2 + health) / 3] },
    );
    const damage = result.outcomes.map((o) => o.value.damage);
    return {
      health,
      damage: { min: Math.min(...damage), max: Math.max(...damage) },
      goesOut: round(chanceThat(result, (o) => o.out)),
    };
  };
  return { id: 'actors.buffs.Burning', turns, atHealth: [0.75, 0.5, 0.25].map(at) };
}

// 中毒按剩下的回合数决定这一回合的伤害。
function poison(left: number) {
  const scene = openScene();
  const target = putTarget(scene);
  const buff = Buff.affect(target, Poison);
  buff.set(left);
  const first: number[] = [];
  while (target.buff(Poison) !== null) {
    buff.act();
    first.push(target.hits.at(-1)?.amount ?? 0);
  }
  return { left, first: first[0] ?? 0, total: target.taken() };
}

// 走一次行动，得到这一级流血下一次的级别（也是这次的伤害，0 是止住了）和概率。
function bleedingStep(level: number) {
  return walk(
    () => {
      const target = putTarget(openScene());
      const buff = Buff.affect(target, Bleeding);
      buff.set(level);
      return { target, buff };
    },
    ({ target, buff }) => {
      buff.act();
      return target.taken();
    },
  ).outcomes;
}

// 每次的级别只由上一次决定，所以从低到高递推就能得到精确的总伤害。
function bleeding(levels: readonly number[]) {
  const totals = [{ min: 0, max: 0, mean: 0 }];
  for (let level = 1; level <= Math.max(...levels); level += 1) {
    const next = bleedingStep(level).map(({ value, p }) => {
      const rest = totals[value];
      if (rest === undefined) {
        throw new Error(`流血 ${level} 级之后是 ${value} 级，没有变小。`);
      }
      return { p, min: value + rest.min, max: value + rest.max, mean: value + rest.mean };
    });
    totals.push({
      min: Math.min(...next.map((one) => one.min)),
      max: Math.max(...next.map((one) => one.max)),
      mean: next.reduce((sum, one) => sum + one.mean * one.p, 0),
    });
  }
  return levels.map((level) => {
    const { min, max, mean } = totals[level] ?? { min: 0, max: 0, mean: 0 };
    return { level, total: { min, max }, mean: Math.round(mean * 10) / 10 };
  });
}

function oozeDamage(): number {
  const target = putTarget(openScene());
  Buff.affect(target, Ooze).act();
  return target.taken();
}

function deferredDamage(): number {
  const target = putTarget(openScene());
  const buff = Buff.affect(target, DeferedDamage);
  buff.prolong(5);
  buff.act();
  return target.taken();
}

// 时间从开局算起。开局那一刻就结算第一次。
function hungerOf(heroClass: HeroClass) {
  const scene = openScene({ heroClass });
  const hunger = Buff.affect(scene.hero, Hunger);
  let now = 0;
  let hungry: number | null = null;
  let starvingAt = 0;
  while (!hunger.isStarving()) {
    const step = tick(hunger);
    if (hungry === null && hunger.icon() >= 0) {
      hungry = now;
    }
    starvingAt = now;
    now += step;
  }
  return { heroClass, hungry: hungry ?? 0, starving: starvingAt, step: tick(hunger) };
}

/** 能直接放一口生命之泉给英雄喝。 */
class Well extends WaterOfHealth {
  drink(hero: Hero): void {
    this.affectHero(hero);
  }
}

/** 吃下每样东西把饥饿往后推几回合；turns 为 null 表示推回开局时的样子。 */
function foods(): { from: EntryId; turns: number | null }[] {
  const row = (from: EntryId, change: (scene: Scene) => void) => {
    const turns = turnsUntilStarving(change);
    return { from, turns: turns === Hunger.STARVING ? null : turns };
  };
  const eaten = [Food, Pasty, OverpricedRation, MysteryMeat, ChargrilledMeat, FrozenCarpaccio].map(
    (FoodClass) =>
      row(idOfClass(FoodClass), ({ hero }) => {
        const food = new FoodClass();
        food.collect(hero.belongings.backpack);
        food.execute(hero, 'EAT');
      }),
  );
  return [
    ...eaten,
    row('actors.blobs.WaterOfHealth', ({ hero }) => {
      new Well().drink(hero);
    }),
    row('warlock', ({ hero }) => {
      hero.subClass = HeroSubClass.WARLOCK;
      hero.earnExp(1);
    }),
  ];
}

/** 已经挨饿的战士做一件事以后，再过几回合重新挨饿。 */
function turnsUntilStarving(change: (scene: Scene) => void): number {
  const scene = openScene();
  const hunger = Buff.affect(scene.hero, Hunger);
  hunger.satisfy(-Hunger.STARVING);
  change(scene);
  let turns = 0;
  while (!hunger.isStarving() && turns < Hunger.STARVING * 2) {
    turns += tick(hunger);
  }
  return turns;
}

function starving() {
  const result = walk(
    () => {
      const scene = openScene();
      const hunger = Buff.affect(scene.hero, Hunger);
      hunger.satisfy(-Hunger.STARVING);
      return { scene, hunger };
    },
    ({ scene, hunger }) => {
      const before = scene.hero.HP;
      hunger.act();
      return before - scene.hero.HP;
    },
    { floatCuts: [0.3] },
  );
  return {
    id: 'actors.buffs.Hunger',
    damage: Math.max(...result.outcomes.map((o) => o.value)),
    chance: round(chanceThat(result, (n) => n > 0)),
  };
}

// 状态在它自己行动时结束，过的时间是各次行动相隔的时间之和，不含结束那次之后的。
function lifetime(buff: Buff): { turns: number; step: number } {
  const target = buff.target;
  let turns = 0;
  let step = 0;
  while (target.buffs().has(buff)) {
    turns += step;
    step = tick(buff);
  }
  return { turns, step };
}

function shadows() {
  const scene = openScene();
  const buff = Buff.affect(scene.hero, Shadows);
  buff.prolong();
  const { turns, step } = lifetime(buff);
  const hungerStep = (hidden: boolean): number => {
    const { hero } = openScene();
    if (hidden) {
      Buff.affect(hero, Shadows);
    }
    return tick(Buff.affect(hero, Hunger));
  };
  // 离开草木时离下一次行动还有多久是不定的，所以还能藏多久是一个范围。
  return {
    left: { min: turns, max: turns + step },
    hungerSlower: round(hungerStep(true) / hungerStep(false)),
  };
}

function barkskin(level: number) {
  const scene = openScene();
  const buff = Buff.affect(scene.hero, Barkskin);
  buff.raiseLevel(level);
  const armor = scene.hero.dr();
  return { level, armor, turns: lifetime(buff).turns };
}

function speedWithCripple(): number {
  const { hero } = openScene();
  const before = hero.speed();
  Buff.affect(hero, Cripple);
  return round(hero.speed() / before);
}

function fury() {
  const roll = (furious: boolean): Range =>
    bounds(
      () => {
        const scene = openScene({ equipped: true });
        if (furious) {
          Buff.affect(scene.hero, Fury);
        }
        return scene;
      },
      ({ hero }) => hero.damageRoll(),
    );
  return { health: Fury.LEVEL, damage: round(roll(true).max / roll(false).max) };
}

function herbalHealing() {
  const { hero } = openScene();
  hero.HT = 100;
  hero.HP = 1;
  const buff = Buff.affect(hero, SungrassHealth);
  const before = hero.HP;
  const every = tick(buff);
  return { share: (hero.HP - before) / hero.HT, every };
}

function herbalArmor() {
  const scene = openScene();
  const { hero } = scene;
  new Earthroot().activate(hero);
  const armor = hero.buff(EarthrootArmor);
  return { share: (armor?.levelValue ?? 0) / hero.HT };
}

function gases(): EntryId[] {
  const cl: ReadonlySet<unknown> = GasesImmunity.IMMUNITIES();
  return BUFF_IDS.filter((id) => cl.has(buffClass(id)));
}

// 受到伤害时麻痹解除的概率：英雄现有 health 点生命，受到 damage 点伤害。
function breakChance(health: number, damage: number) {
  const result = walk(
    () => {
      const scene = openScene();
      scene.hero.HP = scene.hero.HT = health;
      Buff.affect(scene.hero, Paralysis);
      return scene;
    },
    ({ hero }) => {
      hero.damage(damage, {});
      return hero.buff(Paralysis) === null;
    },
  );
  return { health, damage, chance: round(chanceThat(result, (yes) => yes)) };
}

function evasionWhileParalysed(): number {
  const scene = openScene({ heroLevel: 10 });
  const target = putTarget(scene, 1);
  const before = scene.hero.defenseSkill(target);
  Buff.affect(scene.hero, Paralysis);
  return round(scene.hero.defenseSkill(target) / before);
}

// 减速时，花 1 回合的行动实际用多少回合。
function slowness(left: number) {
  const target: Char = putTarget(openScene());
  Buff.affect(target, Slow, left);
  const before = target.cooldown();
  target.spend(1);
  return { left, time: round(target.cooldown() - before) };
}

function weakness(): number {
  const { hero } = openScene();
  const before = hero.STR();
  Buff.affect(hero, Weakness);
  return before - hero.STR();
}

function sniper() {
  const scene = openScene({ equipped: true });
  const { hero } = scene;
  const target = putTarget(scene, 3);
  const dart = new Dart();
  const plain = dart['throwDelay'](hero, target);
  Buff.affect(hero, SnipersMark).object = target.id();
  const marked = dart['throwDelay'](hero, target);

  // 标记持续多久：让狙击手投掷命中一次，和这次攻击的耗时比。
  hero.subClass = HeroSubClass.SNIPER;
  hero.rangedWeapon = new Dart();
  hero.attackProc(target, 0);
  const mark = hero.buff(SnipersMark);
  const lasts = round((mark?.cooldown() ?? 0) / hero.attackDelay());
  return { time: round(marked / plain), lasts };
}

function disguise() {
  const scene = openScene();
  const buff = Buff.affect(scene.hero, Disguise, Disguise.DURATION);
  const once = round(buff.cooldown());
  Buff.affect(scene.hero, Disguise, Disguise.DURATION);
  return { turns: once, again: round(buff.cooldown() - once) };
}

export function collect() {
  const mark = sniper();
  return {
    ring: UPGRADE_LEVELS.map(ringAt),
    buffs: Object.fromEntries(
      BUFF_IDS.map((id) => [id, { immune: immuneTo(id), cures: curesOf(id) }]),
    ),
    burning: burning(),
    poison: { id: 'actors.buffs.Poison', byLeft: [2, 5, 8, 11, 14].map(poison) },
    bleeding: { id: 'actors.buffs.Bleeding', byLevel: bleeding([5, 10, 20]) },
    ooze: { id: 'actors.buffs.Ooze', damage: oozeDamage() },
    deferred: { id: 'items.armor.glyphs.Viscosity.DeferedDamage', damage: deferredDamage() },
    hunger: [HeroClass.WARRIOR, HeroClass.ROGUE].map(hungerOf),
    foods: foods(),
    starving: starving(),
    shadows: shadows(),
    barkskin: barkskin(10),
    cripple: speedWithCripple(),
    fury: fury(),
    herbalHealing: herbalHealing(),
    herbalArmor: herbalArmor(),
    gases: gases(),
    paralysis: {
      id: 'actors.buffs.Paralysis',
      breaks: [2, 5, 10].map((damage) => breakChance(20, damage)),
      evasion: evasionWhileParalysed(),
    },
    slowness: [1, 2, 5, 10, 20].map(slowness),
    weakness: weakness(),
    sniper: mark,
    terror: Terror.DURATION,
    marked: Marked.DURATION,
    light: Light.DISTANCE,
    disguise: disguise(),
    iconOf: Object.fromEntries(
      BUFF_IDS.map((id) => {
        openScene();
        const buff = new (buffClass(id))();
        // 还没饿时饥饿没有图标，页面用饿了的那个。
        const icon = id === idOfClass(Hunger) ? 5 : buff.icon();
        return [id, icon];
      }),
    ),
    buffSources: ownSources(mark.lasts),
  };
}
