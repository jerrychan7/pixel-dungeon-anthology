// 画面和界面只通过这里的方法操作逻辑，约定见 [两边各实现什么](/docs/research/original/logic-to-view-calls.md#两边各实现什么)。
// 每个方法先检查是不是正在 notify、ask 或 withdraw。
// 对应 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#pause,handleCell,cancel,ready,defaultCellListener) 和 update 里推进行动者的一步，[CellSelector.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/CellSelector.java#enabled,select,cancel)，[SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#create) 给徽章的那一步，[WndRanking.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndRanking.java#WndRanking,StatsTab,ItemsTab,getQuickslot) 读出一局并取要显示的数据。

import type { Badge } from '@content/Badge';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { ItemRef, QuestionId, WaitId } from '@logic/GameEvent';
import type { Item } from '@logic/items/Item';
import type { Answer } from '@logic/questions';
import { Actor } from '@logic/actors/Actor';
import { abandonResurrect } from '@logic/actors/hero/HeroDeath';
import { Badges } from '@logic/Badges';
import { Dungeon } from '@logic/Dungeon';
import { DungeonSaves } from '@logic/DungeonSaves';
import { GameQueries } from '@logic/GameQueries';
import { itemOf, itemRef } from '@logic/item-refs';
import { isLeaving } from '@logic/leaving';
import {
  changeLevel,
  closeLevel,
  endWithAmulet,
  enterLevel,
  loadGame,
  startGame,
} from '@logic/LevelChange';
import { assertNotSending } from '@logic/outside';
import {
  answerCellQuestion,
  answerQuestion,
  cancelCellQuestion,
  questionOf,
  withdrawCellQuestion,
} from '@logic/questions';
import { QuickSlot, type QuickSlotValue } from '@logic/QuickSlot';
import { onReset } from '@logic/reset';
import { Statistics } from '@logic/Statistics';
import { finishWait } from '@logic/waits';
import { present } from '@shared/at';

/** 排行榜里一局的内容。物品只给编号，界面用它查物品的详情，只看不操作。 */
export interface RankingView {
  readonly heroClass: HeroClass;
  /** 头像用的护甲阶数 */
  readonly tier: number;
  readonly className: string;
  readonly level: number;
  readonly challenges: number;
  /** 不算虚弱的力量 */
  readonly strength: number;
  readonly health: number;
  /** 游戏时长，截断成整数 */
  readonly duration: number;
  readonly depth: number;
  readonly enemiesSlain: number;
  readonly goldCollected: number;
  readonly foodEaten: number;
  readonly potionsCooked: number;
  readonly ankhsUsed: number;
  /** 穿着的武器、护甲、戒指里有的那些 */
  readonly equipment: readonly ItemRef[];
  /** 两格快捷栏里还在身上的物品 */
  readonly quickslots: readonly ItemRef[];
  readonly badges: readonly Badge[];
}

/** 逻辑对外公开的方法，由画面和界面调用。 */
export interface GameInput {
  /** 每帧在动画更新以后调用一次 */
  process(): void;
  finish(wait: WaitId): void;
  answer(question: QuestionId, answer: Answer): void;

  // 玩家的操作。英雄没准备好时，tapCell 等于 cancel；cancel 和 showSecondQuickslot 照常；其余都不做事
  tapCell(cell: number): void;
  cancel(): boolean;
  useItem(item: ItemRef, action: string): void;
  rest(tillHealthy: boolean): void;
  search(): void;
  /** 接着做上次被打断的事 */
  resume(): void;
  setQuickslot(slot: 1 | 2, item: ItemRef): void;
  /** 点一下快捷栏：第一次使用物品并自动找目标，已经瞄准时向目标使用 */
  tapQuickslot(slot: 1 | 2): void;
  /** 显示或收起第二格快捷栏。只改设置，英雄没准备好时也起作用 */
  showSecondQuickslot(shown: boolean): void;

  // 离开和进入一层
  /** 收到 leave 以后，下一帧开头调用 */
  closeLevel(): void;
  /** 按逻辑记下的方式换层；读写存档、生成关卡都在里面，出错时抛错 */
  changeLevel(): void;
  /** 新开一局，代替 changeLevel。challenges 是挑战的标志位；死后马上重来时跳过第一章的故事 */
  startGame(heroClass: HeroClass, challenges: number, skipFirstStory: boolean): void;
  /** 读档，代替 changeLevel；没有存档或者内容坏了时抛错 */
  loadGame(heroClass: HeroClass): void;
  /** 在护身符页选择结束：算通关，删掉存档 */
  endWithAmulet(): void;
  /** 画面按新的一层建好以后调用 */
  enterLevel(): void;
  /** 切到后台时调用。正在问要不要复活时问题留着，不写存档 */
  save(): void;
  /** 从菜单退出时调用，代替 save。正在问要不要复活时当作放弃 */
  saveBeforeQuit(): void;
  /** 走到地面。收到去向是 surface 的 leave 以后，在 closeLevel 之前调用，否则徽章的事件发不出去 */
  reachSurface(): void;
  /** 从排行榜打开一局。会盖掉当前这一局的数据；读不出来时抛错 */
  openRanking(fileName: string): RankingView;
}

// 进入一层以后，第一次 process 返回之前是假，玩家的操作不起作用。
let started = false;

onReset(() => {
  started = false;
});

// 换层途中，或者进入一层以后还没有推进过，玩家的操作不起作用。
function isBlocked(): boolean {
  return isLeaving() || !started;
}

function canOperate(): boolean {
  return !isBlocked() && Dungeon.hero.ready;
}

// 原版的 GameScene.ready：回到平时的状态。
function backToNormal(): void {
  withdrawCellQuestion();
  QuickSlot.cancel();
}

// 打断英雄正在做的事。返回有没有可以打断的。
function interruptHero(): boolean {
  const { hero } = Dungeon;
  if (hero.curAction === null && !hero.restoreHealth) {
    return false;
  }
  hero.curAction = null;
  hero.restoreHealth = false;
  return true;
}

function cancel(): boolean {
  if (interruptHero()) {
    return true;
  }
  const canceled = cancelCellQuestion();
  if (canceled) {
    backToNormal();
  }
  return canceled;
}

function tapCell(cell: number): void {
  if (!Dungeon.hero.ready || cell === -1) {
    cancel();
    return;
  }
  if (Dungeon.hero.handle(cell)) {
    Dungeon.hero.next();
  }
  backToNormal();
}

function answerCell(question: QuestionId, answer: Answer): void {
  if (Dungeon.hero.ready) {
    answerQuestion(question, answer);
  } else {
    // 按取消处理。界面回答以后已经收起了提示，所以有东西可以打断时，也要结束这个问题。
    interruptHero();
    answerQuestion(question, null);
  }
  backToNormal();
}

function answer(question: QuestionId, given: Answer): void {
  const asked = questionOf(question);
  if (asked === null) {
    return;
  }
  if (asked.kind === 'cell') {
    answerCell(question, given);
    return;
  }
  if (asked.kind === 'item' && given !== null && 'item' in given && itemOf(given.item) === null) {
    // 物品已经没了，当成没有选。
    answerQuestion(question, null);
    return;
  }
  if (
    asked.kind === 'reforge' &&
    given !== null &&
    'items' in given &&
    GameQueries.verifyReforge(...given.items) !== null
  ) {
    // 不合格，问题保留，等界面重新回答。
    return;
  }
  answerQuestion(question, given);
}

function tapQuickslot(slot: 1 | 2): void {
  if (QuickSlot.isTargeting(slot)) {
    // 相当于点了目标那一格。目标已经清掉时原版抛空指针，这里也抛错。
    const cell = present(QuickSlot.lastTarget, '快捷栏瞄准的目标').pos;
    if (answerCellQuestion(cell)) {
      backToNormal();
    } else {
      tapCell(cell);
    }
    return;
  }
  if (QuickSlot.isUsable(slot)) {
    QuickSlot.useTargeting(slot);
    present(QuickSlot.select(slot), '快捷栏里的物品').executeDefault(Dungeon.hero);
  }
}

// 编号失效时什么也不做。
function withItem(ref: ItemRef, use: (item: Item) => void): void {
  const item = itemOf(ref);
  if (item !== null) {
    use(item);
  }
}

// 快捷栏里的值现在对应身上的哪一件；不在身上时是 null。
function carried(value: QuickSlotValue): Item | null {
  if (value === null) {
    return null;
  }
  const { belongings } = Dungeon.hero;
  if (typeof value === 'function') {
    return belongings.getItem(value);
  }
  // 和原版一样，只看背包，穿在身上的不算。
  return belongings.backpack.contains(value) ? value : null;
}

function refs(items: readonly (Item | null)[]): ItemRef[] {
  return items.filter((item) => item !== null).map((item) => itemRef(item));
}

function openRanking(fileName: string): RankingView {
  Badges.loadGlobal();
  DungeonSaves.loadGameFile(fileName);

  const { hero } = Dungeon;
  const { weapon, armor, ring1, ring2 } = hero.belongings;
  return {
    heroClass: hero.heroClass,
    tier: hero.tier(),
    className: hero.className(),
    level: hero.lvl,
    challenges: Dungeon.challenges,
    strength: hero.STRValue,
    health: hero.HT,
    duration: Math.trunc(Statistics.duration),
    depth: Statistics.deepestFloor,
    enemiesSlain: Statistics.enemiesSlain,
    goldCollected: Statistics.goldCollected,
    foodEaten: Statistics.foodEaten,
    potionsCooked: Statistics.potionsCooked,
    ankhsUsed: Statistics.ankhsUsed,
    equipment: refs([weapon, armor, ring1, ring2]),
    quickslots: refs([carried(QuickSlot.primaryValue), carried(QuickSlot.secondaryValue)]),
    badges: Badges.filtered(false),
  };
}

function save(): void {
  if (Dungeon.heroOrNull !== null) {
    DungeonSaves.saveAll();
  }
  Badges.saveGlobal();
}

export const GameInput: GameInput = {
  process() {
    assertNotSending();
    if (Dungeon.heroOrNull !== null) {
      Actor.process();
      started = true;
    }
  },

  finish(wait) {
    assertNotSending();
    finishWait(wait);
  },

  answer(question, given) {
    assertNotSending();
    if (!isLeaving()) {
      answer(question, given);
    }
  },

  tapCell(cell) {
    assertNotSending();
    if (!isBlocked()) {
      tapCell(cell);
    }
  },

  cancel() {
    assertNotSending();
    return !isBlocked() && cancel();
  },

  useItem(ref, action) {
    assertNotSending();
    if (canOperate()) {
      withItem(ref, (item) => {
        item.execute(Dungeon.hero, action);
      });
    }
  },

  rest(tillHealthy) {
    assertNotSending();
    if (canOperate()) {
      Dungeon.hero.rest(tillHealthy);
    }
  },

  search() {
    assertNotSending();
    if (canOperate()) {
      Dungeon.hero.search(true);
    }
  },

  resume() {
    assertNotSending();
    if (canOperate()) {
      Dungeon.hero.resume();
    }
  },

  setQuickslot(slot, ref) {
    assertNotSending();
    if (canOperate()) {
      withItem(ref, (item) => {
        QuickSlot.set(slot, item);
      });
    }
  },

  tapQuickslot(slot) {
    assertNotSending();
    if (canOperate()) {
      tapQuickslot(slot);
    }
  },

  showSecondQuickslot(shown) {
    assertNotSending();
    QuickSlot.secondShown = shown;
  },

  closeLevel() {
    assertNotSending();
    started = false;
    closeLevel();
  },

  changeLevel() {
    assertNotSending();
    changeLevel();
  },

  startGame(heroClass, challenges, skipFirstStory) {
    assertNotSending();
    started = false;
    startGame(heroClass, challenges, skipFirstStory);
  },

  loadGame(heroClass) {
    assertNotSending();
    started = false;
    loadGame(heroClass);
  },

  endWithAmulet() {
    assertNotSending();
    endWithAmulet();
  },

  enterLevel() {
    assertNotSending();
    enterLevel();
  },

  save() {
    assertNotSending();
    save();
  },

  saveBeforeQuit() {
    assertNotSending();
    abandonResurrect();
    save();
  },

  reachSurface() {
    assertNotSending();
    Badges.validateHappyEnd();
  },

  openRanking(fileName) {
    assertNotSending();
    return openRanking(fileName);
  },
};
