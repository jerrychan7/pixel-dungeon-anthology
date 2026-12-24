// 药水的取数：真的喝一瓶、扔一瓶，看英雄、靶子和地上发生了什么。

import { itemChances } from '@content/item-chances';
import { ParalyticGas } from '@logic/actors/blobs/ParalyticGas';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Fire } from '@logic/actors/blobs/Fire';
import type { Blob } from '@logic/actors/blobs/Blob';
import { Buff } from '@logic/actors/buffs/Buff';
import { Bleeding } from '@logic/actors/buffs/Bleeding';
import { Burning } from '@logic/actors/buffs/Burning';
import { Cripple } from '@logic/actors/buffs/Cripple';
import { Poison } from '@logic/actors/buffs/Poison';
import { Weakness } from '@logic/actors/buffs/Weakness';
import { HeroClass } from '@logic/actors/hero/HeroClass';
import { classOfId, idOfClass } from '@logic/class-ids';
import { Elemental } from '@logic/actors/mobs/Elemental';
import { Shopkeeper } from '@logic/actors/mobs/npcs/Shopkeeper';
import { Dungeon } from '@logic/Dungeon';
import { Potion } from '@logic/items/potions/Potion';
import type { Item } from '@logic/items/Item';
import { buyPrice } from '@logic/items/trade';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { buffsOn, cellAt, putTarget } from '../core/measure';
import { seededRandom, withRandom } from '../core/random';
import { openScene, place, settle, type Scene } from '../core/scene';
import type { Range } from '../core/types';
import { bounds, observe } from '../core/walk';
import { Random } from '@platform/Random';
import { immune, resisting } from './scrolls';

export const SHOP_DEPTHS: readonly number[] = [6, 11, 16, 21];

export const POTION_IDS: readonly string[] = itemChances.POTION.map(({ id }) => id);

function potion(id: string): Potion {
  const cl = classOfId(id);
  if (cl === null) {
    throw new Error(`没有 ${id}。`);
  }
  const made: unknown = Reflect.construct(cl, []);
  if (!(made instanceof Potion)) {
    throw new TypeError(`${id} 不是药水。`);
  }
  return made;
}

/** 0 到 1 之间取最小和最大时，一个带随机数的量的两端。 */
export function extremes<S>(prepare: () => S, act: (scene: S) => number): Range {
  const [a = 0, b = 0] = [0, 1 - 1e-9].map((u) => {
    const scene = prepare();
    return withRandom(new Random(() => u), () => act(scene));
  });
  return { min: Math.min(a, b), max: Math.max(a, b) };
}

export function prices(make: () => Item, known: boolean) {
  openScene();
  const item = make();
  if (known) {
    item.identify();
  }
  const sell = item.price();
  const shop = SHOP_DEPTHS.map((depth) => {
    Dungeon.depth = depth;
    return { depth, price: buyPrice(item) };
  });
  return { sell, shop };
}

/** 鉴定过的药水在喝或扔以前会不会先问一句。 */
function asks(id: string, action: 'DRINK' | 'THROW'): boolean {
  const scene = openScene();
  const item = potion(id);
  item.identify();
  item.collect(scene.hero.belongings.backpack);
  if (action === 'DRINK') {
    item.execute(scene.hero, 'DRINK');
  } else {
    item.doThrow(scene.hero);
  }
  const [question] = scene.questions;
  return question?.kind === 'dialog';
}

const AILMENTS = [Poison, Cripple, Weakness, Bleeding];

/** 在一个场面里喝一瓶。ailing 时英雄带着几种异常状态、只剩一点生命。 */
function swallow(id: string, ailing: boolean) {
  const scene = openScene({ heroClass: HeroClass.ROGUE, heroLevel: 5 });
  const { hero } = scene;
  hero.HP = 1;
  if (ailing) {
    for (const buff of AILMENTS) {
      Buff.affect(hero, buff);
    }
  }
  const before = { str: hero.STR(), health: hero.HT, level: hero.lvl };
  const item = potion(id);
  item.collect(hero.belongings.backpack);
  withRandom(seededRandom(3), () => {
    item.execute(hero, 'DRINK');
    settle(scene);
  });
  return { hero, item, before };
}

function drink(id: string) {
  const { hero, item, before } = swallow(id, false);
  const sick = swallow(id, true).hero;
  return {
    strength: hero.STR() - before.str,
    maxHealth: hero.HT - before.health,
    fullHealth: hero.HP === hero.HT,
    levels: hero.lvl - before.level,
    cured: AILMENTS.filter((buff) => sick.buff(buff) === null).map((buff) => idOfClass(buff)),
    buffs: buffsOn(hero).filter(({ id: buff }) => !/Regeneration|Hunger/.test(buff)),
    identified: item.isKnown(),
  };
}

/** 扔到空地上。 */
function thrown(id: string) {
  // 盗贼开局不认识任何药水。
  const scene = openScene({ heroClass: HeroClass.ROGUE });
  const item = potion(id);
  const cell = cellAt(scene, 6);
  item.onThrow(cell);
  return {
    identifiedByThrow: item.isKnown(),
    fire: scene.level.blobOf(Fire)?.volume ?? 0,
    toxic: scene.level.blobOf(ToxicGas)?.volume ?? 0,
    paralytic: scene.level.blobOf(ParalyticGas)?.volume ?? 0,
  };
}

function gasOf(scene: Scene, id: string): Blob {
  const type = id.endsWith('ToxicGas')
    ? ToxicGas
    : id.endsWith('ParalyticGas')
      ? ParalyticGas
      : Fire;
  const gas = scene.level.blobs.get(type);
  if (gas === undefined) {
    throw new Error(`${id} 没有放出气体。`);
  }
  return gas;
}

/** 在四面空旷的地上摔碎，一回合一回合走到散尽。 */
function spread(id: string) {
  const scene = openScene();
  potion(id).onThrow(scene.center + 1);
  const gas = gasOf(scene, id);
  let turns = 0;
  let tiles = 0;
  withRandom(seededRandom(7), () => {
    while (gas.volume > 0 && turns < 1000) {
      tiles = Math.max(tiles, gas.cur.filter((v) => v > 0).length);
      gas.act();
      turns += 1;
    }
  });
  return { turns, tiles };
}

// 毒气每回合的伤害和挨打者的生命上限、层数有关。
function toxicDamage() {
  return [1, 6, 11, 16, 21].map((depth) => ({
    depth,
    rows: [20, 50, 100].map((health) => ({
      health,
      damage: bounds(
        () => {
          const scene = openScene({ depth });
          const target = putTarget(scene);
          target.HP = target.HT = health;
          potion('items.potions.PotionOfToxicGas').onThrow(target.pos);
          return { scene, target };
        },
        ({ scene, target }) => {
          gasOf(scene, 'ToxicGas').act();
          return target.taken();
        },
      ),
    })),
  }));
}

function paralysisTurns(): number {
  const scene = openScene();
  const target = putTarget(scene);
  potion('items.potions.PotionOfParalyticGas').onThrow(target.pos);
  gasOf(scene, 'ParalyticGas').act();
  const turns = buffsOn(target).find(({ id }) => id === 'actors.buffs.Paralysis')?.turns;
  if (turns === undefined || turns === null) {
    throw new Error('麻痹气没有麻痹靶子。');
  }
  return turns;
}

function burning() {
  const make = () => {
    const scene = openScene();
    const target = putTarget(scene);
    Buff.affect(target, Burning).reignite(target);
    const buff = target.buff(Burning);
    if (buff === null) {
      throw new Error('没有烧起来。');
    }
    return { target, buff };
  };
  const act = ({ target, buff }: ReturnType<typeof make>): number => {
    buff.act();
    return target.taken();
  };
  const [turns = null] = buffsOn(make().target).map(({ turns: n }) => n);
  return {
    turns,
    damage: { min: observe(make, act, 'min').value, max: observe(make, act, 'max').value },
  };
}

/** 冰冻摔碎后结冰的范围和时长。 */
function freezing() {
  const scene = openScene();
  const center = scene.center + 6;
  potion('items.potions.PotionOfFrost').onThrow(center);
  const cells = scene.events.flatMap((event) =>
    event.kind === 'particles' && event.name === 'snow' ? [event.at] : [],
  );
  const reach = Math.max(
    ...cells.map((at) => ('cell' in at ? LevelGrid.distance(center, at.cell) : 0)),
  );
  const turns = extremes(
    () => putTarget(openScene()),
    (target) => {
      potion('items.potions.PotionOfFrost').onThrow(target.pos);
      return buffsOn(target).find(({ id }) => id === 'actors.buffs.Frost')?.turns ?? 0;
    },
  );
  return { reach, tiles: cells.length, turns };
}

/** 被冻住时先挨打的火焰元素挨多少。 */
function frozenElemental(): Range {
  return extremes(
    () => place(new Elemental(), openScene().center + 6),
    (target) => {
      potion('items.potions.PotionOfFrost').onThrow(target.pos);
      return target.HT - target.HP;
    },
  );
}

/** 净化摔碎后清掉毒气的范围。 */
function purifying() {
  const scene = openScene();
  const center = scene.center + 6;
  const around: number[] = [];
  for (let cell = 0; cell < LevelGrid.LENGTH; cell += 1) {
    if (LevelGrid.distance(center, cell) <= 8 && LevelGrid.solid[cell] === false) {
      around.push(cell);
    }
  }
  const gas = new ToxicGas();
  scene.level.blobs.set(ToxicGas, gas);
  for (const cell of around) {
    gas.seed(cell, 100);
  }
  potion('items.potions.PotionOfPurity').onThrow(center);
  const cleared = around.filter((cell) => gas.cur[cell] === 0);
  return { reach: Math.max(...cleared.map((cell) => LevelGrid.distance(center, cell))) };
}

/** 生物扔过去会不会有什么事：靶子挨了多少、挂上什么。 */
function hitsCreature(id: string): boolean {
  const scene = openScene();
  const target = putTarget(scene);
  potion(id).onThrow(target.pos);
  const blobs = [...scene.level.blobs.values()].some((blob) => blob.volume > 0);
  return blobs || target.taken() > 0 || [...target.buffs()].length > 0;
}

/** 在店主脚边摔碎，走一回合气体和火以后店主还在不在。 */
function drivesShopkeeperOff(id: string): boolean {
  const scene = openScene({ depth: 6 });
  const cell = scene.center + 5;
  place(new Shopkeeper(), cell);
  potion(id).onThrow(cell);
  withRandom(seededRandom(4), () => {
    for (const blob of scene.level.blobs.values()) {
      blob.act();
    }
  });
  return ![...scene.level.mobs].some((mob) => mob instanceof Shopkeeper);
}

export function collectPotions() {
  const weights = itemChances.POTION.reduce((sum, { chance }) => sum + chance, 0);
  return Object.fromEntries(
    itemChances.POTION.map(({ id, chance }) => [
      id,
      {
        chance: chance / weights,
        ...prices(() => potion(id), true),
        asksBeforeDrink: asks(id, 'DRINK'),
        asksBeforeThrow: asks(id, 'THROW'),
        drink: drink(id),
        thrown: thrown(id),
        affects: hitsCreature(id),
        shopkeeperLeaves: drivesShopkeeperOff(id),
      },
    ]),
  );
}

export function collectEffects() {
  return {
    toxic: {
      ...spread('items.potions.PotionOfToxicGas'),
      damage: toxicDamage(),
      immune: immune('actors.blobs.ToxicGas'),
      resists: resisting('actors.blobs.ToxicGas'),
    },
    paralytic: {
      ...spread('items.potions.PotionOfParalyticGas'),
      paralysis: paralysisTurns(),
      immune: immune('actors.buffs.Paralysis'),
    },
    flame: {
      ...spread('items.potions.PotionOfLiquidFlame'),
      burning: burning(),
      immune: immune('actors.buffs.Burning'),
      resists: resisting('actors.buffs.Burning'),
    },
    frost: {
      ...freezing(),
      immune: immune('actors.buffs.Frost'),
      elemental: frozenElemental(),
    },
    purity: purifying(),
  };
}
