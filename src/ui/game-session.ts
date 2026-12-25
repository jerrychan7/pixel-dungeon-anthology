// 地牢页里开什么窗口、问题和点到的格子交给谁、按键做什么。这里不碰页面，窗口的内容只是数据，
// 画出来由 DungeonUi.tsx 做。
// 对应 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#selectItem,handleCell,onBackPressed,onMenuPressed)、
// 对应 [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#lastBag,lastMode,seedPouch)、
// 对应 [WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#WndBlacksmith)、
// 对应 [WndGame.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndGame.java#WndGame)。
// 点格子算什么在 cell-selection.ts，英雄、图鉴、日志簿、查看的窗口在 info-windows.ts。
// 对应 [QuickSlot.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/QuickSlot.java#TXT_SELECT_ITEM)、[WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#onMenuPressed,onBackPressed)、[WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#TXT_SELECT)。
// 1.9.2a 的改动见 [GameScene.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/scenes/GameScene.java#selectItem)、[WndBag.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/windows/WndBag.java#wandHolster)：选法杖时先看法杖套。

import { chapterText } from '@content/story-texts';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { GameEvent, ItemLook, ItemRef, QuestionId } from '@logic/GameEvent';
import type { GameInput } from '@logic/GameInput';
import type { GameQueries } from '@logic/GameQueries';
import type { Answer, BagMode, Question } from '@logic/questions';
import type { CellView } from '@logic/queries/describe-cell';
import type { BuffView } from '@logic/queries/hud';
import type { ItemDetails, ItemView, TitleTone } from '@logic/queries/item-view';
import type {
  BagKind,
  BagsView,
  CatalogueEntry,
  HeroSheetView,
  JournalEntry,
} from '@logic/queries/windows';
import { type Key, Keys } from '@platform/Keys';
import { createCellSelection } from './cell-selection';
import { createInfoWindows, type InfoDeps } from './info-windows';
import { bagWindowWidth } from './windows/bag-layout';
import { WindowStack, type WindowSpec } from './windows/window-stack';
import { t as hudText } from '@ui/hud/i18n';
import { t as windowText } from '@ui/windows/i18n';

type DialogQuestion = Extract<Question, { readonly kind: 'dialog' }>;

export type WindowData =
  | {
      readonly kind: 'dialog';
      readonly question: DialogQuestion;
      readonly onOption: (index: number) => void;
    }
  | {
      readonly kind: 'bag';
      readonly view: BagsView;
      readonly title: string;
      readonly initialBag: BagKind;
      readonly wide: boolean;
      readonly isSelectable: (ref: ItemRef) => boolean;
      readonly goldSelectable: boolean;
      readonly onItem: (item: ItemView) => void;
      readonly onGold: () => void;
      readonly onLongPress?: (item: ItemView) => void;
      readonly onBagChange: (kind: BagKind) => void;
    }
  | {
      readonly kind: 'item';
      readonly details: ItemDetails;
      readonly onAction?: (action: string) => void;
    }
  | {
      readonly kind: 'blacksmith';
      readonly question: Extract<Question, { readonly kind: 'reforge' }>;
      /** 打开背包挑一件，挑好了调用 picked */
      readonly pick: (picked: (item: ItemView) => void) => void;
      /** 两件能不能重铸；不能时弹出原因 */
      readonly verify: (first: ItemRef, second: ItemRef) => boolean;
      readonly reforge: (first: ItemRef, second: ItemRef) => void;
    }
  | {
      readonly kind: 'menu';
      readonly heroClass: HeroClass;
      readonly challenged: boolean;
      readonly alive: boolean;
      readonly onChallenges: () => void;
      readonly onRestart: () => void;
      readonly onRankings: () => void;
      readonly onMainMenu: () => void;
      readonly onReturn: () => void;
    }
  | { readonly kind: 'challenges'; readonly checked: number }
  | { readonly kind: 'message'; readonly text: string }
  | { readonly kind: 'story'; readonly text: string; readonly onClose: () => void }
  | {
      readonly kind: 'hero';
      readonly sheet: HeroSheetView;
      readonly buffs: readonly BuffView[];
      readonly onCatalogue: () => void;
      readonly onJournal: () => void;
    }
  | {
      readonly kind: 'catalogue';
      readonly potions: readonly CatalogueEntry[];
      readonly scrolls: readonly CatalogueEntry[];
      readonly onSelect: (entry: CatalogueEntry) => void;
    }
  | { readonly kind: 'journal'; readonly entries: readonly JournalEntry[] }
  | { readonly kind: 'cellInfo'; readonly view: Extract<CellView, { readonly kind: 'terrain' }> }
  | { readonly kind: 'mobInfo'; readonly view: Extract<CellView, { readonly kind: 'mob' }> }
  | { readonly kind: 'plantInfo'; readonly view: Extract<CellView, { readonly kind: 'plant' }> }
  | {
      readonly kind: 'itemInfo';
      readonly look: ItemLook;
      readonly title: string;
      readonly titleTone: TitleTone;
      readonly text: string;
      readonly subject: string | null;
    };

export interface SessionDeps<C> {
  readonly queries: InfoDeps<C>['queries'] &
    Pick<
      typeof GameQueries,
      'bags' | 'itemDetails' | 'isSelectable' | 'verifyReforge' | 'hud' | 'currentGame' | 'heroChar'
    >;
  /** 离开地牢：回选职业页，或者用同一个职业和挑战重新开一局 */
  readonly exit: (
    to:
      | { readonly kind: 'menu' }
      | { readonly kind: 'rankings' }
      | { readonly kind: 'restart'; readonly heroClass: HeroClass; readonly challenges: number },
  ) => void;
  readonly input: Pick<GameInput, 'answer' | 'cancel' | 'tapCell' | 'useItem' | 'setQuickslot'>;
  /** 把窗口的数据换成窗口栈里放的内容 */
  readonly content: (data: WindowData) => C;
  /** 页面是不是横的 */
  readonly wide: () => boolean;
}

interface BagOptions {
  readonly mode: BagMode;
  readonly wandClass?: string | undefined;
  readonly title?: string;
  readonly bag?: BagKind;
  readonly onItem: (item: ItemView) => void;
  readonly onGold?: () => void;
  readonly onLongPress?: (item: ItemView) => void;
}

// 返回做背包窗口的函数。上次看的包记在里面。
function createBagSpec<C>(deps: SessionDeps<C>): (options: BagOptions) => WindowSpec<C> {
  const { queries } = deps;
  let lastBag: { readonly kind: BagKind; readonly mode: BagMode } | null = null;

  // 选种子时先看种子袋，选法杖时先看法杖套；别的时候，范围和上次一样就接着看上次的包。
  const chooseBag = (view: BagsView, mode: BagMode): BagKind => {
    const has = (kind: BagKind) => view.bags.some((bag) => bag.kind === kind);
    if (mode === 'seed') {
      return has('seedPouch') ? 'seedPouch' : 'backpack';
    }
    if (mode === 'wand') {
      return has('wandHolster') ? 'wandHolster' : 'backpack';
    }
    return lastBag !== null && lastBag.mode === mode && has(lastBag.kind)
      ? lastBag.kind
      : 'backpack';
  };

  const bagSpec = (options: BagOptions): WindowSpec<C> => {
    const view = queries.bags();
    const { mode, onLongPress } = options;
    const initialBag = options.bag ?? chooseBag(view, mode);
    const wide = deps.wide();
    lastBag = { kind: initialBag, mode };
    return {
      label:
        options.title === undefined || options.title === ''
          ? windowText('WndBag.backpack')
          : options.title,
      frame: 'tab-set',
      width: bagWindowWidth(wide),
      content: deps.content({
        kind: 'bag',
        view,
        title: options.title ?? '',
        initialBag,
        wide,
        isSelectable: (ref) => queries.isSelectable(ref, mode, options.wandClass),
        goldSelectable: mode === 'all' && options.onGold !== undefined,
        onItem: options.onItem,
        onGold: options.onGold ?? (() => {}),
        ...(onLongPress === undefined ? {} : { onLongPress }),
        onBagChange: (kind) => {
          lastBag = { kind, mode };
        },
      }),
    };
  };

  return bagSpec;
}

function openStory<C>(stack: WindowStack<C>, deps: SessionDeps<C>, chapter: number): void {
  const text = chapterText(chapter);
  if (text === undefined) {
    return;
  }
  const key: number = stack.open({
    label: windowText('WndStory.label'),
    frame: 'scroll',
    content: deps.content({
      kind: 'story',
      text,
      onClose: () => {
        stack.close(key);
      },
    }),
  });
}

// 打开地牢里的菜单，和用同一个职业重新开一局。
function createMenu<C>(stack: WindowStack<C>, deps: SessionDeps<C>) {
  const open = (label: string, data: WindowData): number =>
    stack.open({ label, content: deps.content(data) });

  const restart = (): void => {
    const { heroClass, challenges } = deps.queries.currentGame();
    deps.exit({ kind: 'restart', heroClass, challenges });
  };

  const show = (): void => {
    const game = deps.queries.currentGame();
    let key = 0;
    // 先收起菜单，再做按钮的事。
    const then = (run: () => void) => () => {
      if (stack.close(key)) {
        run();
      }
    };
    key = open(windowText('WndGame.menuLabel'), {
      kind: 'menu',
      heroClass: game.heroClass,
      challenged: game.challenges > 0,
      alive: game.alive,
      onChallenges: then(() => {
        open(windowText('WndChallenges.title'), { kind: 'challenges', checked: game.challenges });
      }),
      onRestart: then(restart),
      onRankings: then(() => {
        deps.exit({ kind: 'rankings' });
      }),
      onMainMenu: then(() => {
        deps.exit({ kind: 'menu' });
      }),
      onReturn: then(() => {}),
    });
  };

  return { show, restart };
}

interface SmithWindows {
  readonly pickItem: (mode: BagMode, title: string, picked: (item: ItemView) => void) => void;
  readonly open: (label: string, data: WindowData) => number;
}

// 铁匠问两件装备时开的窗口。
function blacksmithSpec<C>(
  deps: SessionDeps<C>,
  windows: SmithWindows,
  question: Extract<Question, { readonly kind: 'reforge' }>,
  resolve: (answer: Answer) => void,
): WindowSpec<C> {
  return {
    label: windowText('WndBlacksmith.name'),
    content: deps.content({
      kind: 'blacksmith',
      question,
      pick: (picked) => {
        windows.pickItem('upgradeable', windowText('WndBlacksmith.select'), picked);
      },
      verify: (first, second) => {
        const reason = deps.queries.verifyReforge(first, second);
        if (reason !== null) {
          windows.open(reason, { kind: 'message', text: reason });
        }
        return reason === null;
      },
      reforge: (first, second) => {
        resolve({ items: [first, second] });
      },
    }),
  };
}

export function createSession<C>(deps: SessionDeps<C>) {
  const { queries, input } = deps;
  const stack = new WindowStack<C>((question, given) => {
    input.answer(question, given);
  });
  const selection = createCellSelection(input, () => queries.hud().ready);
  const bagSpec = createBagSpec(deps);
  const menu = createMenu(stack, deps);
  const info = createInfoWindows(stack, deps);

  const open = (label: string, data: WindowData): number =>
    stack.open({ label, content: deps.content(data) });

  // 挑一件物品：收起背包以后把它交给 picked。
  const pickItem = (mode: BagMode, title: string, picked: (item: ItemView) => void): void => {
    const key: number = stack.open(
      bagSpec({
        mode,
        title,
        onItem: (item) => {
          if (stack.close(key)) {
            picked(item);
          }
        },
      }),
    );
  };

  const openBag = (bag?: BagKind): void => {
    selection.drop();
    let bagKey = 0;
    // 点动作按钮要先收起窗口，再用物品：用的过程中可能接着开新窗口。
    const use = (ref: ItemRef, action: string): void => {
      if (stack.close(bagKey)) {
        input.useItem(ref, action);
      }
    };
    bagKey = stack.open({
      // 自己打开的背包按菜单键收起。
      onMenu: () => {
        stack.close(bagKey);
      },
      ...bagSpec({
        mode: 'all',
        ...(bag === undefined ? {} : { bag }),
        onItem: (item) => {
          const details = queries.itemDetails(item.ref);
          if (details === null) {
            return;
          }
          const itemKey: number = open(details.title, {
            kind: 'item',
            details,
            onAction: (action) => {
              if (stack.close(itemKey)) {
                use(item.ref, action);
              }
            },
          });
        },
        onGold: () => {
          const details = queries.bags().goldDetails;
          open(details.title, { kind: 'item', details });
        },
        // 长按只把物品放进第一格快捷栏并关窗口，不用它。
        // 原版见 [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#onLongClick)。
        onLongPress: (item) => {
          const action = queries.itemDetails(item.ref)?.defaultAction;
          if (action !== null && action !== undefined && stack.close(bagKey)) {
            input.setQuickslot(1, item.ref);
          }
        },
      }),
    });
  };

  const openMenu = (): void => {
    selection.drop();
    menu.show();
  };

  // 换层和离开地牢时用：收起全部窗口和提示，都不回答。
  const reset = (): void => {
    stack.clear();
    selection.clear();
  };

  const ask = (question: Question): void => {
    selection.question();
    if (question.kind === 'cell') {
      selection.ask(question.id, question.prompt);
    } else if (question.kind === 'dialog') {
      stack.ask(question, (resolve) => ({
        label: question.title || question.text,
        content: deps.content({
          kind: 'dialog',
          question,
          onOption: (option) => {
            resolve({ option });
          },
        }),
      }));
    } else if (question.kind === 'item') {
      stack.ask(question, (resolve) =>
        bagSpec({
          mode: question.mode,
          wandClass: question.wandClass,
          title: question.title,
          onItem: (item) => {
            resolve({ item: item.ref });
          },
        }),
      );
    } else {
      stack.ask(question, (resolve) => blacksmithSpec(deps, { pickItem, open }, question, resolve));
    }
  };

  return {
    stack,
    ask,
    openBag,
    openMenu,
    restart: menu.restart,
    reset,

    subscribePrompt: selection.subscribe,

    withdraw(question: QuestionId): void {
      if (!selection.withdraw(question)) {
        stack.withdraw(question);
      }
    },

    /** 画面点到了一格，-1 是地图外。 */
    cell(cell: number): void {
      // 弹出窗口时手指可能还按着地牢，松开以后不能算点了一格。
      if (stack.top !== null) {
        return;
      }
      const use = selection.pick(cell);
      if (use === 'none') {
        input.tapCell(cell);
      } else if (use === 'examine' && cell !== -1) {
        info.examine(cell);
      }
    },

    closePrompt: selection.close,

    openHero(): void {
      selection.drop();
      info.hero();
    },

    openCatalogue(): void {
      selection.drop();
      info.catalogue();
    },

    examine: selection.examine,

    selectQuickslot(slot: 1 | 2): void {
      selection.drop();
      pickItem('quickslot', hudText('QuickSlot.selectItem'), (item) => {
        input.setQuickslot(slot, item.ref);
      });
    },

    /**
     * 浏览器的按键刚到时调用。有窗口开着时当场交给窗口，返回真：点窗口外面是当场生效的，
     * 按键等到下一帧才处理的话，先按的返回键会落在后点开的窗口上。没有窗口时返回假，照常排队。
     */
    keyNow(key: Key): boolean {
      if (stack.top === null) {
        return false;
      }
      Keys.event.dispatch(key);
      return true;
    },

    /** 没有窗口时的按键；有窗口时按键先被窗口栈拦走。 */
    key(key: Key): void {
      if (!key.pressed || stack.top !== null) {
        return;
      }
      if (key.code === Keys.BACK) {
        // 正在查看时先结束查看；没有可以取消的事时开菜单。
        if (!selection.back()) {
          openMenu();
        }
      } else if (queries.hud().ready) {
        openBag();
      }
    },

    /** notify 里调用，只改界面自己的状态。 */
    handle(event: GameEvent): void {
      if (event.kind === 'leave') {
        reset();
      } else if (event.kind === 'idle') {
        // 英雄准备好了，放弃查看。
        if (event.char === queries.heroChar()) {
          selection.stopExamine();
        }
      } else if (event.kind === 'bagOpened') {
        const bag = queries.bags().bags.find((one) => one.ref === event.bag);
        if (bag !== undefined) {
          // 打开背包可能要回答正在问的格子，notify 途中不能回答，等事件处理完。
          queueMicrotask(() => {
            openBag(bag.kind);
          });
        }
      } else if (event.kind === 'story') {
        openStory(stack, deps, event.chapter);
      }
    },
  };
}

export type Session<C> = ReturnType<typeof createSession<C>>;
