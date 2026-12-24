// 食物、种子和植物、钥匙、背包、任务物品和其他物品的取数。能调用规则代码得到的都调用得到。

import { itemChances } from '@content/item-chances';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Buff } from '@logic/actors/buffs/Buff';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Fury } from '@logic/actors/buffs/Fury';
import { Hunger } from '@logic/actors/buffs/Hunger';
import { Poison } from '@logic/actors/buffs/Poison';
import { Weakness } from '@logic/actors/buffs/Weakness';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { Bee } from '@logic/actors/mobs/npcs/Bee';
import { Blacksmith, BlacksmithQuest } from '@logic/actors/mobs/npcs/Blacksmith';
import { Imp, ImpQuest } from '@logic/actors/mobs/npcs/Imp';
import { idOfClass } from '@logic/class-ids';
import { Dewdrop } from '@logic/items/Dewdrop';
import { DewVial } from '@logic/items/DewVial';
import { Bomb } from '@logic/items/Bomb';
import { Gold } from '@logic/items/Gold';
import type { Item } from '@logic/items/Item';
import type { Bag } from '@logic/items/bags/Bag';
import { DarkGold } from '@logic/items/quest/DarkGold';
import { DwarfToken } from '@logic/items/quest/DwarfToken';
import { Pickaxe } from '@logic/items/quest/Pickaxe';
import { TomeOfMastery } from '@logic/items/TomeOfMastery';
import { buyPrice } from '@logic/items/trade';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { WeaponImbue } from '@logic/items/weapon/Weapon';
import { HighGrass } from '@logic/levels/features/HighGrass';
import { paint as paintShop } from '@logic/levels/painters/ShopPainter';
import { Room, RoomDoor } from '@logic/levels/Room';
import { RoomType } from '@logic/levels/RoomType';
import { Terrain } from '@logic/levels/Terrain';
import { answerQuestion } from '@logic/questions';
import { itemRef } from '@logic/item-refs';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { Fire } from '@logic/actors/blobs/Fire';
import { ConfusionGas } from '@logic/actors/blobs/ConfusionGas';
import type { PlantSeed } from '@logic/plants/Plant';
import { Random } from '@platform/Random';
import { ANCHORS } from '../core/anchors';
import { itemOf } from '../core/game';
import { type BuffOn, buffsOn, cellAt, putTarget, type Target, upgradeTo } from '../core/measure';
import { withRandom } from '../core/random';
import { openScene, place, type Scene, settle } from '../core/scene';
import type { BuffSource, Range } from '../core/types';
import { chanceThat, rangeOf, walk } from '../core/walk';

/** 这个分类两页上的全部条目，按页面上的次序。 */
export const IDS: readonly string[] = Object.entries(ANCHORS)
  .filter(([, [page]]) => page === 'food' || page === 'other-items')
  .map(([id]) => id);

const SEEDS = IDS.filter((id) => id.startsWith('plants.'));
const BAGS = IDS.filter((id) => id.startsWith('items.bags.'));

// 表格里列出的层数。
const SOME_DEPTHS = [1, 6, 11, 16, 21];
// 有商店的层。
const SHOP_DEPTHS = [6, 11, 16, 21];
const BIG = 1_000_000;
const ITEM_PAGES: readonly string[] = [
  'weapons',
  'armor',
  'potions',
  'scrolls',
  'wands',
  'rings',
  'food',
  'other-items',
];

function classId(value: object): string {
  return idOfClass(value.constructor);
}

/** 放进背包里的一件（或几件）。 */
function carried<T extends Item>(scene: Scene, item: T, quantity = 1): T {
  item.setQuantity(quantity);
  item.collect(scene.hero.belongings.backpack);
  return item;
}

/** 生命上限和当前生命按给的值设好的英雄。 */
function healthy(scene: Scene, max: number, now = max): void {
  scene.hero.HT = max;
  scene.hero.HP = now;
}

// ---- 食物 ----

/** 能吃的东西的编号。幻影鱼在任务物品里。 */
const FOODS = IDS.filter((id) => id.startsWith('items.food.'));

function meal(id: string) {
  const scene = openScene({ heroClass: HeroClass.WARRIOR });
  const { hero } = scene;
  healthy(scene, 100, 10);
  const hunger = Buff.affect(hero, Hunger);
  hunger.satisfy(-BIG);
  const full = Number(Reflect.get(hunger, 'level'));
  const before = hero.cooldown();
  carried(scene, itemOf(id)).execute(hero, 'EAT');
  return {
    restores: full - Number(Reflect.get(hunger, 'level')),
    eatTurns: hero.cooldown() - before,
  };
}

/** 战士吃普通口粮回的生命。 */
function warriorHeal(): number {
  const scene = openScene({ heroClass: HeroClass.WARRIOR });
  healthy(scene, 100, 10);
  Buff.affect(scene.hero, Hunger);
  carried(scene, itemOf('items.food.Food')).execute(scene.hero, 'EAT');
  return scene.hero.HP - 10;
}

export interface Effect {
  readonly kind: 'nothing' | 'buff' | 'heal' | 'cure';
  readonly buff: string | null;
  readonly turns: number | null;
  readonly strength: number | null;
  readonly heal: number | null;
  readonly cured: readonly string[];
}

const NOTHING: Effect = {
  kind: 'nothing',
  buff: null,
  turns: null,
  strength: null,
  heal: null,
  cured: [],
};

// 生命上限 100、只剩一半的盗贼吃下去发生什么，数值可以直接当百分比读。
function effects(id: string, debuffed: boolean) {
  const found = walk(
    () => {
      const scene = openScene({ heroClass: HeroClass.ROGUE });
      const { hero } = scene;
      healthy(scene, 100, 50);
      Buff.affect(hero, Hunger);
      if (debuffed) {
        Buff.affect(hero, Poison).set(5);
        Buff.affect(hero, Cripple);
        Buff.affect(hero, Weakness);
        Buff.affect(hero, Bleeding).set(3);
      }
      return { scene, food: carried(scene, itemOf(id)) };
    },
    ({ scene, food }): Effect => {
      const { hero } = scene;
      const before = buffsOn(hero).map((buff) => buff.id);
      food.execute(hero, 'EAT');
      const after = buffsOn(hero);
      const added = after.find((buff) => !before.includes(buff.id));
      const cured = before.filter((one) => !after.some((buff) => buff.id === one));
      if (added !== undefined) {
        const { id: buff, turns, strength } = added;
        return { ...NOTHING, kind: 'buff', buff, turns, strength };
      }
      if (hero.HP > 50) {
        return { ...NOTHING, kind: 'heal', heal: hero.HP - 50 };
      }
      return cured.length > 0 ? { ...NOTHING, kind: 'cure', cured } : NOTHING;
    },
  );
  return found.outcomes.map(({ value, p }) => ({ ...value, chance: p }));
}

// ---- 中毒 ----

/** 挂上 turns 回合的中毒，一直走到解除，一共受到多少伤害。 */
function poisonTotal(turns: number): number {
  const scene = openScene();
  healthy(scene, BIG);
  const poison = Buff.affect(scene.hero, Poison);
  poison.set(turns);
  while (scene.hero.buff(Poison) !== null) {
    poison.act();
  }
  return BIG - scene.hero.HP;
}

function meatPoison(heroLevel: number) {
  const maxHealth = openScene({ heroLevel }).hero.HT;
  // 和 MysteryMeat 一样：生命上限的五分之一回合。
  const turns = maxHealth / 5;
  return { heroLevel, maxHealth, turns, damage: poisonTotal(turns) };
}

// ---- 植物 ----

/** 把种子种在英雄旁边第二格，让 ch 踩上去。 */
function step(scene: Scene, id: string, ch: Scene['hero'] | Target | null): void {
  const cell = ch === null ? cellAt(scene, 2) : ch.pos;
  // id 是种子的编号，造出来的就是种子。
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  scene.level.plant(itemOf(id) as PlantSeed, cell).activate(ch);
}

function one(ch: Parameters<typeof buffsOn>[0], id: string): BuffOn {
  const found = buffsOn(ch).find((buff) => buff.id === id);
  if (found === undefined) {
    throw new Error(`身上没有 ${id}。`);
  }
  return found;
}

function firebloom() {
  const scene = openScene();
  const target = putTarget(scene);
  step(scene, 'plants.Firebloom.Seed', target);
  scene.level.blobOf(Fire)?.act();
  return { burnTurns: one(target, 'actors.buffs.Burning').turns };
}

// 冰冠花：周围几格结冰，冰冻时长的两端。
function icecap() {
  const at = (roll: number) => {
    const scene = openScene();
    const center = cellAt(scene, 3);
    const width = cellAt(scene, 0, 1) - cellAt(scene, 0);
    const around = [-1, 0, 1].flatMap((y) =>
      [-1, 0, 1].map((x) => putTarget(scene, 3 + x + y * width)),
    );
    const far = putTarget(scene, 5);
    // id 是种子的编号，造出来的就是种子。
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    const plant = scene.level.plant(itemOf('plants.Icecap.Seed') as PlantSeed, center);
    withRandom(new Random(() => roll), () => {
      plant.activate(around[4] ?? null);
    });
    const frozen = [...around, far].filter((target) =>
      buffsOn(target).some((buff) => buff.id === 'actors.buffs.Frost'),
    );
    return { cells: frozen.length, turns: one(around[4] ?? far, 'actors.buffs.Frost').turns ?? 0 };
  };
  const low = at(0);
  const high = at(1 - 1e-9);
  return { cells: low.cells, frostTurns: { min: low.turns, max: high.turns } };
}

function sorrowmoss(depth: number) {
  const scene = openScene({ depth });
  healthy(scene, BIG);
  step(scene, 'plants.Sorrowmoss.Seed', scene.hero);
  const turns = one(scene.hero, 'actors.buffs.Poison').turns ?? 0;
  return { depth, turns, damage: poisonTotal(turns) };
}

function dreamweed() {
  const scene = openScene();
  const target = putTarget(scene);
  step(scene, 'plants.Dreamweed.Seed', target);
  scene.level.blobOf(ConfusionGas)?.act();
  return { vertigoTurns: one(target, 'actors.buffs.Vertigo').turns };
}

function sungrass() {
  const scene = openScene();
  healthy(scene, 100, 1);
  step(scene, 'plants.Sungrass.Seed', scene.hero);
  const health = [...scene.hero.buffs()].find((buff) => classId(buff) === 'plants.Sungrass.Health');
  if (health === undefined) {
    throw new Error('阳春草没有挂上草药疗养。');
  }
  health.act();
  return { healPercent: scene.hero.HP - 1, every: health.cooldown() };
}

function earthroot() {
  const scene = openScene();
  healthy(scene, 100);
  step(scene, 'plants.Earthroot.Seed', scene.hero);
  return { blockPercent: one(scene.hero, 'plants.Earthroot.Armor').strength };
}

function rotberry() {
  const scene = openScene();
  const target = putTarget(scene);
  step(scene, 'plants.Rotberry.Seed', target);
  return { rootsTurns: one(target, 'actors.buffs.Roots').turns };
}

/** 守望者踩到植物得到的树皮护甲占生命上限的比例。 */
function wardenBarkskin(): number {
  const scene = openScene();
  healthy(scene, 90);
  scene.hero.subClass = HeroSubClass.WARDEN;
  step(scene, 'plants.Sungrass.Seed', scene.hero);
  return (one(scene.hero, 'actors.buffs.Barkskin').strength ?? 0) / 90;
}

/** 守望者开局时，植物枯萎掉出种子和露水的概率。 */
function wardenFinds() {
  const found = walk(
    () => {
      const scene = openScene();
      scene.hero.subClass = HeroSubClass.WARDEN;
      return scene;
    },
    (scene) => {
      step(scene, 'plants.Fadeleaf.Seed', null);
      const items = scene.level.heaps.get(cellAt(scene, 2))?.items ?? [];
      const ids = items.map(classId);
      return {
        seed: ids.some((id) => id.startsWith('plants.')),
        dew: ids.includes('items.Dewdrop'),
      };
    },
    { maxBranches: 2000 },
  );
  return {
    wardenSeed: chanceThat(found, (value) => value.seed),
    wardenDew: chanceThat(found, (value) => value.dew),
  };
}

/** 踩倒高草掉出种子和露水的概率，没有草药戒指。 */
function grass() {
  const found = walk(
    () => {
      const scene = openScene();
      const cell = cellAt(scene, 2);
      scene.level.set(cell, Terrain.HIGH_GRASS);
      return { scene, cell };
    },
    ({ scene, cell }) => {
      HighGrass.trample(scene.level, cell, null);
      const ids = (scene.level.heaps.get(cell)?.items ?? []).map(classId);
      return {
        seed: ids.some((id) => id.startsWith('plants.')),
        dew: ids.includes('items.Dewdrop'),
      };
    },
    { maxBranches: 2000 },
  );
  return {
    seed: chanceThat(found, (value) => value.seed),
    dew: chanceThat(found, (value) => value.dew),
  };
}

/** 三颗同样的种子扔进炼金锅，得到对应药水的概率。 */
function alchemy(id: string) {
  // id 是种子的编号。
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  const { alchemyClass } = itemOf(id) as PlantSeed;
  if (alchemyClass === null) {
    throw new Error(`${id} 没有对应的药水。`);
  }
  const potion = idOfClass(alchemyClass);
  const found = walk(
    () => {
      const scene = openScene();
      const seed = itemOf(id);
      seed.setQuantity(3);
      return { heap: scene.level.drop(seed, cellAt(scene, 2)) };
    },
    ({ heap }) => {
      const made = heap.transmute();
      return made === null ? null : classId(made);
    },
  );
  return { potion, chance: chanceThat(found, (made) => made === potion) };
}

function tableChance(table: readonly { id: string; chance: number }[], id: string): number {
  const total = table.reduce((sum, row) => sum + row.chance, 0);
  return (table.find((row) => row.id === id)?.chance ?? 0) / total;
}

function plantEffects(id: string) {
  switch (id) {
    case 'plants.Firebloom.Seed':
      return firebloom();
    case 'plants.Icecap.Seed':
      return icecap();
    case 'plants.Sorrowmoss.Seed':
      return { poison: [1, 5, 10, 15, 20, 25].map(sorrowmoss) };
    case 'plants.Dreamweed.Seed':
      return dreamweed();
    case 'plants.Sungrass.Seed':
      return { heal: sungrass() };
    case 'plants.Earthroot.Seed':
      return { armor: earthroot() };
    case 'plants.Rotberry.Seed':
      return rotberry();
    default:
      return {};
  }
}

// ---- 商店、开局、背包 ----

/** 在当前层画一间商店，返回摆出来卖的东西的编号和价格。 */
function shopStock(depth: number) {
  const scene = openScene({ depth });
  const room = new Room();
  [room.left, room.top, room.right, room.bottom] = [3, 3, 13, 13];
  room.type = RoomType.SHOP;
  room.connected.set(new Room(), new RoomDoor(8, 13));
  paintShop(scene.level, room);
  return [...scene.level.heaps.values()].flatMap((heap) =>
    heap.items.map((item) => ({ id: classId(item), depth, price: buyPrice(item) })),
  );
}

function startingClasses(): Map<string, HeroClass[]> {
  const found = new Map<string, HeroClass[]>();
  for (const heroClass of Object.values(HeroClass).filter((v) => typeof v === 'string')) {
    const scene = openScene({ heroClass, equipped: true });
    for (const item of scene.hero.belongings.backpack) {
      const id = classId(item);
      found.set(id, [...(found.get(id) ?? []), heroClass]);
    }
  }
  return found;
}

function bag(id: string) {
  openScene();
  const made = itemOf(id);
  if (!made.isBag()) {
    throw new TypeError(`${id} 不是背包。`);
  }
  const holder: Bag = made;
  // 物品各页上的条目；种子页上的 plants.* 编号就是种子。
  const items = Object.entries(ANCHORS)
    .filter(([, [page]]) => ITEM_PAGES.includes(page))
    .map(([other]) => other);
  return { size: holder.size, holds: items.filter((other) => holder.grab(itemOf(other))) };
}

// ---- 其他物品 ----

function bombAt(depth: number) {
  const throwAt = () => {
    const scene = openScene({ depth });
    return { scene, target: putTarget(scene, 3) };
  };
  const blast = walk(throwAt, ({ target }) => {
    new Bomb().onThrow(target.pos);
    return target.taken();
  });
  return { depth, damage: rangeOf(blast) };
}

function bomb() {
  const scene = openScene();
  const target = putTarget(scene, 3);
  new Bomb().onThrow(target.pos);
  const quantity = walk(
    () => openScene(),
    () => new Bomb().random().quantity(),
  );
  return {
    damage: SOME_DEPTHS.map(bombAt),
    paralysisTurns: one(target, 'actors.buffs.Paralysis').turns,
    quantity: rangeOf(quantity),
  };
}

function goldAt(depth: number) {
  const amount = walk(
    () => openScene({ depth }),
    () => new Gold().random().quantity(),
    { maxBranches: 1000 },
  );
  return { depth, amount: rangeOf(amount) };
}

function dewAt(depth: number) {
  const heal = (heroClass: HeroClass): number => {
    const scene = openScene({ depth, heroClass });
    healthy(scene, 100, 1);
    new Dewdrop().doPickUp(scene.hero);
    return scene.hero.HP - 1;
  };
  return { depth, heal: heal(HeroClass.ROGUE), huntress: heal(HeroClass.HUNTRESS) };
}

function vialAt(drops: number) {
  const scene = openScene();
  healthy(scene, 100, 0);
  const vial = carried(scene, new DewVial());
  for (let i = 0; i < drops; i += 1) {
    vial.collectDew(new Dewdrop());
  }
  vial.execute(scene.hero, 'DRINK');
  return { drops, percent: scene.hero.HP };
}

function vialSize(): number {
  const scene = openScene();
  const vial = carried(scene, new DewVial());
  let drops = 0;
  while (!vial.isFull()) {
    vial.collectDew(new Dewdrop());
    drops += 1;
  }
  return drops;
}

function beeAt(depth: number) {
  const make = () => {
    openScene({ depth });
    const bee = new Bee();
    bee.spawn(depth);
    return bee;
  };
  const bee = make();
  const damage = walk(make, (made) => made.damageRoll());
  return { depth, health: bee.HT, damage: rangeOf(damage) };
}

function torch() {
  const scene = openScene();
  scene.level.viewDistance = 1;
  scene.hero.viewDistance = 1;
  carried(scene, itemOf('items.Torch')).execute(scene.hero, 'LIGHT');
  return {
    lightTurns: one(scene.hero, 'actors.buffs.Light').turns,
    viewDistance: scene.hero.viewDistance,
  };
}

function weightstone() {
  const factors = (imbue: keyof typeof WeaponImbue) => {
    const scene = openScene();
    const weapon = upgradeTo(new ShortSword(), 0);
    if (imbue !== 'values') {
      weapon.imbue = WeaponImbue[imbue];
    }
    return {
      accuracy: weapon.acuracyFactor(scene.hero),
      delay: weapon.speedFactor(scene.hero),
    };
  };
  const plain = factors('NONE');
  return {
    accuracy: factors('ACCURACY').accuracy / plain.accuracy,
    delay: factors('SPEED').delay / plain.delay,
  };
}

function tome(heroClass: HeroClass) {
  const way = (option: number) => {
    const scene = openScene({ heroClass });
    carried(scene, new TomeOfMastery()).execute(scene.hero, 'READ');
    const question = scene.questions.at(-1);
    if (question === undefined) {
      throw new Error('精通之书没有提问。');
    }
    const before = scene.hero.cooldown();
    answerQuestion(question.id, { option });
    return { way: scene.hero.subClass, turns: scene.hero.cooldown() - before };
  };
  const first = way(0);
  return { heroClass, ways: [first.way, way(1).way], turns: first.turns };
}

function pickaxe() {
  const scene = openScene({ depth: 11 });
  const pick = new Pickaxe();
  const hunger = Buff.affect(scene.hero, Hunger);
  carried(scene, pick);
  scene.level.set(cellAt(scene, 1), Terrain.WALL_DECO);
  const before = Number(Reflect.get(hunger, 'level'));
  const time = scene.hero.cooldown();
  pick.execute(scene.hero, 'MINE');
  const mineTurns = scene.hero.cooldown() - time;
  settle(scene);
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
function goldWanted(): number {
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
function tokensWanted(monks: boolean): number {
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

function phantomFish() {
  const scene = openScene();
  carried(scene, itemOf('items.quest.PhantomFish')).execute(scene.hero, 'EAT');
  return { invisibilityTurns: one(scene.hero, 'actors.buffs.Invisibility').turns };
}

function classWays() {
  const classes = Object.values(HeroClass).filter((v) => typeof v === 'string');
  return { classes: classes.map(tome), furyBelow: Fury.LEVEL };
}

/** 做一个动作花的回合。answer 是动作接着问选哪件物品时的回答。 */
function useTurns(id: string, action: string, answer: Item | null = null): number {
  const scene = openScene();
  healthy(scene, 100, 1);
  const item = carried(scene, itemOf(id));
  if (item instanceof DewVial) {
    item.fill();
  }
  if (answer !== null) {
    carried(scene, answer);
  }
  const before = scene.hero.cooldown();
  item.execute(scene.hero, action);
  const question = scene.questions.at(-1);
  if (answer !== null && question !== undefined) {
    answerQuestion(question.id, { item: itemRef(answer) });
  }
  // 磨刀石选完武器还要选提高哪一项。
  const choice = scene.questions.at(-1);
  if (choice !== question && choice !== undefined) {
    answerQuestion(choice.id, { option: 0 });
  }
  return scene.hero.cooldown() - before;
}

/** 某一个条目特有的数值。 */
const OWN: Readonly<Record<string, () => object>> = {
  'items.food.MysteryMeat': () => ({
    effects: effects('items.food.MysteryMeat', false),
    poison: [1, 6, 11, 16, 21].map(meatPoison),
  }),
  'items.food.FrozenCarpaccio': () => ({
    effects: effects('items.food.FrozenCarpaccio', true),
  }),
  'items.food.Food': () => ({ warriorHeal: warriorHeal() }),
  'items.quest.PhantomFish': phantomFish,
  'items.quest.Pickaxe': pickaxe,
  'items.quest.DarkGold': () => ({ wanted: goldWanted() }),
  'items.quest.DwarfToken': () => ({ golems: tokensWanted(false), monks: tokensWanted(true) }),
  'items.Bomb': bomb,
  'items.Gold': () => ({ amount: SOME_DEPTHS.map(goldAt) }),
  'items.Dewdrop': () => ({ heal: SOME_DEPTHS.map(dewAt) }),
  'items.DewVial': () => ({
    useTurns: useTurns('items.DewVial', 'DRINK'),
    size: vialSize(),
    drink: Array.from({ length: vialSize() }, (_, i) => vialAt(i + 1)),
  }),
  'items.Honeypot': () => ({ bee: SOME_DEPTHS.map(beeAt) }),
  'items.Torch': () => ({ useTurns: useTurns('items.Torch', 'LIGHT'), ...torch() }),
  'items.Weightstone': () => ({
    useTurns: useTurns('items.Weightstone', 'APPLY', new ShortSword()),
    ...weightstone(),
  }),
  'items.ArmorKit': () => ({
    useTurns: useTurns('items.ArmorKit', 'APPLY', new ClothArmor()),
  }),
  'items.LloydsBeacon': () => ({ useTurns: useTurns('items.LloydsBeacon', 'SET') }),
  'items.TomeOfMastery': classWays,
};

// ---- 状态来源 ----

function source(
  buff: string,
  from: string,
  turns: number | Range | null,
  chance = 1,
  extra: Partial<BuffSource> = {},
): BuffSource {
  return {
    buff,
    from,
    turns: typeof turns === 'number' ? { min: turns, max: turns } : turns,
    chance,
    sampled: false,
    condition: null,
    strength: null,
    byLevel: null,
    ...extra,
  };
}

const note = (key: string) => ({ condition: { draft: 'misc-items', key } as const });

export function collect() {
  const shop = SHOP_DEPTHS.flatMap(shopStock);
  const starting = startingClasses();
  const entries = IDS.map((id) => {
    openScene();
    const item = itemOf(id);
    const common = {
      price: item.price(),
      keptOnResurrect: item.unique,
      shop: shop
        .filter((row) => row.id === id)
        .filter((row, i, rows) => rows.findIndex((r) => r.depth === row.depth) === i)
        .map(({ depth, price }) => ({ depth, price })),
      startsWith: starting.get(id) ?? [],
    };
    const eaten = FOODS.includes(id) ? meal(id) : {};
    const food = tableChance(itemChances.FOOD, id);
    const seed = SEEDS.includes(id)
      ? {
          amongSeeds: tableChance(itemChances.SEED, id),
          alchemy: alchemy(id),
          ...plantEffects(id),
        }
      : {};
    return [
      id,
      {
        ...common,
        ...eaten,
        ...(food > 0 && { perFloor: food }),
        ...seed,
        ...OWN[id]?.(),
        ...(BAGS.includes(id) && bag(id)),
      },
    ] as const;
  });

  const byId: Record<string, Entry> = Object.fromEntries(entries);
  const seedTurns = useTurns('plants.Sungrass.Seed', 'PLANT');
  return {
    entries: byId,
    // 不属于某一个种子的几个数，挂在第一种种子下面，扫描说明指到这里。
    plants: {
      id: 'plants.Firebloom.Seed',
      wardenBarkskin: wardenBarkskin(),
      ...wardenFinds(),
      plantTurns: seedTurns,
    },
    grass: grass(),
    buffSources: buffSources(byId),
  };
}

function need<T>(value: T | undefined): T {
  if (value === undefined) {
    throw new Error('状态来源要用的数值没有取到。');
  }
  return value;
}

function buffSources(entries: Readonly<Record<string, Entry>>): BuffSource[] {
  const of = (id: string): Entry => need(entries[id]);
  const eaten = (id: string): BuffSource[] =>
    need(of(id).effects).flatMap((effect) => {
      if (effect.buff === null) {
        return [];
      }
      // 这两种的量随生命上限变。
      if (effect.buff === 'actors.buffs.Poison') {
        return [source(effect.buff, id, null, effect.chance, note('byHealthPoison'))];
      }
      if (effect.buff === 'actors.buffs.Barkskin') {
        return [source(effect.buff, id, null, effect.chance, note('byHealthBarkskin'))];
      }
      return [source(effect.buff, id, effect.turns, effect.chance)];
    });
  const moss = [1, 25].map((depth) => sorrowmoss(depth).turns);
  return [
    ...eaten('items.food.MysteryMeat'),
    ...eaten('items.food.FrozenCarpaccio'),
    source(
      'actors.buffs.Invisibility',
      'items.quest.PhantomFish',
      need(of('items.quest.PhantomFish').invisibilityTurns),
    ),
    source(
      'actors.buffs.Paralysis',
      'items.Bomb',
      need(of('items.Bomb').paralysisTurns),
      1,
      note('bombSurvivor'),
    ),
    source('actors.buffs.Light', 'items.Torch', need(of('items.Torch').lightTurns)),
    source('actors.buffs.Fury', 'items.TomeOfMastery', null, 1, note('tomeFury')),
    source(
      'actors.buffs.Burning',
      'plants.Firebloom.Seed',
      need(of('plants.Firebloom.Seed').burnTurns),
    ),
    source('actors.buffs.Frost', 'plants.Icecap.Seed', need(of('plants.Icecap.Seed').frostTurns)),
    source(
      'actors.buffs.Poison',
      'plants.Sorrowmoss.Seed',
      { min: Math.min(...moss), max: Math.max(...moss) },
      1,
      note('byDepth'),
    ),
    source(
      'actors.buffs.Vertigo',
      'plants.Dreamweed.Seed',
      need(of('plants.Dreamweed.Seed').vertigoTurns),
    ),
    source('plants.Sungrass.Health', 'plants.Sungrass.Seed', null, 1, note('untilMoved')),
    source('plants.Earthroot.Armor', 'plants.Earthroot.Seed', null, 1, note('untilMoved')),
    source(
      'actors.buffs.Roots',
      'plants.Rotberry.Seed',
      need(of('plants.Rotberry.Seed').rootsTurns),
    ),
    // Plant.ts 没有条目，来源写一句话。
    {
      ...source('actors.buffs.Barkskin', '', null),
      from: { draft: 'misc-items', key: 'wardenAnyPlant' },
    },
  ];
}

export interface Entry {
  price: number;
  keptOnResurrect: boolean;
  shop: { depth: number; price: number }[];
  startsWith: HeroClass[];
  restores?: number;
  eatTurns?: number;
  perFloor?: number;
  amongSeeds?: number;
  alchemy?: { potion: string; chance: number };
  effects?: (Effect & { chance: number })[];
  poison?: {
    depth?: number;
    heroLevel?: number;
    maxHealth?: number;
    turns: number;
    damage: number;
  }[];
  burnTurns?: number;
  cells?: number;
  frostTurns?: Range;
  vertigoTurns?: number;
  heal?:
    | { healPercent: number; every: number }
    | { depth: number; heal: number; huntress: number }[];
  armor?: { blockPercent: number };
  rootsTurns?: number;
  warriorHeal?: number;
  invisibilityTurns?: number;
  strength?: number;
  damage?: Range | { depth: number; damage: Range }[];
  mineTurns?: number;
  mineHunger?: number;
  wanted?: number;
  golems?: number;
  monks?: number;
  paralysisTurns?: number;
  quantity?: Range;
  amount?: { depth: number; amount: Range }[];
  size?: number;
  holds?: string[];
  drink?: { drops: number; percent: number }[];
  bee?: { depth: number; health: number; damage: Range }[];
  lightTurns?: number;
  useTurns?: number;
  viewDistance?: number;
  accuracy?: number;
  delay?: number;
  classes?: { heroClass: HeroClass; ways: HeroSubClass[]; turns: number }[];
  furyBelow?: number;
}
