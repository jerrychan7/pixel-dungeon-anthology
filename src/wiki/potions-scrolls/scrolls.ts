// 卷轴的取数：真的读一张，看视野里的靶子、店主、任务角色和英雄身上发生了什么。

import { itemChances } from '@content/item-chances';
import { ToxicGas } from '@logic/actors/blobs/ToxicGas';
import { Burning } from '@logic/actors/buffs/Burning';
import { MirrorImage } from '@logic/actors/mobs/npcs/MirrorImage';
import { Ghost } from '@logic/actors/mobs/npcs/Ghost';
import { Shopkeeper } from '@logic/actors/mobs/npcs/Shopkeeper';
import { Wandmaker } from '@logic/actors/mobs/npcs/Wandmaker';
import { Goo } from '@logic/actors/mobs/Goo';
import { Mob } from '@logic/actors/mobs/Mob';
import { Rat } from '@logic/actors/mobs/Rat';
import { Skeleton } from '@logic/actors/mobs/Skeleton';
import { classOfId } from '@logic/class-ids';
import { Dungeon } from '@logic/Dungeon';
import type { Heap } from '@logic/items/Heap';
import { HeapType } from '@logic/items/HeapType';
import { Item } from '@logic/items/Item';
import { Armor } from '@logic/items/armor/Armor';
import { ClothArmor } from '@logic/items/armor/ClothArmor';
import { InventoryScroll } from '@logic/items/scrolls/InventoryScroll';
import { Weapon } from '@logic/items/weapon/Weapon';
import { Food } from '@logic/items/food/Food';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { ScrollOfWipeOut } from '@logic/items/scrolls/ScrollOfWipeOut';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { ANCHORS } from '../core/anchors';
import { objectOf } from '../core/game';
import { buffsOn, putTarget } from '../core/measure';
import { seededRandom, withRandom } from '../core/random';
import { openScene, place, settle, type Scene } from '../core/scene';
import type { EntryId, Range } from '../core/types';
import { bounds, chanceThat, walk } from '../core/walk';
import { extremes, prices } from './potions';

/** 不同卷轴多出来的字段。没有这种效果的卷轴没有对应的字段。 */
export interface ScrollData {
  readonly chance: number;
  readonly sell: number;
  readonly shop: readonly { readonly depth: number; readonly price: number }[];
  readonly shopkeeperLeaves: boolean;
  readonly immune?: readonly EntryId[];
  readonly resists?: readonly EntryId[];
  readonly turns?: number | null;
  readonly erases?: readonly {
    readonly level: number;
    readonly weapon: number;
    readonly armor: number;
  }[];
  readonly picksItem: boolean;
  readonly damage?: readonly { readonly health: number; readonly damage: Range }[];
  readonly blindHero?: Range;
  readonly blindTarget?: Range;
  readonly images?: number;
  readonly health?: number;
  readonly levels?: number;
  readonly burnChance?: number;
  readonly sleeps?: boolean;
  readonly rageAtFourTiles?: number | null;
  readonly sameAccuracy?: boolean;
  readonly unhurtByGasAndFire?: boolean;
  readonly dies?: Readonly<Record<string, boolean>>;
  readonly experience?: boolean;
  readonly freesSales?: boolean;
  readonly disarmsMimics?: boolean;
  readonly hitsImages: boolean;
  readonly deaf?: readonly EntryId[];
  readonly skeletonBlast?: boolean;
}

export const WIPE_OUT = 'items.scrolls.ScrollOfWipeOut';

export const SCROLL_IDS: readonly string[] = [...itemChances.SCROLL.map(({ id }) => id), WIPE_OUT];

function scroll(id: string): Scroll | ScrollOfWipeOut {
  const cl = classOfId(id);
  const made: unknown = cl === null ? null : Reflect.construct(cl, []);
  if (!(made instanceof Scroll || made instanceof ScrollOfWipeOut)) {
    throw new TypeError(`${id} 不是卷轴。`);
  }
  return made;
}

/** 让英雄读一张，动画和等待都交还。 */
function read(scene: Scene, id: string): void {
  const item = scroll(id);
  item.collect(scene.hero.belongings.backpack);
  withRandom(seededRandom(2), () => {
    item.execute(scene.hero, 'READ');
    settle(scene);
  });
}

// 读了会对视野里的生物动手的几种。传送卷轴在全视野的场面里找不到落点，不能逐种都读。
const ACTS_ON_CREATURES: readonly string[] = ['Challenge', 'Terror', 'Lullaby', 'PsionicBlast'].map(
  (name) => `items.scrolls.ScrollOf${name}`,
);

const CHALLENGE = 'items.scrolls.ScrollOfChallenge';

// 店主只要被加上状态就会离开，商品一起消失。
function drivesShopkeeperOff(id: string): boolean {
  const scene = openScene({ depth: 6 });
  place(new Shopkeeper(), scene.center + 3);
  read(scene, id);
  return ![...scene.level.mobs].some((mob) => mob instanceof Shopkeeper);
}

/** 读了以后视野里一个打不死的靶子身上多了什么。 */
function onTarget(id: string, distance: number) {
  const scene = openScene();
  const target = putTarget(scene, distance);
  read(scene, id);
  return {
    target: buffsOn(target),
    hero: buffsOn(scene.hero).filter(({ id: buff }) => !/Regeneration|Hunger/.test(buff)),
  };
}

const turnsOf = (list: readonly { id: string; turns: number | null }[], buff: string) =>
  list.find(({ id }) => id === `actors.buffs.${buff}`)?.turns ?? null;

/** 怪物、首领和角色里，名单里写着某种东西的那些。 */
function listing(source: string, list: 'immunities' | 'resistances'): EntryId[] {
  openScene();
  const cl = classOfId(source);
  return Object.keys(ANCHORS)
    .filter((id) => id.startsWith('actors.mobs.'))
    .filter((id) => {
      const mob = objectOf(id);
      return mob instanceof Mob && cl !== null && mob[list]().has(cl);
    });
}

export const immune = (source: string): EntryId[] => listing(source, 'immunities');
export const resisting = (source: string): EntryId[] => listing(source, 'resistances');

function lullaby() {
  const { target } = onTarget('items.scrolls.ScrollOfLullaby', 2);
  return {
    sleeps: target.length > 0 || targetAsleep(),
    immune: immune('actors.buffs.Sleep'),
  };
}

// Sleep 挂上就到期，看怪物的状态机。
function targetAsleep(): boolean {
  const scene = openScene();
  const target = putTarget(scene);
  target.state = target.HUNTING;
  read(scene, 'items.scrolls.ScrollOfLullaby');
  return target.state === target.SLEEPEING;
}

/** 读了以后自己的镜像有没有受影响。 */
function reachesImages(id: string): boolean {
  const scene = openScene();
  const image = place(new MirrorImage(), scene.center + 2);
  read(scene, id);
  return (
    !scene.level.mobs.has(image) || image.state === image.SLEEPEING || image.state === image.FLEEING
  );
}

/** 挑战卷轴叫不动的怪物和首领。 */
function deaf(): EntryId[] {
  openScene();
  return Object.entries(ANCHORS)
    .filter(([, [page]]) => page === 'monsters' || page === 'bosses')
    .map(([id]) => id)
    .filter((id) => {
      const mob = objectOf(id);
      // 覆盖了 beckon 的类不理会召唤。
      return (
        mob instanceof Mob && Reflect.get(mob, 'beckon') !== Reflect.get(Mob.prototype, 'beckon')
      );
    });
}

// 骷髅死时爆炸，灭绝卷轴杀掉身边的骷髅时英雄会不会掉血。
function skeletonBlast(): boolean {
  const scene = openScene();
  scene.hero.HP = scene.hero.HT = 1000;
  place(new Skeleton(), scene.center + 1);
  read(scene, WIPE_OUT);
  return scene.hero.HP < 1000;
}

function psionic() {
  const blind = (on: 'hero' | 'target'): Range =>
    extremes(
      () => {
        const scene = openScene();
        const target = putTarget(scene);
        const item = scroll('items.scrolls.ScrollOfPsionicBlast');
        item.collect(scene.hero.belongings.backpack);
        return { scene, target, item };
      },
      ({ scene, target, item }) => {
        item.execute(scene.hero, 'READ');
        return turnsOf(buffsOn(on === 'hero' ? scene.hero : target), 'Blindness') ?? 0;
      },
    );
  return {
    blindHero: blind('hero'),
    blindTarget: blind('target'),
    damage: [20, 50, 100].map((health) => ({
      health,
      damage: bounds(
        () => {
          const scene = openScene();
          const target = putTarget(scene);
          target.HP = target.HT = health;
          const item = scroll('items.scrolls.ScrollOfPsionicBlast');
          item.collect(scene.hero.belongings.backpack);
          return { scene, target, item };
        },
        ({ scene, target, item }) => {
          item.execute(scene.hero, 'READ');
          return target.taken();
        },
      ),
    })),
    immune: immune('items.scrolls.ScrollOfPsionicBlast'),
    resists: resisting('items.scrolls.ScrollOfPsionicBlast'),
  };
}

function mirror() {
  const scene = openScene({ equipped: true });
  read(scene, 'items.scrolls.ScrollOfMirrorImage');
  const images = [...scene.level.mobs].filter((mob) => mob instanceof MirrorImage);
  const [first] = images;
  if (first === undefined) {
    throw new Error('没有召出镜像。');
  }
  return {
    images: images.length,
    health: first.HT,
    sameAccuracy: first.attackSkill(null) === scene.hero.attackSkill(scene.hero),
    unhurtByGasAndFire: first.immunities().has(ToxicGas) && first.immunities().has(Burning),
  };
}

const isPlain = (heap: Heap): boolean => heap.type === HeapType.HEAP;

// 放下几种东西，读一张灭绝卷轴，看还剩什么。
function wipeOut() {
  const scene = openScene({ depth: 6 });
  const mobs = {
    monster: place(new Rat(), scene.center + 3),
    boss: place(new Goo(), scene.center - 3),
    shopkeeper: place(new Shopkeeper(), scene.center + 6),
    ghost: place(new Ghost(), scene.center - 6),
    wandmaker: place(new Wandmaker(), scene.center + 9),
  };
  const sale = scene.level.drop(new Food(), scene.center + 2);
  sale.type = HeapType.FOR_SALE;
  const mimic = scene.level.drop(new Food(), scene.center - 2);
  mimic.type = HeapType.MIMIC;
  const exp = scene.hero.exp;
  read(scene, WIPE_OUT);
  const dies = Object.fromEntries(
    Object.entries(mobs).map(([key, mob]) => [key, !Dungeon.level.mobs.has(mob)]),
  );
  return {
    dies,
    experience: scene.hero.exp > exp,
    freesSales: isPlain(sale),
    disarmsMimics: isPlain(mimic),
  };
}

// 英雄着火时，随机挑中的未装备物品是灭绝卷轴的话，有多大机会被烧掉。
function wipeOutBurns(): number {
  const result = walk(
    () => {
      const scene = openScene();
      new ScrollOfWipeOut().collect(scene.hero.belongings.backpack);
      return scene;
    },
    ({ hero }) => {
      const burn: unknown = Reflect.get(Burning, 'burnItem');
      if (typeof burn !== 'function') {
        throw new TypeError('Burning 没有 burnItem。');
      }
      Reflect.apply(burn, Burning, [hero]);
      return hero.belongings.backpack.items.length === 0;
    },
    { floatCuts: [0.5] },
  );
  return result.outcomes.filter(({ value }) => value).reduce((sum, { p }) => sum + p, 0);
}

/** 把 item 强化一次（走升级卷轴自己的代码），返回用掉卷轴以后的同一件物品。 */
function upgradeOnce(scene: Scene, item: Item): void {
  item.collect(scene.hero.belongings.backpack);
  const source = scroll('items.scrolls.ScrollOfUpgrade');
  Reflect.set(Item, 'curUser', scene.hero);
  const select: unknown = Reflect.get(source, 'onItemSelected');
  if (typeof select !== 'function') {
    throw new TypeError('升级卷轴没有 onItemSelected。');
  }
  Reflect.apply(select, source, [item]);
}

function upgrade() {
  const sword = new ShortSword();
  const before = sword.level();
  upgradeOnce(openScene(), sword);
  return sword.level() - before;
}

function toLevel(item: Item, level: number): void {
  while (item.level() < level) {
    item.upgrade();
  }
  while (item.level() > level) {
    item.degrade();
  }
}

/** 强化前是某一级的带附魔武器、带刻印护甲，强化一次后丢掉它的概率。 */
function erases() {
  const lost = (level: number, make: () => Weapon | Armor): number => {
    const made = walk(
      () => {
        const scene = openScene();
        const item = make();
        toLevel(item, level);
        if (item instanceof Weapon) {
          item.enchant();
        } else {
          item.inscribe();
        }
        return { scene, item };
      },
      ({ scene, item }) => {
        upgradeOnce(scene, item);
        return item instanceof Weapon ? !item.isEnchanted() : item.glyph === null;
      },
    );
    return Math.round(chanceThat(made, (hit) => hit) * 1e4) / 1e4;
  };
  return [-3, -2, -1, 0, 1, 2, 3, 4, 5].map((level) => ({
    level,
    weapon: lost(level, () => new ShortSword()),
    armor: lost(level, () => new ClothArmor()),
  }));
}

/** 读了要先选一件物品的卷轴。 */
function picksItem(id: string): boolean {
  openScene();
  return scroll(id) instanceof InventoryScroll;
}

export function collectScrolls(): Record<string, ScrollData> {
  const weights = itemChances.SCROLL.reduce((sum, { chance }) => sum + chance, 0);
  const terror = onTarget('items.scrolls.ScrollOfTerror', 2);
  const challenge = onTarget('items.scrolls.ScrollOfChallenge', 4);
  const extra: Record<string, Partial<ScrollData>> = {
    'items.scrolls.ScrollOfTerror': {
      turns: turnsOf(terror.target, 'Terror'),
      immune: immune('actors.buffs.Terror'),
    },
    'items.scrolls.ScrollOfChallenge': {
      rageAtFourTiles: turnsOf(challenge.target, 'Rage'),
      deaf: deaf(),
    },
    'items.scrolls.ScrollOfLullaby': lullaby(),
    'items.scrolls.ScrollOfPsionicBlast': psionic(),
    'items.scrolls.ScrollOfMirrorImage': mirror(),
    'items.scrolls.ScrollOfUpgrade': { levels: upgrade(), erases: erases() },
    [WIPE_OUT]: { ...wipeOut(), burnChance: wipeOutBurns(), skeletonBlast: skeletonBlast() },
  };
  return Object.fromEntries(
    SCROLL_IDS.map((id) => {
      const chance = itemChances.SCROLL.find((one) => one.id === id)?.chance ?? 0;
      return [
        id,
        {
          chance: chance / weights,
          ...prices(() => scroll(id), true),
          shopkeeperLeaves: ACTS_ON_CREATURES.includes(id) && drivesShopkeeperOff(id),
          picksItem: picksItem(id),
          hitsImages: ACTS_ON_CREATURES.includes(id) && id !== CHALLENGE && reachesImages(id),
          ...extra[id],
        },
      ];
    }),
  );
}
