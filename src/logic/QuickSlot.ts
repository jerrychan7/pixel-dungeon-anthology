// 对应 [QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#primaryValue,secondaryValue,lastTarget,targeting,select,onSelect,enableSlot,useTargeting,refresh,target,cancel,destroy,QUICKSLOT1,QUICKSLOT2,save,restore,compress)
// 和 [Toolbar.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Toolbar.java#secondQuickslot) 里的规则。按钮和准星在界面和画面里。

import type { Char } from '@logic/actors/Char';
import type { Bundle } from '@logic/Bundlable';
import type { ItemClass } from '@logic/items/Item';
import { Actor } from '@logic/actors/Actor';
import { classOfId, idOfClass } from '@logic/class-ids';
import { Dungeon } from '@logic/Dungeon';
import { Item } from '@logic/items/Item';
import { Ballistica } from '@logic/mechanics/Ballistica';
import { notify } from '@logic/outside';
import { onCellQuestionReplaced } from '@logic/cell-question-replaced';
import { onReset } from '@logic/reset';
import { at } from '@shared/at';

const QUICKSLOT1 = 'quickslot';
const QUICKSLOT2 = 'quickslot2';

export type Slot = 1 | 2;

// 能堆叠的物品存类，不能堆叠的存那一件。
export type QuickSlotValue = Item | ItemClass | null;

function isItemClass(c: unknown): c is ItemClass {
  return typeof c === 'function' && (c === Item || c.prototype instanceof Item);
}

function classFromBundle(bundle: Bundle, key: string): ItemClass | null {
  const id = bundle.getString(key);
  const found = id === '' ? null : classOfId(id);
  return isItemClass(found) ? found : null;
}

// 正在瞄准的那几格。
const targeting = new Set<Slot>();

export class QuickSlot {
  static primaryValue: QuickSlotValue = null;
  static secondaryValue: QuickSlotValue = null;

  // 第二格有没有显示。没有显示时，它的内容不写进存档。
  static secondShown = false;

  // 上次投掷、用法杖时瞄准的角色。
  static lastTarget: Char | null = null;

  static valueFor(item: Item): Item | ItemClass {
    if (!item.stackable) {
      return item;
    }
    const cl: unknown = item.constructor;
    if (!isItemClass(cl)) {
      throw new TypeError(`${item.name()} 的 constructor 不是物品的类。`);
    }
    return cl;
  }

  // 玩家给一格选了物品。
  static set(slot: Slot, item: Item): void {
    if (slot === 1) {
      QuickSlot.primaryValue = QuickSlot.valueFor(item);
    } else {
      QuickSlot.secondaryValue = QuickSlot.valueFor(item);
    }
    QuickSlot.refresh();
  }

  // 这一格现在对应哪件物品。身上没有这一类了，得到一件数量是 0 的。
  static select(slot: Slot): Item | null {
    const value = slot === 1 ? QuickSlot.primaryValue : QuickSlot.secondaryValue;
    if (value === null || value instanceof Item) {
      return value;
    }
    return Dungeon.hero.belongings.getItem(value) ?? Item.virtual(value);
  }

  static isUsable(slot: Slot): boolean {
    const item = QuickSlot.select(slot);
    return (
      item !== null &&
      item.quantity() > 0 &&
      (Dungeon.hero.belongings.backpack.contains(item) || item.isEquipped(Dungeon.hero))
    );
  }

  static isTargeting(slot: Slot): boolean {
    return targeting.has(slot);
  }

  // 找一个弹道打得到的目标，找到时开始瞄准。上次的目标还能打就用它，否则用看得见的敌人里第一个打得到的。
  // 目标不在行动者里时，原版清掉目标、仍然算正在瞄准，照样保留。
  static useTargeting(slot: Slot): void {
    const { hero } = Dungeon;
    const canHit = (ch: Char): boolean => Ballistica.cast(hero.pos, ch.pos, false, true) === ch.pos;

    let found = false;
    const last = QuickSlot.lastTarget;
    if (last !== null && last.isAlive() && at(Dungeon.visible, last.pos)) {
      if (canHit(last)) {
        found = true;
      } else {
        QuickSlot.lastTarget = null;
      }
    }

    if (!found) {
      const n = hero.visibleEnemies();
      for (let i = 0; i < n; i += 1) {
        const enemy = hero.visibleEnemy(i);
        if (canHit(enemy)) {
          QuickSlot.lastTarget = enemy;
          found = true;
          break;
        }
      }
    }

    if (!found) {
      targeting.delete(slot);
      return;
    }

    targeting.add(slot);
    const target = QuickSlot.lastTarget;
    if (target !== null && Actor.all().has(target)) {
      notify({ kind: 'aim', slot, char: target.sprite.ref });
    } else {
      QuickSlot.lastTarget = null;
    }
  }

  // 内容可能变了，界面用 select 和 isUsable 重新取。
  static refresh(): void {
    notify({ kind: 'quickslotChanged' });
  }

  // 记下瞄准的角色，null 表示那一格没有角色。原版另有一个没有用到的物品参数。
  static target(target: Char | null): void {
    if (target !== Dungeon.hero) {
      QuickSlot.lastTarget = target;
      notify({ kind: 'target', char: target === null ? null : target.sprite.ref, by: 'item' });
    }
  }

  // 取消瞄准，保留上次的目标。
  static cancel(): void {
    for (const slot of [1, 2] as const) {
      if (targeting.delete(slot)) {
        notify({ kind: 'aim', slot, char: null });
      }
    }
  }

  // 原版的 destroy()：离开地牢画面时清掉目标和瞄准，不发事件。
  static clearTarget(): void {
    QuickSlot.lastTarget = null;
    targeting.clear();
  }

  // 按类存的那种，写在游戏文件的最外层。身上已经没有这一类时不写。
  static save(bundle: Bundle): void {
    const stuff = Dungeon.hero.belongings;
    const { primaryValue, secondaryValue } = QuickSlot;

    if (typeof primaryValue === 'function' && stuff.getItem(primaryValue) !== null) {
      bundle.put(QUICKSLOT1, idOfClass(primaryValue));
    }
    if (
      typeof secondaryValue === 'function' &&
      stuff.getItem(secondaryValue) !== null &&
      QuickSlot.secondShown
    ) {
      bundle.put(QUICKSLOT2, idOfClass(secondaryValue));
    }
  }

  // 原版的 save(Bundle, Item)，写在物品自己的容器里。
  static saveItem(bundle: Bundle, item: Item): void {
    if (item === QuickSlot.primaryValue) {
      bundle.put(QUICKSLOT1, true);
    }
    if (item === QuickSlot.secondaryValue && QuickSlot.secondShown) {
      bundle.put(QUICKSLOT2, true);
    }
  }

  // 要在恢复英雄之前调用：恢复每件物品时，物品会把自己填进来。
  static restore(bundle: Bundle): void {
    QuickSlot.primaryValue = classFromBundle(bundle, QUICKSLOT1);
    QuickSlot.secondaryValue = classFromBundle(bundle, QUICKSLOT2);
  }

  // 原版的 restore(Bundle, Item)。
  static restoreItem(bundle: Bundle, item: Item): void {
    if (bundle.getBoolean(QUICKSLOT1)) {
      QuickSlot.primaryValue = item;
    }
    if (bundle.getBoolean(QUICKSLOT2)) {
      QuickSlot.secondaryValue = item;
    }
  }

  // 第一格空着，或者两格相同时，把第二格移到第一格。
  static compress(): void {
    const { primaryValue, secondaryValue } = QuickSlot;
    if ((primaryValue === null && secondaryValue !== null) || primaryValue === secondaryValue) {
      QuickSlot.primaryValue = secondaryValue;
      QuickSlot.secondaryValue = null;
    }
  }
}

onReset(() => {
  QuickSlot.primaryValue = null;
  QuickSlot.secondaryValue = null;
  QuickSlot.secondShown = false;
  QuickSlot.clearTarget();
});

// 原版打开窗口前取消选格子，会回到平时的状态，瞄准也一起取消。
onCellQuestionReplaced(() => {
  QuickSlot.cancel();
});
