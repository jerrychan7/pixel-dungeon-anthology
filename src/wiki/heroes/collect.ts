// 英雄页的数值：开局的东西、各职业特性和八个专精的效果，都是摆场面后调用规则代码量出来的。

import { Actor } from '@logic/actors/Actor';
import { Buff } from '@logic/actors/buffs/Buff';
import { Combo } from '@logic/actors/buffs/Combo';
import { Fury } from '@logic/actors/buffs/Fury';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Regeneration } from '@logic/actors/buffs/Regeneration';
import { SnipersMark } from '@logic/actors/buffs/SnipersMark';
import { HeroActionMove } from '@logic/actors/hero/HeroAction';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Mob } from '@logic/actors/mobs/Mob';
import { idOfClass } from '@logic/class-ids';
import { Dungeon } from '@logic/Dungeon';
import { ClassArmor } from '@logic/items/armor/ClassArmor';
import { PlateArmor } from '@logic/items/armor/PlateArmor';
import { Dewdrop } from '@logic/items/Dewdrop';
import { Food } from '@logic/items/food/Food';
import { Item } from '@logic/items/Item';
import { Potion } from '@logic/items/potions/Potion';
import { PotionOfExperience } from '@logic/items/potions/PotionOfExperience';
import { Ring } from '@logic/items/rings/Ring';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { TomeOfMastery } from '@logic/items/TomeOfMastery';
import { Charger } from '@logic/items/wands/Wand';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import { Dart } from '@logic/items/weapon/missiles/Dart';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { Sungrass } from '@logic/plants/Sungrass';
import { answerQuestion } from '@logic/questions';
import { QuickSlot } from '@logic/QuickSlot';
import { at } from '@shared/at';
import { ANCHORS } from '../core/anchors';
import { objectOf } from '../core/game';
import { firstDepth } from '../core/hit-chance';
import { buffsOn, cellAt, putTarget, upgradeTo } from '../core/measure';
import { openScene, place, type Scene, settle } from '../core/scene';
import { chanceThat, walk } from '../core/walk';

const round = (value: number): number => Math.round(value * 1000) / 1000;
const present = <T>(value: T | null | undefined): T => {
  if (value === null || value === undefined) {
    throw new TypeError('英雄页取数：场面里缺了东西。');
  }
  return value;
};

/** 带着开局装备的某职业英雄。 */
function started(heroClass: HeroClass, heroLevel = 1, depth = 1): Scene {
  return openScene({ heroClass, heroLevel, depth, equipped: true });
}

function knownTypes(): string[] {
  return Object.entries(ANCHORS)
    .filter(([, [page]]) => page === 'potions' || page === 'scrolls' || page === 'rings')
    .map(([id]) => id)
    .filter((id) => {
      const made = objectOf(id);
      return (
        (made instanceof Potion || made instanceof Scroll || made instanceof Ring) && made.isKnown()
      );
    });
}

function start(heroClass: HeroClass) {
  const { hero } = started(heroClass);
  const { weapon, armor, ring1, backpack } = hero.belongings;
  // 快捷栏里记的是物品对象，或者一类物品（飞镖）。
  const slot = present(QuickSlot.primaryValue);
  const slotClass = slot instanceof Item ? slot.constructor : slot;
  return {
    heroClass,
    health: hero.HT,
    strength: hero.STR(),
    weapon: idOfClass(present(weapon).constructor),
    armor: idOfClass(present(armor).constructor),
    ring: ring1 === null ? null : { item: idOfClass(ring1.constructor), level: ring1.level() },
    carried: backpack.items.map((item) => ({
      item: idOfClass(item.constructor),
      quantity: item.quantity(),
    })),
    quickslot: idOfClass(slotClass),
    known: knownTypes(),
  };
}

function awareness(heroClass: HeroClass) {
  const late = 30;
  const limit = started(heroClass, late).hero.awareness;
  let last = 1;
  while (started(heroClass, last).hero.awareness < limit) {
    last += 1;
  }
  return { first: round(started(heroClass).hero.awareness), last, high: round(limit) };
}

function eatOnce(heroClass: HeroClass) {
  const scene = started(heroClass);
  const { hero } = scene;
  hero.HP = 1;
  const wand = hero.belongings.getItem(WandOfMagicMissile);
  if (wand !== null) {
    wand.curCharges = 0;
  }
  new Food().execute(hero, Food.AC_EAT);
  return { heal: hero.HP - 1, charge: wand?.curCharges ?? 0 };
}

function chargeTurns(heroClass: HeroClass, level: number): number {
  const { hero } = openScene({ heroClass });
  upgradeTo(new WandOfMagicMissile(), level).collect(hero.belongings.backpack);
  const charger = present([...hero.buffs()].find((buff) => buff instanceof Charger));
  return Math.round(charger.cooldown() * 10) / 10;
}

/** 投掷时力量需求等于被改了几点：和盗贼比命中系数和耗时。 */
function missilePoints(heroClass: HeroClass, short: number): number {
  const factor = (cl: HeroClass): number => {
    const { hero } = openScene({ heroClass: cl });
    const dart = new Dart();
    hero.STRValue = dart.STR - short;
    return dart.acuracyFactor(hero);
  };
  return Math.round(Math.log(factor(HeroClass.ROGUE) / factor(heroClass)) / Math.log(1.5));
}

/** 有怪物和高草的最后一层：再下面是护符层。 */
const LAST_FLOOR = 25;

function dew(heroClass: HeroClass, depth: number): number {
  const { hero } = started(heroClass, 1, depth);
  hero.HT = 100;
  hero.HP = 1;
  new Dewdrop().doPickUp(hero);
  return hero.HP - 1;
}

/** 隔一堵墙，看得见几格外的怪物。 */
function sensed(heroClass: HeroClass): number[] {
  return [2, 3, 4].filter((distance) => {
    const scene = openScene({ heroClass });
    for (let dy = -4; dy <= 4; dy += 1) {
      scene.level.set(cellAt(scene, 1, dy), Terrain.WALL);
    }
    const target = putTarget(scene, distance);
    return at(scene.level.updateFieldOfView(scene.hero), target.pos);
  });
}

function hungerTurns(heroClass: HeroClass): number {
  const { hero } = started(heroClass);
  const hunger = present(hero.buff(Hunger));
  const before = hunger.cooldown();
  hunger.act();
  return round(hunger.cooldown() - before);
}

function rogueEvasion(): number {
  const evasion = (spare: number): number => {
    const scene = started(HeroClass.ROGUE);
    const { hero } = scene;
    hero.STRValue = present(hero.belongings.armor).STR + spare;
    return hero.defenseSkill(putTarget(scene));
  };
  return (evasion(4) - evasion(0)) / 4;
}

function armorAbility(heroClass: HeroClass) {
  const prepare = (health: number) => {
    const scene = openScene({ heroClass });
    const { hero } = scene;
    hero.HT = 300;
    hero.HP = health;
    const suit = ClassArmor.upgrade(hero, new PlateArmor());
    hero.belongings.armor = suit;
    return { scene, suit };
  };
  const { scene, suit } = prepare(300);
  const target = putTarget(scene, 4);
  suit.execute(scene.hero, suit.special());
  const question = scene.questions.at(-1);
  if (question !== undefined) {
    const cell = heroClass === HeroClass.WARRIOR ? cellAt(scene, 3) : cellAt(scene, 0, 3);
    answerQuestion(question.id, { cell });
  }
  settle(scene);
  const turns = buffsOn(target).find((buff) => buff.id !== 'actors.buffs.Burning')?.turns ?? 0;

  let minimum = 0;
  let used = false;
  while (!used && minimum < 10) {
    minimum += 1;
    const low = prepare(minimum);
    used = low.suit.actions(low.scene.hero).includes(low.suit.special());
  }
  return { heroClass, suit: idOfClass(suit.constructor), turns, minimum };
}

function subclassed(heroClass: HeroClass, subClass: HeroSubClass, depth = 1): Scene {
  const scene = started(heroClass, 1, depth);
  scene.hero.subClass = subClass;
  return scene;
}

function gladiator() {
  const scene = subclassed(HeroClass.WARRIOR, HeroSubClass.GLADIATOR);
  const combo = Buff.affect(scene.hero, Combo);
  const target = putTarget(scene, 1);
  const extra = Array.from({ length: 5 }, () => combo.hit(target, 100) / 100);
  const from = extra.findIndex((value) => value > 0) + 1;
  const bonus = present(extra[from - 1]);
  return { from, bonus, step: round(present(extra[from]) - bonus) };
}

function berserker() {
  const damage = (furious: boolean): number => {
    const { hero } = openScene();
    hero.STRValue = 29;
    if (furious) {
      Buff.affect(hero, Fury);
    }
    let most = 0;
    for (let i = 0; i < 2000; i += 1) {
      most = Math.max(most, hero.damageRoll());
    }
    return most;
  };
  const delay = (around: number): number => {
    const scene = subclassed(HeroClass.WARRIOR, HeroSubClass.BERSERKER);
    for (const offset of LevelGrid.NEIGHBOURS8.slice(0, around)) {
      const target = putTarget(scene, 3);
      Actor.freeCell(target.pos);
      target.pos = scene.center + offset;
      Actor.occupyCell(target);
    }
    return scene.hero.attackDelay();
  };
  let from = 1;
  while (delay(from) === delay(0)) {
    from += 1;
  }
  return {
    each: round(delay(from) / delay(0) - delay(from + 1) / delay(0)),
    share: Fury.LEVEL,
    factor: round(damage(true) / damage(false)),
    from,
    fewer: round(1 - delay(from) / delay(0)),
    most: round(1 - delay(8) / delay(0)),
  };
}

function warlock() {
  const floor = (depth: number) => {
    const { hero } = subclassed(HeroClass.MAGE, HeroSubClass.WARLOCK, depth);
    hero.HT = 100;
    hero.HP = 1;
    const hunger = present(hero.buff(Hunger));
    hunger.satisfy(-100);
    hero.earnExp(1);
    return { heal: hero.HP - 1, hunger: 100 - Number(Reflect.get(hunger, 'level')) };
  };
  const heals = Array.from({ length: LAST_FLOOR }, (_, i) => floor(i + 1).heal);
  const min = present(heals[0]);
  const max = Math.max(...heals);
  // 回复量每过同样多层加一次。
  const every = heals.findIndex((heal) => heal > min);
  return {
    min,
    max,
    step: present(heals[every]) - min,
    every,
    from: heals.indexOf(max) + 1,
    hunger: floor(1).hunger,
  };
}

function battlemage() {
  const hit = (charges: number) => {
    const scene = subclassed(HeroClass.MAGE, HeroSubClass.BATTLEMAGE);
    const { hero } = scene;
    const wand = new WandOfMagicMissile();
    hero.belongings.weapon = wand;
    wand.curCharges = charges;
    const bonus = hero.attackProc(putTarget(scene, 1), 10) - 10;
    return { bonus, restored: wand.curCharges - charges, max: wand.maxCharges };
  };
  const empty = hit(0);
  return {
    charge: empty.restored,
    empty: empty.bonus,
    cap: hit(empty.max).bonus,
    most: upgradeTo(new WandOfMagicMissile(), 10).maxCharges,
  };
}

function assassin() {
  const damage = 10;
  const result = walk(
    () => {
      const scene = subclassed(HeroClass.ROGUE, HeroSubClass.ASSASSIN);
      return { scene, target: putTarget(scene, 1) };
    },
    ({ scene, target }) => target.defenseProc(scene.hero, damage) - damage,
  );
  const values = result.outcomes.map(({ value }) => value);
  return { damage, min: Math.min(...values), max: Math.max(...values) };
}

function freerunner() {
  const measure = (subClass: HeroSubClass) => {
    const scene = subclassed(HeroClass.ROGUE, subClass);
    const { hero } = scene;
    const target = putTarget(scene);
    hero.STRValue = 20;
    const speed = hero.speed();
    hero.curAction = new HeroActionMove(cellAt(scene, 0, 3));
    return { speed, evasion: hero.defenseSkill(target) };
  };
  const plain = measure(HeroSubClass.NONE);
  const fast = measure(HeroSubClass.FREERUNNER);
  return {
    speed: round(fast.speed / plain.speed),
    evasion: round(fast.evasion / plain.evasion),
  };
}

function sniper() {
  const prepare = () => {
    const scene = subclassed(HeroClass.HUNTRESS, HeroSubClass.SNIPER);
    const { hero } = scene;
    const dart = new Dart();
    const target = putTarget(scene, 3);
    hero.rangedWeapon = dart;
    hero.attackProc(target, 1);
    const mark = present(hero.buff(SnipersMark));
    const duration = mark.cooldown() / hero.attackDelay();
    hero.rangedWeapon = null;
    const throwDelay = (): number => {
      const delay: unknown = Reflect.get(dart, 'throwDelay');
      if (typeof delay !== 'function') {
        throw new TypeError('投掷武器没有 throwDelay。');
      }
      return Number(Reflect.apply(delay, dart, [hero, target]));
    };
    const marked = throwDelay();
    // 量过一次标记就没了，第二次是平时的耗时。
    return { mark: round(duration), half: round(marked / throwDelay()) };
  };
  return prepare();
}

function warden() {
  const loot = walk(
    () => {
      const prepared = subclassed(HeroClass.HUNTRESS, HeroSubClass.WARDEN);
      const plant = new Sungrass();
      plant.pos = cellAt(prepared, 3);
      return plant;
    },
    (plant) => {
      plant.wither();
      return [...Dungeon.level.heaps.values()]
        .flatMap((heap) => heap.items)
        .map((item) => (item instanceof Dewdrop ? 'dew' : 'seed'));
    },
    { maxBranches: 5000 },
  );
  return {
    seed: round(chanceThat(loot, (items) => items.includes('seed'))),
    dew: round(chanceThat(loot, (items) => items.includes('dew'))),
  };
}

/** 没发现英雄时不吃刺客追加伤害的怪物和首领，逐个真的调用。 */
function assassinExempt(): string[] {
  return monstersAndBosses().filter((id) => {
    const scene = subclassed(HeroClass.ROGUE, HeroSubClass.ASSASSIN);
    const mob = objectOf(id);
    if (!(mob instanceof Mob)) {
      throw new TypeError(`${id} 不是怪物。`);
    }
    place(mob, cellAt(scene, 1));
    mob.enemySeen = false;
    return mob.defenseProc(scene.hero, 10) === 10;
  });
}

function monstersAndBosses(): string[] {
  return Object.entries(ANCHORS)
    .filter(
      ([id, [page]]) => id.startsWith('actors.mobs.') && (page === 'monsters' || page === 'bosses'),
    )
    .map(([id]) => id);
}

/** 给经验的怪物里，经验等级上限最高的那个。 */
function expLimit(): number {
  const limits = monstersAndBosses()
    .map((id) => objectOf(id))
    .filter((made) => made instanceof Mob && Number(Reflect.get(made, 'EXP')) > 0)
    .map((made) => Number(Reflect.get(made, 'maxLvl')));
  return Math.max(...limits);
}

/** 找到了东西时花更多回合的概率。 */
function searchingLong(heroClass: HeroClass, heroLevel: number) {
  const { awareness: chance } = started(heroClass, heroLevel).hero;
  const found = walk(
    () => {
      const scene = started(heroClass, heroLevel);
      scene.level.set(cellAt(scene, 1), Terrain.SECRET_DOOR);
      return scene;
    },
    spent,
    { floatCuts: [2 * chance - chance * chance] },
  );
  const long = Math.max(...found.outcomes.map(({ value }) => value));
  return { turns: long, chance: round(chanceThat(found, (value) => value === long)) };
}

function spent(scene: Scene): number {
  const before = scene.hero.cooldown();
  scene.hero.search(true);
  return round(scene.hero.cooldown() - before);
}

function searching(last: number) {
  let distance = 0;
  for (let d = 1; d <= 3; d += 1) {
    const scene = started(HeroClass.WARRIOR);
    scene.level.set(cellAt(scene, d), Terrain.SECRET_DOOR);
    if (scene.hero.search(true)) {
      distance = d;
    }
  }
  const chances = (heroClass: HeroClass) => ({
    low: searchingLong(heroClass, 1).chance,
    high: searchingLong(heroClass, last).chance,
  });
  return {
    distance,
    turns: spent(started(HeroClass.WARRIOR)),
    long: searchingLong(HeroClass.WARRIOR, 1).turns,
    other: chances(HeroClass.WARRIOR),
    rogue: chances(HeroClass.ROGUE),
  };
}

function regeneration() {
  const { hero } = started(HeroClass.WARRIOR);
  const buff = present(hero.buff(Regeneration));
  hero.HP = 1;
  const before = buff.cooldown();
  buff.act();
  return { health: hero.HP - 1, turns: round(buff.cooldown() - before) };
}

export function collect() {
  const classes = HeroClass.values.map(start);
  return {
    classes,
    awareness: {
      rogue: awareness(HeroClass.ROGUE),
      other: awareness(HeroClass.WARRIOR),
    },
    eating: { warrior: eatOnce(HeroClass.WARRIOR), mage: eatOnce(HeroClass.MAGE) },
    charging: [0, 1, 3, 8].map((level) => ({
      level,
      mage: chargeTurns(HeroClass.MAGE, level),
      other: chargeTurns(HeroClass.WARRIOR, level),
    })),
    missile: {
      warrior: missilePoints(HeroClass.WARRIOR, 0),
      huntress: -missilePoints(HeroClass.HUNTRESS, 2),
    },
    dew: {
      near: dew(HeroClass.HUNTRESS, 1),
      far: dew(HeroClass.HUNTRESS, LAST_FLOOR),
      otherNear: dew(HeroClass.WARRIOR, 1),
      otherFar: dew(HeroClass.WARRIOR, LAST_FLOOR),
    },
    sensed: { huntress: sensed(HeroClass.HUNTRESS), other: sensed(HeroClass.WARRIOR) },
    hunger: { rogue: hungerTurns(HeroClass.ROGUE), other: hungerTurns(HeroClass.WARRIOR) },
    rogueEvasion: rogueEvasion(),
    armor: HeroClass.values.map(armorAbility),
    subclasses: {
      gladiator: gladiator(),
      berserker: berserker(),
      warlock: warlock(),
      battlemage: battlemage(),
      assassin: assassin(),
      freerunner: freerunner(),
      sniper: sniper(),
      warden: warden(),
    },
    assassinExempt: assassinExempt(),
    tome: {
      turns: TomeOfMastery.TIME_TO_READ,
      depth: present(firstDepth('actors.mobs.Tengu')),
    },
    unlockDepth: present(firstDepth('actors.mobs.DM300')),
    kingDepth: present(firstDepth('actors.mobs.King')),
    expLimit: expLimit(),
    experiencePotion: idOfClass(PotionOfExperience),
    searching: searching(awareness(HeroClass.WARRIOR).last),
    regeneration: regeneration(),
  };
}
