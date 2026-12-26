// 逻辑发给画面和界面的事件，只有普通数据，全部只读。每种事件的意思和约定见
// [建议的接口](/docs/research/original/logic-to-view-calls.md#建议的接口)。

export type WaitId = number;
export type CharRef = number;
export type QuestionId = number;
export type ItemRef = number;

/** 一个数，或者一个范围；范围由画面用自己的随机数取值。count 取两端都含的整数。 */
export type Amount = number | { readonly min: number; readonly max: number };

export type Place =
  | { readonly cell: number; readonly part: 'area' | 'center' | 'bottom' }
  // area 跟着角色走；center、above 取发出事件那一刻的位置
  | { readonly char: CharRef; readonly part: 'area' | 'center' | 'above' };

export interface ItemLook {
  readonly image: number;
  readonly glowing: { readonly color: number; readonly period: number } | null;
}

/** kind 是内容数据里的编号，画面用它查精灵；armorTier 只有英雄和镜像有。 */
export interface CharLook {
  readonly kind: string;
  readonly armorTier?: number;
}

export type CharState =
  | 'burning'
  | 'levitating'
  | 'invisible'
  | 'paralysed'
  | 'frozen'
  | 'illuminated';

export type Tone = 'default' | 'positive' | 'negative' | 'warning' | 'neutral';

export type ParticleName =
  // 对应 Speck 的各种类型
  | 'healing'
  | 'star'
  | 'light'
  | 'up'
  | 'scream'
  | 'wool'
  | 'rock'
  | 'note'
  | 'heart'
  | 'bubble'
  | 'steam'
  | 'coin'
  | 'discover'
  | 'evoke'
  | 'mastery'
  | 'kit'
  | 'rattle'
  | 'dust'
  // 对应 effects.particles 下的各个类
  | 'blast'
  | 'earth'
  | 'elmo'
  | 'energy'
  | 'flame'
  | 'leaf'
  | 'levelLeaf'
  | 'poisonSplash'
  | 'purpleBurst'
  | 'sacrificial'
  | 'shadowCurse'
  | 'shadowUp'
  | 'shaft'
  | 'smoke'
  | 'snow'
  | 'spark'
  | 'wrath';

export type MagicName =
  | 'blueLight'
  | 'coldLight'
  | 'whiteLight'
  | 'purpleLight'
  | 'fire'
  | 'earth'
  | 'wool'
  | 'poison'
  | 'foliage'
  | 'slowness'
  | 'force';

export type GameEvent =
  // 角色出现、消失
  | {
      readonly kind: 'charAdded';
      readonly char: CharRef;
      readonly look: CharLook;
      readonly cell: number;
      readonly states: readonly CharState[];
      readonly fadeIn?: number;
      readonly replaces?: CharRef;
    }
  | {
      readonly kind: 'charRemoved';
      readonly char: CharRef;
      readonly how: 'die' | 'vanish' | 'fall';
    }
  // 动作。有 wait 的，画面放完以后交还这个编号
  | {
      readonly kind: 'move';
      readonly char: CharRef;
      readonly from: number;
      readonly to: number;
      readonly wait: WaitId;
    }
  | {
      readonly kind: 'jump';
      readonly char: CharRef;
      readonly from: number;
      readonly to: number;
      readonly wait: WaitId;
    }
  | {
      readonly kind: 'slide';
      readonly char: CharRef;
      readonly from: number;
      readonly to: number;
      readonly seconds: number;
      readonly fadesIn?: boolean;
      readonly wait: WaitId;
    }
  | { readonly kind: 'mirror'; readonly char: CharRef; readonly of: CharRef }
  | {
      readonly kind: 'act';
      readonly char: CharRef;
      readonly pose: 'attack' | 'zap' | 'operate' | 'read' | 'pumpUp';
      readonly cell: number;
      readonly wait?: WaitId;
    }
  | {
      readonly kind: 'place';
      readonly char: CharRef;
      readonly cell: number;
      readonly fadeIn?: number;
    }
  | { readonly kind: 'turn'; readonly char: CharRef; readonly from: number; readonly to: number }
  | { readonly kind: 'idle'; readonly char: CharRef }
  | { readonly kind: 'shown'; readonly char: CharRef; readonly on: boolean }
  | { readonly kind: 'alert'; readonly char: CharRef; readonly on: boolean }
  | { readonly kind: 'armor'; readonly char: CharRef; readonly tier: number }
  | { readonly kind: 'sprint'; readonly char: CharRef; readonly on: boolean }
  | { readonly kind: 'texture'; readonly char: CharRef; readonly sheet: string }
  | {
      readonly kind: 'state';
      readonly char: CharRef;
      readonly state: CharState;
      readonly on: boolean;
    }
  | { readonly kind: 'flash'; readonly char: CharRef }
  | { readonly kind: 'text'; readonly char: CharRef; readonly text: string; readonly tone: Tone }
  // 特效
  | {
      readonly kind: 'particles';
      readonly at: Place;
      readonly name: ParticleName;
      readonly count: Amount;
      readonly interval: number;
    }
  | {
      readonly kind: 'splash';
      readonly at: Place;
      readonly count: number;
      readonly narrow?: boolean;
      readonly color: number | { readonly bloodOf: CharRef } | { readonly itemImage: number };
    }
  | {
      readonly kind: 'bleed';
      readonly char: CharRef;
      readonly from: CharRef;
      readonly damage: number;
      readonly maxHp: number;
    }
  | { readonly kind: 'wound'; readonly cell: number }
  | {
      readonly kind: 'rays';
      readonly at: Place;
      readonly count: number;
      readonly color: number;
      readonly additive: boolean;
    }
  | {
      readonly kind: 'spellIcon';
      readonly char: CharRef;
      readonly icon: 'food' | 'map' | 'charge' | 'mastery';
    }
  | { readonly kind: 'enchanting'; readonly char: CharRef; readonly look: ItemLook }
  | { readonly kind: 'identified'; readonly at: Place }
  | {
      readonly kind: 'broken';
      readonly at: Place;
      readonly shape: 'weapon' | 'armor' | 'ring' | 'wand';
    }
  | { readonly kind: 'searched'; readonly cell: number }
  | { readonly kind: 'lightning'; readonly cells: readonly number[]; readonly wait?: WaitId }
  | { readonly kind: 'deathRay'; readonly char: CharRef; readonly to: number }
  | {
      readonly kind: 'missile';
      readonly from: number;
      readonly to: number;
      readonly look: ItemLook;
      readonly wait?: WaitId;
    }
  | {
      readonly kind: 'magic';
      readonly name: MagicName;
      readonly from: number;
      readonly to: number;
      readonly wait: WaitId;
    }
  // 地图。cell 不写表示整张
  | { readonly kind: 'mapChanged'; readonly cell?: number }
  | { readonly kind: 'tileDiscovered'; readonly cell: number; readonly oldTile: number }
  | { readonly kind: 'ripple'; readonly cell: number }
  | { readonly kind: 'observed' }
  // 物品堆、植物、气体
  | {
      readonly kind: 'heapAdded' | 'heapChanged' | 'itemFell';
      readonly cell: number;
      readonly look: ItemLook;
    }
  | {
      readonly kind: 'heapDropped';
      readonly cell: number;
      readonly from: number;
      readonly gold: boolean;
    }
  | { readonly kind: 'heapFadeIn'; readonly cell: number; readonly seconds: number }
  | { readonly kind: 'heapRemoved'; readonly cell: number }
  | { readonly kind: 'plantAdded'; readonly cell: number; readonly image: number }
  | { readonly kind: 'plantRemoved'; readonly cell: number }
  /** blob 是气体类的编号，和存档里用的相同 */
  | { readonly kind: 'blobAdded'; readonly blob: string }
  // 屏幕、声音
  | { readonly kind: 'shake'; readonly strength: number; readonly seconds: number }
  | { readonly kind: 'screenFlash'; readonly color: number }
  | { readonly kind: 'bossSlain' }
  | { readonly kind: 'gameOver' }
  | { readonly kind: 'badge'; readonly badge: string }
  // 章节的开场文字；看过没有由逻辑记
  | { readonly kind: 'story'; readonly chapter: number }
  | {
      readonly kind: 'sound';
      readonly name: string;
      readonly volume?: number;
      readonly rate?: Amount;
    }
  // 界面
  | { readonly kind: 'pickedUp'; readonly look: ItemLook }
  /** 从快捷栏打开一个袋子：界面打开这个袋子的窗口 */
  | { readonly kind: 'bagOpened'; readonly bag: ItemRef }
  | { readonly kind: 'quickslotChanged' }
  /** 快捷栏瞄准了谁：在这一格快捷栏和目标身上画准星；null 表示取消瞄准 */
  | { readonly kind: 'aim'; readonly slot: 1 | 2; readonly char: CharRef | null }
  | { readonly kind: 'heroBuffsChanged' }
  | { readonly kind: 'heroTurn' }
  | { readonly kind: 'target'; readonly char: CharRef | null; readonly by: 'attack' | 'item' }
  // 离开地牢场景；换层的参数由逻辑自己保存
  | {
      readonly kind: 'leave';
      readonly to: 'descend' | 'ascend' | 'fall' | 'return' | 'resurrect' | 'surface';
    }
  /** noText 是真时，护身符页不显示长篇文字 */
  | { readonly kind: 'leave'; readonly to: 'amulet'; readonly noText: boolean };
