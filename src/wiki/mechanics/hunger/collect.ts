// 饥饿页的取数：让饥饿和恢复两个状态真的行动、真的吃东西，记下饥饿值和生命的变化。

import { itemChances } from '@content/item-chances';
import { Buff } from '@logic/actors/buffs/Buff';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Regeneration } from '@logic/actors/buffs/Regeneration';
import { Shadows } from '@logic/actors/buffs/Shadows';
import { WaterOfHealth } from '@logic/actors/blobs/WaterOfHealth';
import type { Hero } from '@logic/actors/hero/Hero';
import { HeroActionDescend } from '@logic/actors/hero/HeroAction';
import { perform } from '@logic/actors/hero/HeroActions';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { DungeonSetup } from '@logic/DungeonSetup';
import { ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { Statistics } from '@logic/Statistics';
import { Metabolism } from '@logic/items/armor/glyphs/Metabolism';
import { PlateArmor } from '@logic/items/armor/PlateArmor';
import { ChargrilledMeat } from '@logic/items/food/ChargrilledMeat';
import { Food } from '@logic/items/food/Food';
import { FrozenCarpaccio } from '@logic/items/food/FrozenCarpaccio';
import { MysteryMeat } from '@logic/items/food/MysteryMeat';
import { OverpricedRation } from '@logic/items/food/OverpricedRation';
import { Pasty } from '@logic/items/food/Pasty';
import { Pickaxe } from '@logic/items/quest/Pickaxe';
import { RingOfMending } from '@logic/items/rings/RingOfMending';
import { RingOfSatiety } from '@logic/items/rings/RingOfSatiety';
import type { Ring } from '@logic/items/rings/Ring';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { at, present } from '@shared/at';
import { buffsOn, upgradeTo } from '../../core/measure';
import { openScene, type Scene, type SceneOptions, settle } from '../../core/scene';
import { chanceThat, walk, walkOrSample } from '../../core/walk';

// 页面的表里列的饱食之戒：诅咒的降级戒指和几个强化等级。
export const SATIETY_LEVELS = [-3, -2, -1, 1, 2, 3, 4, 5];
const MENDING_LEVELS = [-3, -2, -1, 1, 2, 3, 4, 5];
// 代码拿它和 Random.Float() 比；给错了 walk 会抛错。
const STARVE_CUT = 0.3;
// 数食物时生成几局。
const GAMES = 3;

const round = (value: number): number => Math.round(value * 10_000) / 10_000;

interface Alive {
  readonly scene: Scene;
  readonly hero: Hero;
  readonly hunger: Hunger;
}

/** 身上带着饥饿和恢复两个状态、饥饿值是零的英雄。 */
export function alive(options: SceneOptions = {}): Alive {
  const scene = openScene(options);
  const { hero } = scene;
  hero.live();
  return { scene, hero, hunger: present(hero.buff(Hunger), '饥饿') };
}

export function level(hero: Hero): number {
  return buffsOn(hero).find(({ id }) => id === 'actors.buffs.Hunger')?.strength ?? 0;
}

function setLevel(hunger: Hunger, value: number): void {
  hunger.satisfy(Hunger.STARVING);
  hunger.satisfy(-value);
}

export function wear(hero: Hero, ring: Ring, level_: number): void {
  if (level_ > 0) {
    upgradeTo(ring, level_);
  } else {
    for (let i = 0; i > level_; i -= 1) {
      ring.degrade();
    }
  }
  hero.belongings.ring1 = ring;
  ring.activate(hero);
}

// 行动一次，返回过了几回合。
function actOnce(buff: Hunger | Regeneration): number {
  const before = buff.cooldown();
  buff.act();
  return buff.cooldown() - before;
}

interface Pace {
  /** 隔几回合涨一次。 */
  readonly interval: number;
  /** 每次涨多少。 */
  readonly gain: number;
  /** 新开局的英雄第几回合变饥饿、变饿坏。第一次增长在第零回合。 */
  readonly hungryAfter: number;
  readonly starvingAfter: number;
}

function pace(prepare: () => Alive): Pace {
  const first = prepare();
  const interval = actOnce(first.hunger);
  const gain = level(first.hero);
  const { hero, hunger } = prepare();
  let turns = 0;
  let hungryAfter = 0;
  let starvingAfter = 0;
  while (!hunger.isStarving()) {
    const now = turns;
    turns += actOnce(hunger);
    starvingAfter = now;
    if (hungryAfter === 0 && level(hero) >= Hunger.HUNGRY) {
      hungryAfter = now;
    }
  }
  return { interval, gain, hungryAfter, starvingAfter };
}

function satietyPace(ringLevel: number): Pace & { level: number } {
  return {
    level: ringLevel,
    ...pace(() => {
      const made = alive();
      wear(made.hero, new RingOfSatiety(), ringLevel);
      return made;
    }),
  };
}

function starving() {
  const hit = walk(
    () => {
      const made = alive();
      setLevel(made.hunger, Hunger.STARVING);
      return made;
    },
    ({ hero, hunger }) => {
      hunger.act();
      return hero.HT - hero.HP;
    },
    { floatCuts: [STARVE_CUT] },
  );
  return {
    chance: round(chanceThat(hit, (lost) => lost > 0)),
    damage: Math.max(...hit.outcomes.map(({ value }) => value)),
  };
}

function regeneration(mending: number): number {
  const { hero } = alive();
  if (mending !== 0) {
    wear(hero, new RingOfMending(), mending);
  }
  hero.HP = 1;
  return round(actOnce(present(hero.buff(Regeneration), '恢复')));
}

// 吃一个，返回饥饿值少了多少、花几回合、回多少血。
function eat(food: Food, heroClass: HeroClass) {
  const { hero, hunger } = alive({ heroClass });
  setLevel(hunger, Hunger.STARVING);
  hero.HP = 1;
  food.collect(hero.belongings.backpack);
  // 随机的副作用另外算，这里固定吃到什么也没发生的那一种。
  const before = hero.cooldown();
  food.execute(hero, Food.AC_EAT);
  return {
    energy: Hunger.STARVING - level(hero),
    turns: hero.cooldown() - before,
    heal: hero.HP - 1,
  };
}

// 吃了以后出现某种额外结果的概率。
function sideChance(make: () => Food): number {
  const found = walkOrSample(
    () => {
      // 盗贼吃东西没有职业自带的效果。生命不满，回血的结果才看得出来。
      const made = alive({ heroClass: HeroClass.ROGUE });
      made.hero.HP = 1;
      const food = make();
      food.collect(made.hero.belongings.backpack);
      // 身上带一个能解除的异常状态，解除异常这种结果才看得出来。
      Buff.affect(made.hero, Cripple, Cripple.DURATION);
      return { ...made, food };
    },
    ({ hero, food }) => {
      const states = (): string =>
        buffsOn(hero)
          .map(({ id }) => id)
          .filter((id) => id !== 'actors.buffs.Hunger')
          .toSorted((a, b) => a.localeCompare(b, 'en'))
          .join();
      const before = states();
      food.execute(hero, Food.AC_EAT);
      return states() !== before || hero.HP > 1;
    },
  );
  return round(chanceThat(found, Boolean));
}

const FOODS = [
  { key: 'ration', id: 'items.food.Food', make: () => new Food() },
  { key: 'pasty', id: 'items.food.Pasty', make: () => new Pasty() },
  { key: 'overpriced', id: 'items.food.OverpricedRation', make: () => new OverpricedRation() },
  { key: 'mystery', id: 'items.food.MysteryMeat', make: () => new MysteryMeat() },
  { key: 'chargrilled', id: 'items.food.ChargrilledMeat', make: () => new ChargrilledMeat() },
  { key: 'carpaccio', id: 'items.food.FrozenCarpaccio', make: () => new FrozenCarpaccio() },
];

function stairsCost(): number {
  const { scene, hero, hunger } = alive({ depth: 2 });
  setLevel(hunger, 100);
  scene.level.exit = hero.pos;
  perform(hero, new HeroActionDescend(hero.pos));
  return level(hero) - 100;
}

function pickaxeCost(): number {
  const { scene, hero, hunger } = alive({ depth: 12 });
  setLevel(hunger, 100);
  const vein = hero.pos + at(LevelGrid.NEIGHBOURS8, 0);
  Dungeon.level.map[vein] = Terrain.WALL_DECO;
  const pickaxe = new Pickaxe();
  pickaxe.collect(hero.belongings.backpack);
  pickaxe.execute(hero, Pickaxe.AC_MINE);
  settle(scene);
  return level(hero) - 100;
}

// 代谢刻印触发一次要花多少饥饿值。
function metabolismCost(): number {
  const result = walkOrSample(
    () => {
      const made = alive();
      setLevel(made.hunger, 100);
      made.hero.HT = 40;
      made.hero.HP = 1;
      return { ...made, armor: new PlateArmor() };
    },
    ({ hero, armor }) => {
      new Metabolism().proc(armor, hero, hero, 0);
      return level(hero) - 100;
    },
  );
  return Math.max(...result.outcomes.map(({ value }) => value));
}

function warlockKill() {
  const { hero, hunger } = alive({ depth: 11 });
  hero.subClass = HeroSubClass.WARLOCK;
  setLevel(hunger, 100);
  hero.HT = 100;
  hero.HP = 1;
  hero.earnExp(1);
  // 回血的上限随层数变：第一层起的值和每几层加一。
  return { energy: 100 - level(hero), depth: 11, heal: hero.HP - 1 };
}

function wellEnergy(): number {
  const { hero, hunger } = alive();
  setLevel(hunger, Hunger.STARVING);
  const water = new WaterOfHealth();
  const found: unknown = Reflect.get(water, 'affectHero');
  if (typeof found !== 'function') {
    throw new TypeError('生命之泉没有 affectHero。');
  }
  Reflect.apply(found, water, [hero]);
  return Hunger.STARVING - level(hero);
}

// 按层生成很多局，数每一层地上的食物。商店卖的高价口粮另外数。
function floors(questDone: boolean) {
  const found = Array.from({ length: 26 }, (_, i) => ({ depth: i + 1, plain: 0, shop: 0 }));
  for (let seed = 1; seed <= GAMES; seed += 1) {
    openScene({ seed });
    // 生成关卡时画面还没有打开。
    GameScene.isOpen = false;
    ImpQuest.completed = questDone;
    Dungeon.depth = 0;
    Statistics.deepestFloor = 0;
    for (const floor of found) {
      const items = [...DungeonSetup.newLevel().heaps.values()].flatMap((heap) => [...heap.items]);
      const shop = items.filter((item) => item instanceof OverpricedRation).length;
      floor.shop = Math.max(floor.shop, shop);
      floor.plain += items.filter((item) => item instanceof Food).length > shop ? 1 : 0;
    }
  }
  return found;
}

function foodFloors() {
  const done = floors(true);
  const open = floors(false);
  return {
    // 一局都没有食物的层。
    none: done.filter(({ plain }) => plain === 0).map(({ depth }) => depth),
    // 每一局都有的层。
    always: done.filter(({ plain }) => plain === GAMES).map(({ depth }) => depth),
    shops: done
      .filter(({ shop }) => shop > 0)
      .map(({ depth, shop }) => ({
        depth,
        rations: shop,
        needsQuest: at(open, depth - 1).shop === 0,
      })),
  };
}

// 饥饿值是 before 时吃一份口粮以后是多少。
function meal(before: number) {
  const { hero, hunger } = alive();
  setLevel(hunger, before);
  const food = new Food();
  food.collect(hero.belongings.backpack);
  food.execute(hero, Food.AC_EAT);
  return { before, after: level(hero) };
}

function floorFood() {
  const total = itemChances.FOOD.reduce((sum, { chance }) => sum + chance, 0);
  return itemChances.FOOD.filter(({ chance }) => chance > 0).map(({ id, chance }) => ({
    item: id,
    chance: chance / total,
  }));
}

export function collect() {
  return {
    hungry: Hunger.HUNGRY,
    starving: Hunger.STARVING,
    normal: pace(() => alive()),
    rogue: pace(() => alive({ heroClass: HeroClass.ROGUE })),
    shadows: pace(() => {
      const made = alive();
      Buff.affect(made.hero, Shadows);
      return made;
    }),
    satiety: SATIETY_LEVELS.map(satietyPace),
    starve: starving(),
    regeneration: {
      interval: regeneration(0),
      mending: MENDING_LEVELS.map((mending) => ({
        level: mending,
        interval: regeneration(mending),
      })),
    },
    food: FOODS.map(({ key, id, make }) => ({
      key,
      id,
      ...eat(make(), HeroClass.ROGUE),
      warriorHeal: eat(make(), HeroClass.WARRIOR).heal,
    })),
    sides: {
      mystery: sideChance(() => new MysteryMeat()),
      carpaccio: sideChance(() => new FrozenCarpaccio()),
    },
    floorFood: floorFood(),
    floors: foodFloors(),
    meal: meal(300),
    rogueShadows: pace(() => {
      const made = alive({ heroClass: HeroClass.ROGUE });
      Buff.affect(made.hero, Shadows);
      return made;
    }),
    costs: { stairs: stairsCost(), pickaxe: pickaxeCost(), metabolism: metabolismCost() },
    warlock: warlockKill(),
    well: wellEnergy(),
  };
}
