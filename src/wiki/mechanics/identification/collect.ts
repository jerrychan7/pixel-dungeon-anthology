// 鉴定页的数。每一条都在场面里照玩家的做法做一遍，看物品的哪些信息变成已知。

import { ringLooks, wandLooks } from '@content/item-looks';
import { RingBuff, Ring } from '@logic/items/rings/Ring';
import type { Hero } from '@logic/actors/hero/Hero';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { MailArmor } from '@logic/items/armor/MailArmor';
import { Item } from '@logic/items/Item';
import { Potion } from '@logic/items/potions/Potion';
import { RingOfAccuracy } from '@logic/items/rings/RingOfAccuracy';
import { RingOfHaggler } from '@logic/items/rings/RingOfHaggler';
import { RingOfMending } from '@logic/items/rings/RingOfMending';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { ScrollOfMirrorImage } from '@logic/items/scrolls/ScrollOfMirrorImage';
import { Wand } from '@logic/items/wands/Wand';
import { WandOfFirebolt } from '@logic/items/wands/WandOfFirebolt';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { Sword } from '@logic/items/weapon/melee/Sword';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Blob } from '@logic/actors/blobs/Blob';
import { Terrain } from '@logic/levels/Terrain';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { answerQuestion } from '@logic/questions';
import { ANCHORS } from '../../core/anchors';
import { objectOf } from '../../core/game';
import { cellAt, putTarget } from '../../core/measure';
import { openScene, type Scene, settle } from '../../core/scene';
import type { EntryId } from '../../core/types';
import { walk } from '../../core/walk';

export const CLASSES: readonly HeroClass[] = ['WARRIOR', 'MAGE', 'ROGUE', 'HUNTRESS'];

type Looked = Potion | Scroll | Wand | Ring;

function looked(id: EntryId): Looked {
  const made = objectOf(id);
  if (
    made instanceof Potion ||
    made instanceof Scroll ||
    made instanceof Wand ||
    made instanceof Ring
  ) {
    return made;
  }
  throw new TypeError(`${id} 没有随机的外观。`);
}

// 这一页上有随机外观那一类的条目；灭绝卷轴和它们同页，但不是卷轴的子类。
function idsOn(page: string): EntryId[] {
  openScene();
  return Object.entries(ANCHORS)
    .filter(([, [found]]) => found === page)
    .map(([id]) => id)
    .filter((id) => {
      const made = objectOf(id);
      return [Potion, Scroll, Wand, Ring].some((kind) => made instanceof kind);
    });
}

const KINDS = ['potions', 'scrolls', 'wands', 'rings'] as const;

/** 女猎手开局什么种类都不认识。 */
function blankScene(visible = true): Scene {
  return openScene({ heroClass: HeroClass.HUNTRESS, equipped: true, visible });
}

// 一类里认出几种以后，剩下的也认出来。
function autoKnown(page: (typeof KINDS)[number]): { kinds: number; after: number } {
  const ids = idsOn(page);
  blankScene();
  const items = ids.map((id) => looked(id)).filter((item) => !item.isKnown());
  // 有的种类不参加外观分配（灭绝卷轴、魔弹法杖），它们一开始就认识。
  const kinds = items.length;
  for (let i = 0; i < kinds; i += 1) {
    items[i]?.setKnown();
    if (items.every((item) => item.isKnown())) {
      return { kinds, after: i + 1 };
    }
  }
  throw new Error(`${page} 认不全。`);
}

// 一类里这局开始时认识的种类。
function knownAt(heroClass: HeroClass): EntryId[] {
  const ids = KINDS.flatMap((page) => idsOn(page));
  openScene({ heroClass, equipped: true });
  return ids.filter((id) => looked(id).isKnown());
}

// 灭绝卷轴、魔弹法杖这类谁开局都认识的不列。女猎手开局什么也不带，她认识的就是这些。
function startKnown() {
  const always = new Set(knownAt(HeroClass.HUNTRESS));
  return CLASSES.map((heroClass) => ({
    heroClass,
    known: knownAt(heroClass).filter((id) => !always.has(id)),
  }));
}

function inBackpack<T extends Item>(scene: Scene, item: T): T {
  item.collect(scene.hero.belongings.backpack);
  return item;
}

function use(scene: Scene, item: Item, action: string): void {
  scene.questions.length = 0;
  item.execute(scene.hero, action);
  settle(scene);
}

function identifiedByDrinking(id: EntryId): boolean {
  const scene = blankScene();
  const potion = inBackpack(scene, looked(id));
  use(scene, potion, 'DRINK');
  return potion.isKnown();
}

// 整层都看得见时传送卷轴找不到落点，会一直找下去，所以场面设成看不见。
function identifiedByReading(id: EntryId): boolean {
  const scene = blankScene(false);
  const scroll = inBackpack(scene, looked(id));
  use(scene, scroll, 'READ');
  return scroll.isKnown();
}

// 扔到看得见、身边没有别人的地方。gas 为真时那里有毒气。
export function identifiedByThrowing(id: EntryId, gas = false): boolean {
  const scene = blankScene();
  const potion = looked(id);
  if (!(potion instanceof Potion)) {
    throw new TypeError(`${id} 不是药水。`);
  }
  const cell = cellAt(scene, 6);
  if (gas) {
    Blob.seed(cell, 100, ToxicGas);
  }
  potion.shatter(cell);
  return potion.isKnown();
}

// 四周都是墙时读镜像卷轴。
function mirrorWithoutRoom(): boolean {
  const scene = blankScene();
  for (const offset of LevelGrid.NEIGHBOURS8) {
    scene.level.set(scene.center + offset, Terrain.WALL);
  }
  const scroll = inBackpack(scene, new ScrollOfMirrorImage());
  use(scene, scroll, 'READ');
  return scroll.isKnown();
}

function zap(scene: Scene, wand: Wand, cell: number): void {
  scene.questions.length = 0;
  wand.execute(scene.hero, 'ZAP');
  const question = scene.questions.at(-1);
  if (question === undefined) {
    throw new Error('没有请玩家选格子。');
  }
  scene.events.length = 0;
  answerQuestion(question.id, { cell });
  settle(scene);
}

function wandFacts() {
  const fresh = () => {
    const scene = blankScene();
    const wand = inBackpack(scene, new WandOfFirebolt());
    return { scene, wand, target: putTarget(scene) };
  };
  const first = fresh();
  zap(first.scene, first.wand, first.target.pos);
  const afterOne = { type: first.wand.isKnown(), level: first.wand.levelKnown };

  const empty = fresh();
  empty.wand.curCharges = 0;
  zap(empty.scene, empty.wand, empty.target.pos);
  const fizzle = { type: empty.wand.isKnown(), level: empty.wand.levelKnown };

  const many = fresh();
  let uses = 0;
  while (!many.wand.isIdentified() && uses < 500) {
    many.wand.curCharges = many.wand.maxCharges;
    zap(many.scene, many.wand, many.target.pos);
    uses += 1;
  }
  return { uses, afterOne, fizzle };
}

function ringBuff(hero: Hero): RingBuff {
  const found = [...hero.buffs()].find((buff) => buff instanceof RingBuff);
  if (!(found instanceof RingBuff)) {
    throw new TypeError('英雄身上没有戒指的效果。');
  }
  return found;
}

function equipped<T extends Item>(heroClass: HeroClass, item: T): T {
  const scene = openScene({ heroClass });
  inBackpack(scene, item);
  use(scene, item, 'EQUIP');
  return item;
}

function ringFacts() {
  const scene = openScene();
  const ring = new RingOfMending();
  scene.hero.belongings.ring1 = ring;
  ring.activate(scene.hero);
  const buff = ringBuff(scene.hero);
  let turns = 0;
  while (!ring.isIdentified() && turns < 5000) {
    buff.act();
    turns += 1;
  }
  // 开下一个场面会换掉认识哪些种类，戴上以后当场读。
  const rogue = equipped(HeroClass.ROGUE, new RingOfMending());
  const rogueKnowsType = rogue.isKnown();
  const rogueKnowsLevel = rogue.levelKnown;
  const other = equipped(HeroClass.WARRIOR, new RingOfMending());
  return {
    turns,
    rogueKnowsType,
    rogueKnowsLevel,
    otherKnowsType: other.isKnown(),
    equipShowsCurse: other.cursedKnown,
  };
}

function weaponAndArmor() {
  const hits = (kind: 'weapon' | 'armor'): number => {
    const scene = openScene({ equipped: true });
    const target = putTarget(scene, 1);
    const item = kind === 'weapon' ? new ShortSword() : new ClothArmor();
    let count = 0;
    while (!item.levelKnown && count < 500) {
      if (item instanceof ShortSword) {
        item.proc(scene.hero, target, 1);
      } else {
        item.proc(target, scene.hero, 1);
      }
      count += 1;
    }
    return count;
  };
  const sword = equipped(HeroClass.WARRIOR, new ShortSword());
  const armor = equipped(HeroClass.WARRIOR, new ClothArmor());
  return {
    weaponHits: hits('weapon'),
    armorHits: hits('armor'),
    equipShows: {
      weaponCurse: sword.cursedKnown,
      weaponLevel: sword.levelKnown,
      armorCurse: armor.cursedKnown,
      armorLevel: armor.levelKnown,
    },
  };
}

/** 喝察觉之井：身上的装备全部鉴定，背包里的只知道有没有诅咒。 */
function awarenessWell() {
  const scene = openScene();
  const worn = new ShortSword();
  scene.hero.belongings.weapon = worn;
  const carried = inBackpack(scene, new Sword());
  scene.hero.belongings.observe();
  return {
    wornIdentified: worn.isIdentified(),
    carried: { curse: carried.cursedKnown, level: carried.levelKnown },
  };
}

type Found = { level: number; cursed: boolean };

function foundAs(make: () => Item, floatCuts: readonly number[]) {
  // 每个分支只造一件新物品，场面开一次就够。
  openScene();
  const distribution = walk<null, Found>(
    () => null,
    () => {
      const item = make();
      item.random();
      return { level: item.level(), cursed: item.cursed };
    },
    { maxBranches: 20_000, floatCuts },
  );
  const chance = (level: number, cursed: boolean): number =>
    Math.round(
      distribution.outcomes.reduce(
        (sum, { value, p }) => (value.level === level && value.cursed === cursed ? sum + p : sum),
        0,
      ) * 10_000,
    ) / 10_000;
  const rows = distribution.outcomes.map(({ value }) => `${value.level}/${value.cursed}`);
  return [...new Set(rows)]
    .map((row) => {
      const [level, cursed] = row.split('/');
      return {
        level: Number(level),
        cursed: cursed === 'true',
        chance: chance(Number(level), cursed === 'true'),
      };
    })
    .toSorted((a, b) => a.level - b.level);
}

// 每低一级差多少。
function degraded() {
  openScene();
  const weapon = [new Sword(), new Sword().degradeBy(1)] as const;
  const armor = [new MailArmor(), new MailArmor().degradeBy(1)] as const;
  const attack = (level: number): number => {
    const { hero } = openScene();
    Reflect.set(hero, 'attackSkillValue', 100_000);
    const ring = new RingOfAccuracy();
    if (level < 0) {
      ring.degradeBy(-level);
    } else {
      ring.upgradeBy(level);
    }
    hero.belongings.ring1 = ring;
    ring.activate(hero);
    return hero.attackSkill(null);
  };
  return {
    weapon: {
      tier: Number(Reflect.get(weapon[0], 'tier')),
      min: weapon[1].min() - weapon[0].min(),
      max: weapon[1].max() - weapon[0].max(),
      strength: weapon[1].STR - weapon[0].STR,
    },
    armor: {
      tier: armor[0].tier,
      block: armor[1].DR() - armor[0].DR(),
      strength: armor[1].STR - armor[0].STR,
    },
    accuracy: Math.round((attack(-2) / attack(0)) * 1000) / 1000,
  };
}

// 遗骨里的装备等级上限是 (层数 − plus) × times ÷ per 向下取整再加 plus。公式写在 Bones 里，
// 测试逐层和它比。
const BONES_LIMIT = { times: 3, per: 5, plus: 1 } as const;

export function collect() {
  const potions = idsOn('potions');
  const scrolls = idsOn('scrolls');
  return {
    bones: BONES_LIMIT,
    fixedRing: new RingOfHaggler().random().level(),
    looks: { wands: wandLooks.length, rings: ringLooks.length },
    auto: {
      potions: autoKnown('potions'),
      scrolls: autoKnown('scrolls'),
      wands: autoKnown('wands'),
      rings: autoKnown('rings'),
    },
    start: startKnown(),
    drinking: potions.filter((id) => identifiedByDrinking(id)),
    throwing: potions.map((id) => ({
      id,
      identified: identifiedByThrowing(id),
      inGas: identifiedByThrowing(id, true),
    })),
    reading: scrolls.filter((id) => identifiedByReading(id)),
    mirrorWithoutRoom: mirrorWithoutRoom(),
    wand: wandFacts(),
    ring: ringFacts(),
    gear: weaponAndArmor(),
    well: awarenessWell(),
    found: {
      weapon: foundAs(() => new ShortSword(), [0.4]),
      armor: foundAs(() => new ClothArmor(), [0.4]),
      ring: foundAs(() => new RingOfMending(), [0.3]),
      wand: foundAs(() => new WandOfFirebolt(), [0.15, 0.5]),
    },
    degraded: degraded(),
  };
}

export type Identification = ReturnType<typeof collect>;
