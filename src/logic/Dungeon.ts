// 对应 [Dungeon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/Dungeon.java#Dungeon,potionOfStrength,scrollsOfUpgrade,scrollsOfEnchantment,dewVial,challenges,hero,level,depth,gold,resultDescription,chapters,visible,nightMode,droppedItems,isChallenged,shopOnLevel,bossLevel,dropToChasm,posNeeded,souNeeded,soeNeeded,chance,fail,win,observe,passable,findPath,flee)。
// 开局和换层在 DungeonSetup.ts，存档在 DungeonSaves.ts。这个文件几乎被所有父类 import，用到具体的类时用 classOf。

import { causeOf, describeResult, type ResultCause } from '@logic/result-cause';
import type { Char } from '@logic/actors/Char';
import type { Hero } from '@logic/actors/hero/Hero';
import type { Item } from '@logic/items/Item';
import type { Level } from '@logic/levels/Level';
import { Actor } from '@logic/actors/Actor';
import { Badges } from '@logic/Badges';
import { classOf } from '@logic/classes';
import { GameScene } from '@logic/GameScene';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { notify, Random } from '@logic/outside';
import { PathFinder } from '@logic/PathFinder';
import { onReset } from '@logic/reset';
import { at, present, setAt } from '@shared/at';
import { BArray } from '@shared/BArray';
import { SparseArray } from '@shared/SparseArray';

function flags(): boolean[] {
  return Array.from({ length: LevelGrid.LENGTH }, () => false);
}

// 寻路用的临时数组，每次用之前都重新填。
const passable = flags();

function copy(from: readonly boolean[], to: boolean[]): void {
  for (let i = 0; i < to.length; i += 1) {
    to[i] = at(from, i);
  }
}

// 看得见的角色占着的格子当成不能走，包括正在找路的角色自己和目标。
function blockVisibleChars(visible: readonly boolean[]): void {
  for (const actor of Actor.all()) {
    if (actor.isChar() && at(visible, actor.pos)) {
      setAt(passable, actor.pos, false);
    }
  }
}

// 按层数分档的定额：到第几层为止，一共要放几个。
function chance(
  quota: readonly (readonly [depth: number, number: number])[],
  number: number,
): boolean {
  for (const [qDepth, qNumber] of quota) {
    if (Dungeon.depth <= qDepth) {
      // 这里是小数除法，不截断。
      return Random.Float() < (qNumber - number) / (qDepth - Dungeon.depth + 1);
    }
  }
  return false;
}

export class Dungeon {
  // 已经安排生成的个数。
  static potionOfStrength = 0;
  static scrollsOfUpgrade = 0;
  static scrollsOfEnchantment = 0;
  // 露水瓶还能不能生成。
  static dewVial = false;

  static challenges = 0;

  // 要判断有没有，或者要设成 null，用带 OrNull 的；另外两个读到 null 时抛错，和原版的空指针一样。
  static heroOrNull: Hero | null = null;
  static levelOrNull: Level | null = null;

  static depth = 0;
  static gold = 0;
  // 死因，或者胜利的文字。
  // 这一局结束时的英文整句和它的标识，排行榜存这两样。
  static resultReason: string | null = null;
  static resultCause: ResultCause | null = null;

  // 按当前语言写的死因或通关语，英文时就是 resultReason。
  static get resultDescription(): string | null {
    const { resultReason, resultCause } = Dungeon;
    return resultReason === null ? null : describeResult(resultReason, resultCause);
  }

  // 直接给一句话时没有标识，原样显示。
  static set resultDescription(reason: string | null) {
    Dungeon.resultReason = reason;
    Dungeon.resultCause = null;
  }

  static chapters = new Set<number>();

  // 英雄看得见哪些格子。数组本身不更换，只改内容。和 LevelGrid.fieldOfView 不是同一份。
  static readonly visible: boolean[] = flags();

  static nightMode = false;

  // 掉进坑里、还没落到下面那层的物品，键是目标层数。
  static droppedItems = new SparseArray<Item[]>();

  static get hero(): Hero {
    return present(Dungeon.heroOrNull, 'Dungeon.hero');
  }

  static set hero(value: Hero) {
    Dungeon.heroOrNull = value;
  }

  static get level(): Level {
    return present(Dungeon.levelOrNull, 'Dungeon.level');
  }

  static set level(value: Level) {
    Dungeon.levelOrNull = value;
  }

  static isChallenged(mask: number): boolean {
    return (Dungeon.challenges & mask) !== 0;
  }

  static shopOnLevel(): boolean {
    return Dungeon.depth === 6 || Dungeon.depth === 11 || Dungeon.depth === 16;
  }

  static bossLevel(depth = Dungeon.depth): boolean {
    return depth === 5 || depth === 10 || depth === 15 || depth === 20 || depth === 25;
  }

  static dropToChasm(item: Item): void {
    const depth = Dungeon.depth + 1;
    let dropped = Dungeon.droppedItems.get(depth);
    if (dropped === null) {
      dropped = [];
      Dungeon.droppedItems.put(depth, dropped);
    }
    dropped.push(item);
  }

  static posNeeded(): boolean {
    return chance(
      [
        [4, 2],
        [9, 4],
        [14, 6],
        [19, 8],
        [24, 9],
      ],
      Dungeon.potionOfStrength,
    );
  }

  static souNeeded(): boolean {
    return chance(
      [
        [5, 3],
        [10, 6],
        [15, 9],
        [20, 12],
        [25, 13],
      ],
      Dungeon.scrollsOfUpgrade,
    );
  }

  static soeNeeded(): boolean {
    return Random.Int(12 * (1 + Dungeon.scrollsOfEnchantment)) < Dungeon.depth;
  }

  static fail(desc: string): void {
    Dungeon.resultDescription = desc;
    Dungeon.resultCause = causeOf(desc, Dungeon.depth);
    if (Dungeon.hero.belongings.getItem(classOf('Ankh')) === null) {
      classOf('Rankings').submit(false);
    }
  }

  static win(desc: string): void {
    Dungeon.hero.belongings.identify();

    if (Dungeon.challenges !== 0) {
      Badges.validateChampion();
    }

    Dungeon.resultDescription = desc;
    Dungeon.resultCause = causeOf(desc, Dungeon.depth);
    classOf('Rankings').submit(true);
  }

  static observe(): void {
    const level = Dungeon.levelOrNull;
    if (level === null) {
      return;
    }

    level.updateFieldOfView(Dungeon.hero);
    copy(LevelGrid.fieldOfView, Dungeon.visible);

    BArray.or(level.visited, Dungeon.visible, level.visited);

    if (GameScene.isOpen) {
      notify({ kind: 'observed' });
    }
  }

  // 朝 to 走的下一格，走不了时是 -1。
  static findPath(
    ch: Char,
    from: number,
    to: number,
    pass: readonly boolean[],
    visible: readonly boolean[],
  ): number {
    // 目标就在旁边时，不看会不会飞，也不看狂乱。
    if (LevelGrid.adjacent(from, to)) {
      return Actor.findChar(to) === null && (at(pass, to) || at(LevelGrid.avoid, to)) ? to : -1;
    }

    if (ch.flying || ch.buff(classOf('Amok')) !== null || ch.buff(classOf('Rage')) !== null) {
      BArray.or(pass, LevelGrid.avoid, passable);
    } else {
      copy(pass, passable);
    }

    blockVisibleChars(visible);

    return PathFinder.getStep(from, to, passable);
  }

  // 远离 from 的下一格，走不了时是 -1。
  static flee(
    ch: Char,
    cur: number,
    from: number,
    pass: readonly boolean[],
    visible: readonly boolean[],
  ): number {
    if (ch.flying) {
      BArray.or(pass, LevelGrid.avoid, passable);
    } else {
      copy(pass, passable);
    }

    blockVisibleChars(visible);
    setAt(passable, cur, true);

    return PathFinder.getStepBack(cur, from, passable);
  }
}

onReset(() => {
  Dungeon.potionOfStrength = 0;
  Dungeon.scrollsOfUpgrade = 0;
  Dungeon.scrollsOfEnchantment = 0;
  Dungeon.dewVial = false;
  Dungeon.challenges = 0;
  Dungeon.heroOrNull = null;
  Dungeon.levelOrNull = null;
  Dungeon.depth = 0;
  Dungeon.gold = 0;
  Dungeon.resultDescription = null;
  Dungeon.chapters = new Set();
  Dungeon.visible.fill(false);
  Dungeon.nightMode = false;
  Dungeon.droppedItems = new SparseArray();
  passable.fill(false);
});
