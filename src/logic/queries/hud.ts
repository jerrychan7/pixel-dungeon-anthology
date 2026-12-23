// 状态栏、工具栏、标签、状态图标、快捷栏要的数据。
// 对应 [StatusPane.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/StatusPane.java#update)、[LootIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/LootIndicator.java#update)、[ResumeButton.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ResumeButton.java#update)、[AttackIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/AttackIndicator.java#checkEnemies)、[DangerIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/DangerIndicator.java#onClick)、[BuffIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/BuffIndicator.java#layout)。
// 对应 [ItemSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/ItemSlot.java#CHEST,LOCKED_CHEST,TOMB,SKELETON)。

import { capitalizeShown } from '@shared/i18n';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { CharLook, CharRef, ItemLook } from '@logic/GameEvent';
import type { Char } from '@logic/actors/Char';
import type { ItemView } from '@logic/queries/item-view';
import type { Slot } from '@logic/QuickSlot';
import { BuffIcon } from '@content/BuffIcon';
import { Dungeon } from '@logic/Dungeon';
import { itemRef } from '@logic/item-refs';
import { HeapType } from '@logic/items/HeapType';
import { IronKey } from '@logic/items/keys/IronKey';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { viewOf } from '@logic/queries/item-view';
import { QuickSlot } from '@logic/QuickSlot';
import { at } from '@shared/at';

/** 脚下的物品堆显示什么。key 或者 topLeft 变了就是换了东西，捡东西的按钮要闪一下。 */
export interface LootView {
  readonly key: string;
  readonly look: ItemLook;
  readonly topLeft: string | null;
}

export interface HudView {
  readonly hp: number;
  readonly ht: number;
  readonly exp: number;
  readonly maxExp: number;
  readonly level: number;
  readonly heroClass: HeroClass;
  readonly armorTier: number;
  readonly depth: number;
  /** 本层的铁钥匙 */
  readonly keys: number;
  readonly gold: number;
  readonly alive: boolean;
  readonly ready: boolean;
  readonly paralysed: boolean;
  readonly visibleEnemies: number;
  /** 有没有被打断的动作 */
  readonly canResume: boolean;
  readonly pos: number;
  readonly loot: LootView | null;
  readonly exit: { readonly cell: number; readonly known: boolean };
}

export interface BuffView {
  readonly icon: number;
  readonly name: string;
}

export interface EnemyView {
  readonly char: CharRef;
  readonly look: CharLook;
  readonly cell: number;
}

export interface QuickslotView {
  readonly item: ItemView | null;
  readonly usable: boolean;
}

function lootAt(cell: number): LootView | null {
  const heap = Dungeon.level.heaps.get(cell);
  if (heap === null || heap.type === HeapType.HIDDEN) {
    return null;
  }
  // 水晶箱里的东西看得见，照原版直接显示它。
  const shown =
    heap.type === HeapType.HEAP ||
    heap.type === HeapType.FOR_SALE ||
    heap.type === HeapType.CRYSTAL_CHEST;
  const item = shown ? heap.peek() : null;
  if (item !== null) {
    return { key: `item:${itemRef(item)}`, look: item.look(), topLeft: item.status() };
  }
  return { key: `heap:${heap.type}`, look: heap.look(), topLeft: null };
}

export function hud(): HudView {
  const { hero, level, depth, gold } = Dungeon;
  const { exit } = level;
  return {
    hp: hero.HP,
    ht: hero.HT,
    exp: hero.exp,
    maxExp: hero.maxExp(),
    level: hero.lvl,
    heroClass: hero.heroClass,
    armorTier: hero.tier(),
    depth,
    keys: IronKey.curDepthQuantity,
    gold,
    alive: hero.isAlive(),
    ready: hero.ready,
    paralysed: hero.paralysed,
    visibleEnemies: hero.visibleEnemies(),
    canResume: hero.lastAction !== null,
    pos: hero.pos,
    loot: lootAt(hero.pos),
    exit: { cell: exit, known: at(level.visited, exit) || at(level.mapped, exit) },
  };
}

// 没有图标的状态不列。原版状态图标和英雄窗口都按身上状态的次序。
export function buffsOfChar(ch: Char): BuffView[] {
  return [...ch.buffs()]
    .filter((buff) => buff.icon() !== BuffIcon.NONE)
    .map((buff) => {
      // 有图标的状态都自己写了 toString。
      const named: { toString(): string } = buff;
      return { icon: buff.icon(), name: capitalizeShown(named.toString()) };
    });
}

export function heroBuffs(): BuffView[] {
  return buffsOfChar(Dungeon.hero);
}

export function heroChar(): CharRef {
  return Dungeon.hero.sprite.ref;
}

export function adjacentEnemies(): EnemyView[] {
  const { hero } = Dungeon;
  const found: EnemyView[] = [];
  for (let i = 0; i < hero.visibleEnemies(); i += 1) {
    const mob = hero.visibleEnemy(i);
    if (LevelGrid.adjacent(hero.pos, mob.pos)) {
      found.push({ char: mob.sprite.ref, look: mob.look(), cell: mob.pos });
    }
  }
  return found;
}

export function visibleEnemy(index: number): CharRef | null {
  const { hero } = Dungeon;
  return hero.visibleEnemies() === 0 ? null : hero.visibleEnemy(index).sprite.ref;
}

function quickslot(slot: Slot): QuickslotView {
  const item = QuickSlot.select(slot);
  return { item: item === null ? null : viewOf(item), usable: QuickSlot.isUsable(slot) };
}

export function quickslots(): {
  readonly first: QuickslotView;
  readonly second: QuickslotView;
  readonly secondShown: boolean;
} {
  return { first: quickslot(1), second: quickslot(2), secondShown: QuickSlot.secondShown };
}
