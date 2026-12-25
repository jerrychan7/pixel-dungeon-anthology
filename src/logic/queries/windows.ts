// 背包、英雄、图鉴、日志簿窗口要的数据。
// 对应 [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#WndBag,placeItems)、[WndHero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndHero.java#StatsTab,TXT_TITLE)、[WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#updateList,ListItem)、[WndJournal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndJournal.java#WndJournal)。
// 1.9.2a 的改动见 [WndCatalogus.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#ListItem,onClick)：身上有的种类带数量，点开的是那件物品。

import { capitalizeShown, upperShown } from '@shared/i18n';
import { t } from '@logic/queries/i18n';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { ItemRef } from '@logic/GameEvent';
import type { Bag } from '@logic/items/bags/Bag';
import type { Item } from '@logic/items/Item';
import type { ItemDetails, ItemView } from '@logic/queries/item-view';
import { Dungeon } from '@logic/Dungeon';
import { itemRef } from '@logic/item-refs';
import { Keyring } from '@logic/items/bags/Keyring';
import { ScrollHolder } from '@logic/items/bags/ScrollHolder';
import { SeedPouch } from '@logic/items/bags/SeedPouch';
import { WandHolster } from '@logic/items/bags/WandHolster';
import { Potion } from '@logic/items/potions/Potion';
import { Scroll } from '@logic/items/scrolls/Scroll';
import { Gold } from '@logic/items/Gold';
import { Journal, JournalFeature } from '@logic/Journal';
import { detailsOf, viewOf } from '@logic/queries/item-view';
import { itemSubject } from '@logic/queries/subject';
import { Statistics } from '@logic/Statistics';

export type BagKind = 'backpack' | 'seedPouch' | 'scrollHolder' | 'wandHolster' | 'keyring';

export interface BagView {
  readonly kind: BagKind;
  /** 和 bagOpened 事件里的编号对得上 */
  readonly ref: ItemRef;
  /** 窗口没有给标题时用它 */
  readonly title: string;
  readonly size: number;
  readonly items: readonly ItemView[];
}

export interface BagsView {
  /** 武器、护甲、两个戒指；没穿的是 null */
  readonly equipped: readonly (ItemView | null)[];
  /** 身上有的包，按标签页的次序 */
  readonly bags: readonly BagView[];
  readonly gold: number;
  /**
   * 点金币格打开的窗口。没有动作按钮，只有范围是 all 时能点。它的编号查不到东西，
   * 所以 isSelectable 总是返回假。
   */
  readonly goldDetails: ItemDetails;
  /** 主人死了以后背包格子不画耐久 */
  readonly ownerAlive: boolean;
}

export interface HeroSheetView {
  readonly title: string;
  readonly strength: number;
  readonly hp: number;
  readonly ht: number;
  readonly exp: number;
  readonly maxExp: number;
  readonly goldCollected: number;
  readonly deepestFloor: number;
}

export interface CatalogueEntry {
  readonly known: boolean;
  readonly image: number;
  /** 不认识的也写真名 */
  readonly name: string;
  /** 点开以后的标题和说明，不认识的点不开 */
  readonly details: {
    readonly title: string;
    readonly info: string;
    /** wiki 链接指到什么，见 subject.ts */
    readonly subject: string;
  } | null;
  /** 认识而且身上有这一种时，身上的第一叠；数量不把几叠加起来 */
  readonly held: { readonly ref: ItemRef; readonly quantity: number } | null;
}

export interface JournalEntry {
  readonly text: string;
  readonly depth: number;
  readonly current: boolean;
}

// 图鉴里不认识的种类用的问号图。
const UNKNOWN_IMAGE = 127;

function bagView(kind: BagKind, bag: Bag): BagView {
  return {
    kind,
    ref: itemRef(bag),
    title: capitalizeShown(bag.name()),
    size: bag.size,
    items: bag.items.map(viewOf),
  };
}

export function bags(): BagsView {
  const stuff = Dungeon.hero.belongings;
  const list: readonly (readonly [BagKind, Bag | null])[] = [
    ['backpack', stuff.backpack],
    ['seedPouch', stuff.getItem(SeedPouch)],
    ['scrollHolder', stuff.getItem(ScrollHolder)],
    ['wandHolster', stuff.getItem(WandHolster)],
    ['keyring', stuff.getItem(Keyring)],
  ];
  return {
    equipped: [stuff.weapon, stuff.armor, stuff.ring1, stuff.ring2].map((item) =>
      item === null ? null : viewOf(item),
    ),
    bags: list.flatMap(([kind, bag]) => (bag === null ? [] : [bagView(kind, bag)])),
    gold: Dungeon.gold,
    goldDetails: detailsOf(new Gold(Dungeon.gold)),
    ownerAlive: Dungeon.hero.isAlive(),
  };
}

export function heroSheet(): HeroSheetView {
  const { hero } = Dungeon;
  return {
    title: upperShown(t('heroSheet.title', { level: hero.lvl, className: hero.className() })),
    strength: hero.STR(),
    hp: hero.HP,
    ht: hero.HT,
    exp: hero.exp,
    maxExp: hero.maxExp(),
    goldCollected: Statistics.goldCollected,
    deepestFloor: Statistics.deepestFloor,
  };
}

function entry(cl: new () => Item): CatalogueEntry {
  const item = new cl();
  if (item.isIdentified()) {
    const held = Dungeon.hero.belongings.getItem(cl);
    return {
      held: held === null ? null : { ref: itemRef(held), quantity: held.quantity() },
      known: true,
      image: item.image(),
      name: capitalizeShown(item.name()),
      details: {
        title: capitalizeShown(item.toString()),
        info: item.info(),
        subject: itemSubject(item),
      },
    };
  }
  return {
    held: null,
    known: false,
    image: UNKNOWN_IMAGE,
    name: capitalizeShown(item.trueName()),
    details: null,
  };
}

// 认识的排在前面，两组里面都按登记的次序。
export function catalogue(kind: 'potions' | 'scrolls'): CatalogueEntry[] {
  const classes: readonly (new () => Item)[] =
    kind === 'potions' ? Potion.allClasses() : Scroll.allClasses();
  const entries = classes.map(entry);
  return [...entries.filter((one) => one.known), ...entries.filter((one) => !one.known)];
}

// 返回排好的副本，不改 Journal.records 本身的次序。
export function journal(): JournalEntry[] {
  return Journal.records
    .toSorted((a, b) => a.compareTo(b))
    .map((record) => ({
      text: capitalizeShown(JournalFeature.desc(record.feature)),
      depth: record.depth,
      current: record.depth === Dungeon.depth,
    }));
}

export interface CurrentGameView {
  readonly heroClass: HeroClass;
  /** 挑战的标志位 */
  readonly challenges: number;
  readonly alive: boolean;
  readonly nightMode: boolean;
}

export function currentGame(): CurrentGameView {
  return {
    heroClass: Dungeon.hero.heroClass,
    challenges: Dungeon.challenges,
    alive: Dungeon.hero.isAlive(),
    nightMode: Dungeon.nightMode,
  };
}
