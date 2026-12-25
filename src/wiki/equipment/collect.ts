// 武器和护甲的取数。数都从规则代码里试出来：造出物品、强化、让英雄拿着或穿着它。

import { glyphChances } from '@content/glyphs';
import { itemChances } from '@content/item-chances';
import { Fury } from '@logic/actors/buffs/Fury';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { Statue } from '@logic/actors/mobs/Statue';
import { HeroSubClass } from '@logic/actors/hero/HeroSubClass';
import { idOfClass } from '@logic/class-ids';
import { Dungeon } from '@logic/Dungeon';
import { Armor } from '@logic/items/armor/Armor';
import { ClassArmor } from '@logic/items/armor/ClassArmor';
import { AutoRepair } from '@logic/items/armor/glyphs/AutoRepair';
import { HeapType } from '@logic/items/HeapType';
import type { Item } from '@logic/items/Item';
import { buyPrice } from '@logic/items/trade';
import { Boomerang } from '@logic/items/weapon/missiles/Boomerang';
import { MailArmor } from '@logic/items/armor/MailArmor';
import { MeleeWeapon } from '@logic/items/weapon/melee/MeleeWeapon';
import { Sword } from '@logic/items/weapon/melee/Sword';
import { MissileWeapon } from '@logic/items/weapon/missiles/MissileWeapon';
import { Weapon, WeaponImbue } from '@logic/items/weapon/Weapon';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Room, RoomDoor } from '@logic/levels/Room';
import { paint as paintRatKing } from '@logic/levels/painters/RatKingPainter';
import { paint as paintShop } from '@logic/levels/painters/ShopPainter';
import { answerQuestion } from '@logic/questions';
import { itemOf } from '../core/game';
import { buffsOn, cellAt, putTarget, upgradeTo } from '../core/measure';
import { openScene, type Scene, settle } from '../core/scene';
import type { BuffSource, EntryId, Range, TextRef } from '../core/types';
import { bounds, rangeOf, walk } from '../core/walk';

const MELEE = 'items.weapon.melee.';
const MISSILES = 'items.weapon.missiles.';

export const MELEE_IDS: readonly EntryId[] = [
  'Dagger',
  'Knuckles',
  'ShortSword',
  'Quarterstaff',
  'Spear',
  'Mace',
  'Sword',
  'Longsword',
  'BattleAxe',
  'WarHammer',
  'Glaive',
].map((name) => MELEE + name);

export const MISSILE_IDS: readonly EntryId[] = [
  'Dart',
  'Boomerang',
  'Shuriken',
  'IncendiaryDart',
  'CurareDart',
  'Javelin',
  'Tamahawk',
].map((name) => MISSILES + name);

export const ARMOR_IDS: readonly EntryId[] = [
  'ClothArmor',
  'LeatherArmor',
  'MailArmor',
  'ScaleArmor',
  'PlateArmor',
].map((name) => `items.armor.${name}`);

export const CLASS_ARMORS = [
  { id: 'items.armor.WarriorArmor', heroClass: HeroClass.WARRIOR },
  { id: 'items.armor.MageArmor', heroClass: HeroClass.MAGE },
  { id: 'items.armor.RogueArmor', heroClass: HeroClass.ROGUE },
  { id: 'items.armor.HuntressArmor', heroClass: HeroClass.HUNTRESS },
] as const;

/** 表里列出的强化等级，负数是劣化的。 */
export const LEVELS: readonly number[] = [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function weaponOf(id: EntryId): Weapon {
  const item = itemOf(id);
  if (!(item instanceof Weapon)) {
    throw new TypeError(`${id} 不是武器。`);
  }
  return item;
}

function armorOf(id: EntryId): Armor {
  const item = itemOf(id);
  if (!(item instanceof Armor)) {
    throw new TypeError(`${id} 不是护甲。`);
  }
  return item;
}

function atLevel<T extends Item>(item: T, level: number): T {
  return level >= 0 ? upgradeTo(item, level) : item.degradeBy(-level);
}

// 减出来的负数打到目标身上按 0 算。
function damageOf(weapon: Weapon): Range {
  return { min: Math.max(0, weapon.min()), max: Math.max(0, weapon.max()) };
}

function weaponRow(id: EntryId, level: number) {
  openScene();
  const weapon = atLevel(weaponOf(id), level);
  return {
    level,
    strength: weapon.STR,
    damage: damageOf(weapon),
    // 没强化过的和劣化的不会磨损。
    durability: level > 0 ? weapon.maxDurability() : null,
    price: weapon.price(),
  };
}

function armorRow(id: EntryId, level: number) {
  openScene();
  const armor = atLevel(armorOf(id), level);
  const blocks = Math.max(0, armor.DR());
  const price = armor.price();
  armor.inscribeWith(null);
  const durability = level > 0 ? armor.maxDurability() : null;
  return {
    level,
    strength: armor.STR,
    blocks,
    // 带任意一种刻印时减伤都多一档。
    blocksWithGlyph: Math.max(0, inscribedDR(id, level)),
    durability,
    price,
  };
}

function inscribedDR(id: EntryId, level: number): number {
  openScene();
  const armor = atLevel(armorOf(id), level);
  armor.inscribe();
  return armor.DR();
}

function weaponBase(id: EntryId) {
  openScene();
  const weapon = weaponOf(id);
  return { strength: weapon.STR, accuracy: weapon.ACU, attackTime: weapon.DLY };
}

function melee(id: EntryId) {
  return {
    ...weaponBase(id),
    levels: LEVELS.map((level) => weaponRow(id, level)),
  };
}

function foundQuantity(id: EntryId): Range {
  return rangeOf(
    walk(
      () => {
        openScene();
        return weaponOf(id);
      },
      (weapon) => weapon.random().quantity(),
    ),
  );
}

/** 命中一次以后目标身上多出的状态。 */
function statusOnHit(id: EntryId, damage: number) {
  const scene = openScene({ heroClass: HeroClass.HUNTRESS });
  const target = putTarget(scene);
  const weapon = weaponOf(id);
  // 回旋镖当成投出去的话会走飞回来的那一段，这里只看它挂什么状态。
  const thrown = weapon instanceof MissileWeapon && !(weapon instanceof Boomerang);
  scene.hero.rangedWeapon = thrown ? weapon : null;
  weapon.proc(scene.hero, target, damage);
  return buffsOn(target);
}

const PROC_DAMAGE = 7;

function missile(id: EntryId) {
  openScene();
  const weapon = weaponOf(id);
  const statuses = statusOnHit(id, PROC_DAMAGE);
  const of = (name: string) => statuses.find((buff) => buff.id === `actors.buffs.${name}`);
  const bleeding = of('Bleeding');
  const boomerang = weapon instanceof Boomerang;
  return {
    ...weaponBase(id),
    damage: damageOf(weapon),
    // 单件的卖价；回旋镖不值钱。
    price: weapon.price() / Math.max(1, weapon.quantity()),
    quantity: boomerang ? null : foundQuantity(id),
    paralysis: of('Paralysis')?.turns ?? null,
    cripple: of('Cripple')?.turns ?? null,
    burning: of('Burning')?.turns ?? null,
    bleedingEqualsDamage: bleeding === undefined ? null : bleeding.strength === PROC_DAMAGE,
    levels: boomerang ? LEVELS.map((level) => weaponRow(id, level)) : null,
  };
}

function armor(id: EntryId) {
  openScene();
  return {
    strength: armorOf(id).STR,
    levels: LEVELS.map((level) => armorRow(id, level)),
  };
}

// 力量差多少时，拿 sword 的英雄命中和出手速度变成原来的几倍。
function heldShort(missing: number) {
  const scene = openScene();
  const weapon = weaponOf(`${MELEE}Sword`);
  weapon.STR = scene.hero.STR() + missing;
  return {
    missing,
    accuracy: weapon.acuracyFactor(scene.hero) / weapon.ACU,
    attackTime: weapon.speedFactor(scene.hero) / weapon.DLY,
  };
}

function wornShort(missing: number) {
  const scene = openScene({ heroClass: HeroClass.ROGUE });
  const { hero } = scene;
  // 闪避是整数，基础值设大了取整才不影响倍数。
  Reflect.set(hero, 'defenseSkillValue', 1_000_000);
  const suit = armorOf('items.armor.MailArmor');
  hero.belongings.armor = suit;
  suit.STR = hero.STR();
  const dodge = hero.defenseSkill(hero);
  const speed = hero.speed();
  suit.STR = hero.STR() + missing;
  return {
    missing,
    dodge: hero.defenseSkill(hero) / dodge,
    moveSpeed: hero.speed() / speed,
  };
}

// 盗贼穿着力量有富余的护甲时，闪避值多出的数和升一级多出的数。
function rogueSpare(spare: number) {
  const skill = (strength: number, level: number): number => {
    const scene = openScene({ heroClass: HeroClass.ROGUE, heroLevel: level });
    const suit = armorOf('items.armor.ClothArmor');
    scene.hero.belongings.armor = suit;
    suit.STR = scene.hero.STR() - strength;
    return scene.hero.defenseSkill(scene.hero);
  };
  return { spare, perPoint: (skill(spare, 1) - skill(0, 1)) / spare / (skill(0, 2) - skill(0, 1)) };
}

/** 力量有富余时多出的伤害：最小和最大各多多少。 */
function excess(heroClass: HeroClass, thrown: boolean, spare: number): Range {
  const roll = (extra: number): Range =>
    bounds(
      () => {
        const scene = openScene({ heroClass });
        const weapon = weaponOf(thrown ? `${MISSILES}Javelin` : `${MELEE}Sword`);
        weapon.STR = scene.hero.STR() - extra;
        scene.hero.rangedWeapon = weapon instanceof MissileWeapon ? weapon : null;
        return { scene, weapon };
      },
      ({ scene, weapon }) => weapon.damageRoll(scene.hero),
    );
  const base = roll(0);
  const more = roll(spare);
  return { min: more.min - base.min, max: more.max - base.max };
}

/** 投掷时算命中要比标出的力量需求多（正数）或少（负数）几点。 */
function thrownNeed(heroClass: HeroClass, factor: 'acuracyFactor' | 'speedFactor'): number {
  const scene = openScene({ heroClass });
  const weapon = weaponOf(`${MISSILES}Javelin`);
  const at = (offset: number): number => {
    weapon.STR = scene.hero.STR() + offset;
    return weapon[factor](scene.hero);
  };
  const full = at(-20);
  let offset = 10;
  while (at(offset) !== full) {
    offset -= 1;
  }
  return -offset;
}

function adjacentAccuracy(): number {
  const skill = (distance: number): number => {
    const scene = openScene();
    const target = putTarget(scene, distance);
    Reflect.set(scene.hero, 'attackSkillValue', 1_000_000);
    const weapon = weaponOf(`${MISSILES}Javelin`);
    weapon.STR = scene.hero.STR();
    scene.hero.rangedWeapon = weapon instanceof MissileWeapon ? weapon : null;
    return scene.hero.attackSkill(target);
  };
  return skill(1) / skill(2);
}

// 强化到 level 级、带附魔的东西再升一级时丢掉附魔的概率。
function lossChance(make: () => Weapon | Armor, level: number): number {
  const kept = walk(
    () => {
      openScene();
      const item = upgradeTo(make(), level);
      if (item instanceof Weapon) {
        item.enchant();
      } else {
        item.inscribe();
      }
      return item;
    },
    (item) => {
      item.upgrade();
      return item instanceof Weapon ? item.isEnchanted() : item.isInscribed();
    },
  );
  return kept.outcomes.reduce((sum, { value, p }) => (value ? sum : sum + p), 0);
}

// 挨打多少次以后知道等级。
function hitsToIdentify(kind: 'weapon' | 'armor'): number {
  const scene = openScene();
  // 不经过 itemOf：要没鉴定过的。
  const item = kind === 'weapon' ? new Sword() : new MailArmor();
  const target = putTarget(scene);
  let hits = 0;
  while (!item.levelKnown && hits < 1000) {
    if (item instanceof Weapon) {
      item.proc(scene.hero, target, 1);
    } else {
      item.proc(target, scene.hero, 1);
    }
    hits += 1;
  }
  return hits;
}

// 捡到的近战武器或护甲可能是什么样子。
function randomState(id: EntryId) {
  // 场面只摆一次：random() 只改这件物品。分支有上千个，每个都重摆场面太慢。
  openScene();
  const found = walk(
    () => itemOf(id),
    (item) => {
      item.random();
      const special =
        (item instanceof Weapon && item.isEnchanted()) ||
        (item instanceof Armor && item.isInscribed());
      return { level: item.level(), cursed: item.cursed, special };
    },
    { maxBranches: 5000, floatCuts: [0.4] },
  );
  const byLevel = new Map<number, number>();
  for (const { value, p } of found.outcomes) {
    byLevel.set(value.level, (byLevel.get(value.level) ?? 0) + p);
  }
  return {
    levels: [...byLevel]
      .toSorted(([a], [b]) => a - b)
      .map(([level, chance]) => ({ level, chance })),
    cursedIffDegraded: found.outcomes.every(({ value }) => value.cursed === value.level < 0),
    special: found.outcomes.reduce((sum, { value, p }) => (value.special ? sum + p : sum), 0),
  };
}

function imbued(imbue: WeaponImbue) {
  const scene = openScene();
  const weapon = weaponOf(`${MELEE}Sword`);
  weapon.STR = scene.hero.STR();
  weapon.imbue = imbue;
  return {
    accuracy: weapon.acuracyFactor(scene.hero) / weapon.ACU,
    attackTime: weapon.speedFactor(scene.hero) / weapon.DLY,
  };
}

// 带附魔的剑卖价是不带的几倍。
function enchantedPrice(): number {
  openScene();
  const weapon = weaponOf(`${MELEE}Sword`);
  const plain = weapon.price();
  weapon.enchant();
  return weapon.price() / plain;
}

// 换装备花的回合：空手时穿上，和手上已经有一件时换一件。
function equipTime(make: () => Weapon | Armor, swap: boolean): number {
  const scene = openScene();
  const { hero } = scene;
  hero.STRValue = 100;
  if (swap) {
    const old = make();
    old.doEquip(hero);
  }
  const before = hero.cooldown();
  make().doEquip(hero);
  return hero.cooldown() - before;
}

// 打坏以前能用几次。
function durabilityAt(make: () => Weapon | Armor) {
  return Array.from({ length: 20 }, (_, i) => {
    const level = i + 1;
    openScene();
    return { level, hits: upgradeTo(make(), level).maxDurability() };
  });
}

// 雕像手里的武器：造很多个看它的样子。
function statueWeapons() {
  const seen = [];
  for (let seed = 1; seed <= 60; seed += 1) {
    openScene({ seed, depth: 8 });
    const statue = new Statue();
    const weapon: unknown = Reflect.get(statue, 'weapon');
    if (!(weapon instanceof Weapon)) {
      throw new TypeError('雕像手里不是武器。');
    }
    seen.push(weapon);
  }
  return {
    enchanted: seen.every((weapon) => weapon.isEnchanted()),
    cursed: seen.some((weapon) => weapon.cursed),
    degraded: seen.some((weapon) => weapon.level() < 0),
  };
}

// 自动修复刻印每修一次扣多少金币。
function repairCost(id: EntryId): number {
  const scene = openScene();
  const armor = upgradeTo(armorOf(id), 1);
  armor.inscribeWith(new AutoRepair());
  Dungeon.gold = 1000;
  armor.proc(putTarget(scene), scene.hero, 1);
  return 1000 - Dungeon.gold;
}

// 鼠王房间箱子里的武器和护甲能低到几级。
function ratKingLowest(): number {
  let lowest = 0;
  for (let seed = 1; seed <= 300; seed += 1) {
    openScene({ seed, depth: 5 });
    const room = new Room();
    room.set(8, 8, 16, 16);
    room.connected.set(new Room(), new RoomDoor(8, 12));
    paintRatKing(Dungeon.level, room);
    for (const heap of Dungeon.level.heaps.values()) {
      const item = heap.peek();
      if (item !== null && isGear(item)) {
        lowest = Math.min(lowest, item.level());
      }
    }
  }
  return lowest;
}

function rules() {
  const SHORT = [1, 2, 3, 4];
  const sword = () => weaponOf(`${MELEE}Sword`);
  const mail = () => armorOf('items.armor.MailArmor');
  return {
    ratKingLowest: ratKingLowest(),
    furyShare: Math.round(Fury.LEVEL * 100),
    // 扫描说明里父类的调用处记到短剑和布甲名下。
    weapon: {
      id: `${MELEE}ShortSword`,
      shortOfStrength: SHORT.map(heldShort),
      excessDamage: [1, 2, 3, 4].map((spare) => ({
        spare,
        melee: excess(HeroClass.WARRIOR, false, spare),
        warriorThrown: excess(HeroClass.WARRIOR, true, spare),
        huntressThrown: excess(HeroClass.HUNTRESS, true, spare),
        huntressMelee: excess(HeroClass.HUNTRESS, false, spare),
      })),
      warriorThrownNeed: thrownNeed(HeroClass.WARRIOR, 'acuracyFactor'),
      huntressThrownNeed: thrownNeed(HeroClass.HUNTRESS, 'acuracyFactor'),
      huntressThrownSpeedNeed: thrownNeed(HeroClass.HUNTRESS, 'speedFactor'),
      adjacentAccuracy: adjacentAccuracy(),
      loses: [0, 1, 2, 3, 4, 5].map((level) => ({ level, chance: lossChance(sword, level) })),
      found: randomState(`${MELEE}Sword`),
      hitsToIdentify: hitsToIdentify('weapon'),
      enchantedPrice: enchantedPrice(),
      equipTime: equipTime(sword, false),
      swapTime: equipTime(sword, true),
      durability: durabilityAt(sword),
      statue: statueWeapons(),
      speedImbue: imbued(WeaponImbue.SPEED),
      accuracyImbue: imbued(WeaponImbue.ACCURACY),
      // 随机武器里会出现的。
      randomPool: itemChances.WEAPON.filter(({ chance }) => chance > 0).map(({ id }) => id),
    },
    armor: {
      id: 'items.armor.ClothArmor',
      shortOfStrength: SHORT.map(wornShort),
      roguePerPoint: rogueSpare(4).perPoint,
      loses: [0, 1, 2, 3, 4, 5].map((level) => ({ level, chance: lossChance(mail, level) })),
      found: randomState('items.armor.MailArmor'),
      hitsToIdentify: hitsToIdentify('armor'),
      equipTime: equipTime(mail, false),
      swapTime: equipTime(mail, true),
      durability: durabilityAt(mail),
      repairCost: rangeOf({
        outcomes: ARMOR_IDS.map((id) => ({ value: repairCost(id), p: 1 / ARMOR_IDS.length })),
        sampled: false,
      }),
      glyphCount: glyphChances.length,
    },
  };
}

// 用职业护甲的特殊技能：看生命花掉多少、周围的怪物得到什么。
function special(entry: (typeof CLASS_ARMORS)[number]) {
  const prepare = (health: number) => {
    const scene: Scene = openScene({ heroClass: entry.heroClass });
    const { hero } = scene;
    const source = armorOf('items.armor.PlateArmor');
    hero.HT = 300;
    hero.HP = health;
    const suit = ClassArmor.upgrade(hero, source);
    hero.belongings.armor = suit;
    return { scene, suit };
  };
  const run = () => {
    const { scene, suit } = prepare(300);
    // 战士跳到靶子旁边，盗贼瞬移到离靶子远一点的空格。
    const target = putTarget(scene, 4);
    scene.hero.belongings.weapon = weaponOf(`${MELEE}Sword`);
    suit.execute(scene.hero, suit.special());
    const question = scene.questions.at(-1);
    if (question !== undefined) {
      const cell = entry.heroClass === HeroClass.WARRIOR ? cellAt(scene, 3) : cellAt(scene, 0, 3);
      answerQuestion(question.id, { cell });
    }
    settle(scene);
    return { scene, target };
  };
  const { scene, target } = run();
  const turns = (name: string): number | null =>
    buffsOn(target).find((buff) => buff.id === `actors.buffs.${name}`)?.turns ?? null;
  const lost = (300 - scene.hero.HP) / 300;

  // 能用技能的最低生命。
  let minimum = 0;
  let used = false;
  while (!used && minimum < 10) {
    minimum += 1;
    const low = prepare(minimum);
    used = low.suit.actions(low.scene.hero).includes(low.suit.special());
  }

  return {
    healthCost: lost,
    minimumHealth: minimum,
    paralysis: turns('Paralysis'),
    burning: turns('Burning'),
    roots: turns('Roots'),
    blindness: turns('Blindness'),
    fury: entry.heroClass === HeroClass.WARRIOR ? berserkerFury() : null,
    // 幻影刀刃打到每个看得见的敌人身上。
    hitsEveryEnemy: entry.heroClass === HeroClass.HUNTRESS ? target.hits.length > 0 : null,
  };
}

// 狂战士跳完生命够低时立刻进入狂怒。
function berserkerFury(): boolean {
  const scene = openScene({ heroClass: HeroClass.WARRIOR });
  const { hero } = scene;
  hero.subClass = HeroSubClass.BERSERKER;
  const suit = ClassArmor.upgrade(hero, armorOf('items.armor.ClothArmor'));
  hero.belongings.armor = suit;
  hero.HT = 100;
  hero.HP = 50;
  suit.execute(hero, suit.special());
  const question = scene.questions.at(-1);
  if (question === undefined) {
    throw new Error('跳跃没有请玩家选格子。');
  }
  answerQuestion(question.id, { cell: cellAt(scene, 3) });
  settle(scene);
  return buffsOn(hero).some((buff) => buff.id === 'actors.buffs.Fury');
}

// 用不同的原护甲做出的职业护甲。
function madeFrom() {
  return ARMOR_IDS.map((source) => ({
    source,
    levels: [0, 1, 2, 3].map((level) => {
      const scene = openScene();
      const made = ClassArmor.upgrade(scene.hero, upgradeTo(armorOf(source), level));
      return { level, strength: made.STR, blocks: made.DR() };
    }),
  }));
}

function idOfItem(item: Item): EntryId {
  return idOfClass(item.constructor);
}

const isGear = (item: Item): boolean => item instanceof Weapon || item instanceof Armor;

function starting() {
  return HeroClass.values.map((heroClass) => {
    const { hero } = openScene({ heroClass, equipped: true });
    const { weapon, armor: suit, backpack } = hero.belongings;
    const items = [weapon, suit, ...backpack.items].filter(
      (item): item is NonNullable<typeof item> => item !== null && isGear(item),
    );
    return {
      heroClass,
      items: items.map((item) => ({ item: idOfItem(item), quantity: item.quantity() })),
    };
  });
}

const SHOP_SEEDS = 40;

// 把商店画很多次，收集在卖的武器和护甲。抽样只用来找出有哪些候选，概率按候选件数算。
function shopStock(depth: number) {
  const seen = new Map<EntryId, { price: number; times: number }>();
  for (let seed = 1; seed <= SHOP_SEEDS; seed += 1) {
    openScene({ depth, seed });
    const room = new Room();
    room.set(8, 8, 20, 20);
    room.connected.set(new Room(), new RoomDoor(8, 14));
    paintShop(Dungeon.level, room);
    for (let cell = 0; cell < LevelGrid.LENGTH; cell += 1) {
      const heap = Dungeon.level.heaps.get(cell);
      const item = heap?.type === HeapType.FOR_SALE ? heap.peek() : null;
      if (item !== null && isGear(item)) {
        const id = idOfItem(item);
        seen.set(id, { price: buyPrice(item), times: (seen.get(id)?.times ?? 0) + 1 });
      }
    }
  }
  // 每层的武器和护甲里，不是每次都出现的那几件是规则里「随机取一件」的候选，几件就是几分之一。
  const choices = [...seen.values()].filter(({ times }) => times < SHOP_SEEDS).length;
  return [...seen]
    .map(([item, { price, times }]) => ({
      item,
      depth,
      price,
      outOf: times < SHOP_SEEDS ? choices : 1,
    }))
    .toSorted((a, b) => a.item.localeCompare(b.item, 'en'));
}

// 有武器或护甲卖的商店所在的层。
const SHOP_DEPTHS = [6, 11, 16, 21];

function source(
  buff: string,
  from: EntryId,
  turns: number | null,
  condition: TextRef | null = null,
): BuffSource {
  return {
    buff: `actors.buffs.${buff}`,
    from,
    turns: turns === null ? null : { min: turns, max: turns },
    chance: 1,
    sampled: false,
    condition,
    strength: null,
    byLevel: null,
  };
}

type Missile = ReturnType<typeof missile>;
type Special = ReturnType<typeof special>;

function buffSources(
  missiles: Readonly<Record<EntryId, Missile>>,
  classArmors: Readonly<Record<EntryId, Special>>,
): BuffSource[] {
  const found: BuffSource[] = [];
  for (const [id, data] of Object.entries(missiles)) {
    if (data.paralysis !== null) {
      found.push(source('Paralysis', id, data.paralysis));
    }
    if (data.cripple !== null) {
      found.push(source('Cripple', id, data.cripple));
    }
    if (data.burning !== null) {
      found.push(source('Burning', id, data.burning));
    }
    if (data.bleedingEqualsDamage !== null) {
      found.push(source('Bleeding', id, null, { draft: 'equipment', key: 'bleedingFromDamage' }));
    }
  }
  for (const [id, data] of Object.entries(classArmors)) {
    for (const [buff, turns] of [
      ['Paralysis', data.paralysis],
      ['Burning', data.burning],
      ['Roots', data.roots],
      ['Blindness', data.blindness],
    ] as const) {
      if (turns !== null) {
        found.push(source(buff, id, turns));
      }
    }
    if (data.fury === true) {
      found.push(source('Fury', id, null, { draft: 'equipment', key: 'furyCondition' }));
    }
  }
  return found;
}

export function collect() {
  const byId = <T>(ids: readonly EntryId[], take: (id: EntryId) => T): Record<EntryId, T> =>
    Object.fromEntries(ids.map((id) => [id, take(id)]));
  const missiles = byId(MISSILE_IDS, missile);
  const classArmors = Object.fromEntries(CLASS_ARMORS.map((entry) => [entry.id, special(entry)]));
  return {
    rules: rules(),
    melee: byId(
      MELEE_IDS.filter((id) => weaponOf(id) instanceof MeleeWeapon),
      melee,
    ),
    missiles,
    armors: byId(ARMOR_IDS, armor),
    classArmors,
    madeFrom: madeFrom(),
    starting: starting(),
    shops: SHOP_DEPTHS.flatMap(shopStock),
    buffSources: buffSources(missiles, classArmors),
  };
}
