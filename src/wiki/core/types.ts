// 取数、页面和链接之间传的数据。这里的值都能原样写成 JSON，里面没有任何语言的文字：
// 名字和说明在渲染时按当前语言取。

import type { ItemCategory } from '@content/ItemCategory';
import type { RoomType } from '@logic/levels/RoomType';
import type { PageId } from './pages';

/**
 * 一个条目的编号。类的条目用类表里的编号（例如 'items.potions.PotionOfHealing'），
 * 楼层是 'floors.7'，房间是 'rooms.SHOP'。各编号在哪一页、锚点是什么，见 anchors.ts。
 */
export type EntryId = string;

/** 分类的名字，也是 src/wiki/ 下它的目录。 */
export type CategoryName =
  | 'heroes'
  | 'equipment'
  | 'potions-scrolls'
  | 'wands-rings'
  | 'misc-items'
  | 'monsters'
  | 'bosses-characters'
  | 'effects'
  | 'badges'
  | 'enchantments'
  | 'levels'
  | 'layout'
  | 'tactics'
  | 'interface'
  | 'mechanics/combat'
  | 'mechanics/hunger'
  | 'mechanics/levelling'
  | 'mechanics/identification'
  | 'example';

/** 两端都含的数值范围。 */
export interface Range {
  readonly min: number;
  readonly max: number;
}

/** 一种结果和它出现的概率，概率在 0 到 1 之间。 */
export interface Outcome<T> {
  readonly value: T;
  readonly p: number;
}

/** 一个随机结果的全部取值。sampled 为真时概率来自固定种子的抽样，页面要注明。 */
export interface Distribution<T> {
  readonly outcomes: readonly Outcome<T>[];
  readonly sampled: boolean;
}

/** 整张图里的一块，坐标以图片像素计。sheet 是 assets/original/pixel-dungeon/ 下的文件名。 */
export interface SpriteRef {
  /** 页面里写的类名，同一个名字只能指同一块。起法见 core/png.ts。 */
  readonly name: string;
  readonly sheet: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  /** 垫在下面的一块，大小相同：图上有透明的地方要露出别的图时写，例如炼金釜里的水。 */
  readonly under?: SpriteRef;
}

/** 占位符的值：一个数、一个范围，或者一个条目（显示成链接）。 */
export type TextParam = number | Range | { readonly entry: EntryId };

/** 某个分类词条里的一句话。别的分类渲染时用 ctx.textFrom 取。 */
export interface TextRef {
  readonly draft: CategoryName;
  readonly key: string;
  /** 句子里占位符的值。 */
  readonly params?: Readonly<Record<string, TextParam>>;
}

/**
 * 从怪物或角色身上拿到一种物品。由普通怪物、首领和角色两个分类给出，物品页反查。
 * 掉落是一个大类时按权重表展开，每种物品一条，viaCategory 写那个大类。
 */
export interface Drop {
  readonly source: EntryId;
  readonly item: EntryId;
  readonly how: 'kill' | 'steal' | 'reward';
  /** 这个来源每次给出这种物品的概率。 */
  readonly chance: number;
  readonly sampled: boolean;
  readonly viaCategory: ItemCategory | null;
  /** 一次给几个，只有一个时是 null。 */
  readonly quantity: Range | null;
  /** 只在某种情形下才给时，说明情形的那句话。 */
  readonly condition: TextRef | null;
}

/**
 * 某一层能捡到某种东西的统计，由楼层分类给出。chance 是抽样的整局里这一层至少有一个的比例；
 * 没有出现过的组合不列。
 */
export interface FoundOnFloor {
  readonly item: EntryId;
  readonly depth: number;
  readonly chance: number;
  /** 按所在房间分开的比例，不含商店里出售的。 */
  readonly rooms: readonly { readonly room: RoomType; readonly chance: number }[];
  /** 这一层的商店在出售它的比例。 */
  readonly shopChance: number;
  /** 按规则算出的、这一层分配到它的概率（不含随机掉落和商店出售）；没有确定规则的不给。 */
  readonly rule?: number;
}

/**
 * 一个来源给角色挂上一种状态。每个分类给出自己那些规则文件（scan-table.ts）里的来源，
 * 状态分类补上其余的，按 buff 反查。
 */
export interface BuffSource {
  /** 状态的条目编号。 */
  readonly buff: EntryId;
  /** 来源：一个条目（物品、怪物、附魔等）；没有条目的来源用一句话说（陷阱、气体）。 */
  readonly from: EntryId | TextRef;
  /** 持续几回合；一直到被解除、或者时长不由来源决定时是 null。 */
  readonly turns: Range | null;
  /** 这个来源每次挂上它的概率。 */
  readonly chance: number;
  readonly sampled: boolean;
  readonly condition: TextRef | null;
  /** 状态自己记的强度（例如流血的级别），见 measure.ts 的 BuffOn；没有时是 null。 */
  readonly strength: Range | null;
  /**
   * 时长、强度或概率随来源的强化等级变时，按等级列出；这时上面三项写 0 级的值。不变时是 null。
   */
  readonly byLevel: readonly BuffAtLevel[] | null;
}

export interface BuffAtLevel {
  readonly level: number;
  readonly turns: Range | null;
  readonly strength: Range | null;
  readonly chance: number;
}

/** 各分类交给别的分类反查的数据。 */
export interface SharedData {
  readonly drops: readonly Drop[];
  readonly found: readonly FoundOnFloor[];
  /** found 是由多少局抽样得到的，还没有统计时是 0。 */
  readonly foundRuns: number;
  readonly buffSources: readonly BuffSource[];
  /** 各页用哪个图代表。 */
  readonly pageIcons: Readonly<Partial<Record<PageId, SpriteRef>>>;
}
