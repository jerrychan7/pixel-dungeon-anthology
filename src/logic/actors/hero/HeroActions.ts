// 对应 [Hero.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/actors/hero/Hero.java#handle,actMove,actInteract,actBuy,actCook,actPickUp,actOpenChest,actUnlock,actDescend,actAscend,actAttack,TXT_LEAVE,TXT_SOMETHING_ELSE,TXT_LOCKED_CHEST,TXT_LOCKED_DOOR)，
// 和 act 里按动作的种类分派的部分。原版的私有方法写成以英雄为第一个参数的函数。

import type { Hero } from '@logic/actors/hero/Hero';
import type { HeroAction } from '@logic/actors/hero/HeroAction';
import type { Heap } from '@logic/items/Heap';
import type { HeapType as HeapKind } from '@logic/items/HeapType';
import type { Item } from '@logic/items/Item';
import { Actor } from '@logic/actors/Actor';
import { Hunger } from '@logic/actors/buffs/Hunger';
import {
  HeroActionAscend,
  HeroActionAttack,
  HeroActionBuy,
  HeroActionCook,
  HeroActionDescend,
  HeroActionInteract,
  HeroActionMove,
  HeroActionOpenChest,
  HeroActionPickUp,
  HeroActionUnlock,
} from '@logic/actors/hero/HeroAction';
import { NPC } from '@logic/actors/mobs/npcs/NPC';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSaves } from '@logic/DungeonSaves';
import { GLog } from '@logic/GLog';
import { Amulet } from '@logic/items/Amulet';
import { Dewdrop } from '@logic/items/Dewdrop';
import { HeapType } from '@logic/items/HeapType';
import { GoldenKey } from '@logic/items/keys/GoldenKey';
import { IronKey } from '@logic/items/keys/IronKey';
import { Key } from '@logic/items/keys/Key';
import { SkeletonKey } from '@logic/items/keys/SkeletonKey';
import { PotionOfMight } from '@logic/items/potions/PotionOfMight';
import { PotionOfStrength } from '@logic/items/potions/PotionOfStrength';
import { ScrollOfEnchantment } from '@logic/items/scrolls/ScrollOfEnchantment';
import { ScrollOfUpgrade } from '@logic/items/scrolls/ScrollOfUpgrade';
import { askToBuy } from '@logic/items/trade';
import { leaveLevel } from '@logic/leaving';
import { AlchemyPot } from '@logic/levels/features/AlchemyPot';
import { Sign } from '@logic/levels/features/Sign';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { notify } from '@logic/outside';
import { ask } from '@logic/questions';
import { Assets } from '@content/Assets';
import { ResultDescriptions } from '@content/ResultDescriptions';
import { at } from '@shared/at';

const TXT_LEAVE = 'One does not simply leave Pixel Dungeon.';

// 和 Hero.TXT_YOU_NOW_HAVE 相同。Hero.ts 导入这个文件，这里不反过来导入它。
const TXT_YOU_NOW_HAVE = 'You now have %s';

const TXT_SOMETHING_ELSE = 'There is something else here';
const TXT_LOCKED_CHEST = "This chest is locked and you don't have matching key";
const TXT_LOCKED_DOOR = "You don't have a matching key";

// 走近一步。走不动就准备好，等玩家的下一个操作。
function comeCloser(hero: Hero, target: number): boolean {
  if (hero.getCloser(target)) {
    return true;
  }
  hero.becomeReady();
  return false;
}

// 原版 act 里的一串 instanceof。返回值就是 act 的返回值。
export function perform(hero: Hero, action: HeroAction): boolean {
  if (action instanceof HeroActionMove) {
    return actMove(hero, action);
  }
  if (action instanceof HeroActionInteract) {
    return actInteract(hero, action);
  }
  if (action instanceof HeroActionBuy) {
    return actBuy(hero, action);
  }
  if (action instanceof HeroActionPickUp) {
    return actPickUp(hero, action);
  }
  if (action instanceof HeroActionOpenChest) {
    return actOpenChest(hero, action);
  }
  if (action instanceof HeroActionUnlock) {
    return actUnlock(hero, action);
  }
  if (action instanceof HeroActionDescend) {
    return actDescend(hero, action);
  }
  if (action instanceof HeroActionAscend) {
    return actAscend(hero, action);
  }
  if (action instanceof HeroActionAttack) {
    return actAttack(hero, action);
  }
  if (action instanceof HeroActionCook) {
    return actCook(hero, action);
  }
  return false;
}

function actMove(hero: Hero, action: HeroActionMove): boolean {
  if (hero.getCloser(action.dst)) {
    return true;
  }
  if (at(Dungeon.level.map, hero.pos) === Terrain.SIGN) {
    Sign.read(hero.pos);
  }
  hero.becomeReady();

  return false;
}

function actInteract(hero: Hero, action: HeroActionInteract): boolean {
  const { npc } = action;

  if (LevelGrid.adjacent(hero.pos, npc.pos)) {
    hero.becomeReady();
    hero.sprite.turnTo(hero.pos, npc.pos);
    npc.interact();
    return false;
  }

  if (at(LevelGrid.fieldOfView, npc.pos)) {
    return comeCloser(hero, npc.pos);
  }
  hero.becomeReady();
  return false;
}

function actBuy(hero: Hero, action: HeroActionBuy): boolean {
  const { dst } = action;
  if (hero.pos === dst || LevelGrid.adjacent(hero.pos, dst)) {
    hero.becomeReady();

    const heap = Dungeon.level.heaps.get(dst);
    if (heap !== null && heap.type === HeapType.FOR_SALE && heap.size() === 1) {
      askToBuy(heap);
    }

    return false;
  }
  return comeCloser(hero, dst);
}

function actCook(hero: Hero, action: HeroActionCook): boolean {
  const { dst } = action;
  if (at(Dungeon.visible, dst)) {
    hero.becomeReady();
    AlchemyPot.operate(hero, dst);
    return false;
  }
  return comeCloser(hero, dst);
}

function isImportant(item: Item): boolean {
  return (
    ((item instanceof ScrollOfUpgrade || item instanceof ScrollOfEnchantment) && item.isKnown()) ||
    ((item instanceof PotionOfStrength || item instanceof PotionOfMight) && item.isKnown())
  );
}

function actPickUp(hero: Hero, action: HeroActionPickUp): boolean {
  const { dst } = action;
  if (hero.pos !== dst) {
    return comeCloser(hero, dst);
  }

  const heap = Dungeon.level.heaps.get(hero.pos);
  if (heap === null) {
    hero.becomeReady();
    return false;
  }

  const item = heap.pickUp();
  if (item.doPickUp(hero)) {
    // 露珠自己会报告。
    if (!(item instanceof Dewdrop)) {
      if (isImportant(item)) {
        GLog.p(TXT_YOU_NOW_HAVE, item.name());
      } else {
        GLog.i(TXT_YOU_NOW_HAVE, item.name());
      }
    }

    if (!heap.isEmpty()) {
      GLog.i(TXT_SOMETHING_ELSE);
    }
    hero.curAction = null;
  } else {
    Dungeon.level.drop(item, hero.pos).dropped();
    hero.becomeReady();
  }

  return false;
}

function playOpening(type: HeapKind): void {
  if (type === HeapType.TOMB) {
    notify({ kind: 'sound', name: Assets.SND_TOMB });
    notify({ kind: 'shake', strength: 1, seconds: 0.5 });
  } else if (type !== HeapType.SKELETON) {
    notify({ kind: 'sound', name: Assets.SND_UNLOCK });
  }
}

function actOpenChest(hero: Hero, action: HeroActionOpenChest): boolean {
  const { dst } = action;
  if (!LevelGrid.adjacent(hero.pos, dst) && hero.pos !== dst) {
    return comeCloser(hero, dst);
  }

  const heap = Dungeon.level.heaps.get(dst);
  if (heap === null || heap.type === HeapType.HEAP || heap.type === HeapType.FOR_SALE) {
    hero.becomeReady();
    return false;
  }

  hero.theKey = null;

  if (heap.type === HeapType.LOCKED_CHEST || heap.type === HeapType.CRYSTAL_CHEST) {
    hero.theKey = hero.belongings.getKey(GoldenKey, Dungeon.depth);

    if (hero.theKey === null) {
      GLog.w(TXT_LOCKED_CHEST);
      hero.becomeReady();
      return false;
    }
  }

  playOpening(heap.type);

  hero.spend(Key.TIME_TO_UNLOCK);
  hero.sprite.operate(dst);

  return false;
}

function actUnlock(hero: Hero, action: HeroActionUnlock): boolean {
  const doorCell = action.dst;
  if (!LevelGrid.adjacent(hero.pos, doorCell)) {
    return comeCloser(hero, doorCell);
  }

  hero.theKey = null;
  const door = at(Dungeon.level.map, doorCell);

  if (door === Terrain.LOCKED_DOOR) {
    hero.theKey = hero.belongings.getKey(IronKey, Dungeon.depth);
  } else if (door === Terrain.LOCKED_EXIT) {
    hero.theKey = hero.belongings.getKey(SkeletonKey, Dungeon.depth);
  }

  if (hero.theKey === null) {
    GLog.w(TXT_LOCKED_DOOR);
    hero.becomeReady();
  } else {
    hero.spend(Key.TIME_TO_UNLOCK);
    hero.sprite.operate(doorCell);

    notify({ kind: 'sound', name: Assets.SND_UNLOCK });
  }

  return false;
}

// 上下楼要多消耗一点饥饿，已经饿坏时不变。
function useStairs(hero: Hero): void {
  hero.curAction = null;

  const hunger = hero.buff(Hunger);
  if (hunger !== null && !hunger.isStarving()) {
    hunger.satisfy(-Hunger.STARVING / 10);
  }
}

function actDescend(hero: Hero, action: HeroActionDescend): boolean {
  const stairs = action.dst;
  if (hero.pos === stairs && hero.pos === Dungeon.level.exit) {
    useStairs(hero);
    leaveLevel('descend');
    return false;
  }
  return comeCloser(hero, stairs);
}

function actAscend(hero: Hero, action: HeroActionAscend): boolean {
  const stairs = action.dst;
  if (hero.pos !== stairs || hero.pos !== Dungeon.level.entrance) {
    return comeCloser(hero, stairs);
  }

  if (Dungeon.depth !== 1) {
    useStairs(hero);
    leaveLevel('ascend');
  } else if (hero.belongings.getItem(Amulet) === null) {
    ask(
      { kind: 'dialog', icon: null, title: '', text: TXT_LEAVE, options: [], closable: true },
      () => {
        // 只是提示，关掉就算了。
      },
    );
    hero.becomeReady();
  } else {
    Dungeon.win(ResultDescriptions.WIN);
    DungeonSaves.deleteGame(Dungeon.hero.heroClass, true);
    leaveLevel('surface');
  }

  return false;
}

function actAttack(hero: Hero, action: HeroActionAttack): boolean {
  const enemy = action.target;
  hero.enemy = enemy;

  if (LevelGrid.adjacent(hero.pos, enemy.pos) && enemy.isAlive() && !hero.isCharmedBy(enemy)) {
    hero.spend(hero.attackDelay());
    hero.sprite.attack(enemy.pos);

    return false;
  }

  if (at(LevelGrid.fieldOfView, enemy.pos)) {
    return comeCloser(hero, enemy.pos);
  }
  hero.becomeReady();
  return false;
}

// 点了一个看得见的物品堆。
function actionForHeap(heap: Heap, cell: number): HeroAction {
  if (heap.type === HeapType.HEAP) {
    return new HeroActionPickUp(cell);
  }
  if (heap.type === HeapType.FOR_SALE) {
    const item = heap.size() === 1 ? heap.peek() : null;
    return item !== null && item.price() > 0 ? new HeroActionBuy(cell) : new HeroActionPickUp(cell);
  }
  return new HeroActionOpenChest(cell);
}

// 点了一格该做什么。判断的先后不能换。
function actionFor(hero: Hero, cell: number): HeroAction {
  const { level } = Dungeon;
  const terrain = at(level.map, cell);

  if (terrain === Terrain.ALCHEMY && cell !== hero.pos) {
    return new HeroActionCook(cell);
  }

  if (at(LevelGrid.fieldOfView, cell)) {
    const ch = Actor.findChar(cell);
    if (ch !== null && ch.isMob()) {
      return ch instanceof NPC ? new HeroActionInteract(ch) : new HeroActionAttack(ch);
    }

    const heap = level.heaps.get(cell);
    if (heap !== null && heap.type !== HeapType.HIDDEN) {
      return actionForHeap(heap, cell);
    }
  }

  if (terrain === Terrain.LOCKED_DOOR || terrain === Terrain.LOCKED_EXIT) {
    return new HeroActionUnlock(cell);
  }
  if (cell === level.exit) {
    return new HeroActionDescend(cell);
  }
  if (cell === level.entrance) {
    return new HeroActionAscend(cell);
  }
  return new HeroActionMove(cell);
}

export function handle(hero: Hero, cell: number): boolean {
  if (cell === -1) {
    return false;
  }

  const action = actionFor(hero, cell);
  hero.curAction = action;
  if (action instanceof HeroActionMove) {
    hero.lastAction = null;
  }

  return hero.act();
}
