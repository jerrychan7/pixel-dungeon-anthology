// 地牢页里开什么窗口、问题和点到的格子交给谁、按键做什么。这里不碰页面，窗口的内容只是数据，
// 画出来由 DungeonUi.tsx 做。
// 对应 [GameScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/GameScene.java#selectItem,handleCell,onBackPressed,onMenuPressed)、
// [WndBag.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBag.java#lastBag,lastMode,seedPouch)、
// [WndBlacksmith.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndBlacksmith.java#WndBlacksmith)。

import { CHAPTERS } from '@content/story-texts';
import type { GameEvent, ItemRef, QuestionId } from '@logic/GameEvent';
import type { GameInput } from '@logic/GameInput';
import type { GameQueries } from '@logic/GameQueries';
import type { BagMode, Question } from '@logic/questions';
import type { ItemDetails, ItemView } from '@logic/queries/item-view';
import type { BagKind, BagsView } from '@logic/queries/windows';
import { type Key, Keys } from '@platform/Keys';
import { bagWindowWidth } from './windows/bag-layout';
import { WindowStack, type WindowSpec } from './windows/window-stack';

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
  | { readonly kind: 'message'; readonly text: string }
  | { readonly kind: 'story'; readonly text: string; readonly onClose: () => void };

export interface SessionDeps<C> {
  readonly queries: Pick<
    typeof GameQueries,
    'bags' | 'itemDetails' | 'isSelectable' | 'verifyReforge' | 'hud'
  >;
  readonly input: Pick<GameInput, 'answer' | 'cancel' | 'tapCell' | 'useItem' | 'setQuickslot'>;
  /** 把窗口的数据换成窗口栈里放的内容 */
  readonly content: (data: WindowData) => C;
  /** 页面是不是横的 */
  readonly wide: () => boolean;
}

interface BagOptions {
  readonly mode: BagMode;
  readonly title?: string;
  readonly bag?: BagKind;
  readonly onItem: (item: ItemView) => void;
  readonly onGold?: () => void;
  readonly onLongPress?: (item: ItemView) => void;
}

const QUICKSLOT_TITLE = 'Select an item for the quickslot';
const REFORGE_TITLE = 'Select an item to reforge';

// 返回做背包窗口的函数。上次看的包记在里面。
function createBagSpec<C>(deps: SessionDeps<C>): (options: BagOptions) => WindowSpec<C> {
  const { queries } = deps;
  let lastBag: { readonly kind: BagKind; readonly mode: BagMode } | null = null;

  // 选种子时先看种子袋；别的时候，范围和上次一样就接着看上次的包。
  const chooseBag = (view: BagsView, mode: BagMode): BagKind => {
    const has = (kind: BagKind) => view.bags.some((bag) => bag.kind === kind);
    if (mode === 'seed') {
      return has('seedPouch') ? 'seedPouch' : 'backpack';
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
      label: options.title === undefined || options.title === '' ? 'Backpack' : options.title,
      frame: 'tab-set',
      width: bagWindowWidth(wide),
      content: deps.content({
        kind: 'bag',
        view,
        title: options.title ?? '',
        initialBag,
        wide,
        isSelectable: (ref) => queries.isSelectable(ref, mode),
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
  const text = CHAPTERS.get(chapter);
  if (text === undefined) {
    return;
  }
  const key: number = stack.open({
    label: 'Story',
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

export function createSession<C>(deps: SessionDeps<C>) {
  const { queries, input } = deps;
  const stack = new WindowStack<C>((question, given) => {
    input.answer(question, given);
  });
  const promptListeners = new Set<(prompt: string | null) => void>();
  let cellQuestion: { readonly id: QuestionId; readonly prompt: string } | null = null;

  const setCellQuestion = (next: typeof cellQuestion): void => {
    cellQuestion = next;
    for (const listener of promptListeners) {
      listener(next?.prompt ?? null);
    }
  };

  const bagSpec = createBagSpec(deps);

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

  // 打开别的窗口以前，正在问的格子先回答「没选」。notify 途中不能调这个。
  const dropCellQuestion = (): void => {
    if (cellQuestion !== null) {
      const { id } = cellQuestion;
      setCellQuestion(null);
      input.answer(id, null);
    }
  };

  const openBag = (bag?: BagKind): void => {
    dropCellQuestion();
    let bagKey = 0;
    // 动作按钮和长按都要先收起窗口，再用物品：用的过程中可能接着开新窗口。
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
        onLongPress: (item) => {
          const action = queries.itemDetails(item.ref)?.defaultAction;
          if (action !== null && action !== undefined) {
            use(item.ref, action);
          }
        },
      }),
    });
  };

  const ask = (question: Question): void => {
    if (question.kind === 'cell') {
      setCellQuestion({ id: question.id, prompt: question.prompt });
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
          title: question.title,
          onItem: (item) => {
            resolve({ item: item.ref });
          },
        }),
      );
    } else {
      stack.ask(question, (resolve) => ({
        label: 'Troll blacksmith',
        content: deps.content({
          kind: 'blacksmith',
          question,
          pick: (picked) => {
            pickItem('upgradeable', REFORGE_TITLE, picked);
          },
          verify: (first, second) => {
            const reason = queries.verifyReforge(first, second);
            if (reason !== null) {
              open(reason, { kind: 'message', text: reason });
            }
            return reason === null;
          },
          reforge: (first, second) => {
            resolve({ items: [first, second] });
          },
        }),
      }));
    }
  };

  return {
    stack,
    ask,
    openBag,

    subscribePrompt(listener: (prompt: string | null) => void): () => void {
      promptListeners.add(listener);
      listener(cellQuestion?.prompt ?? null);
      return () => {
        promptListeners.delete(listener);
      };
    },

    withdraw(question: QuestionId): void {
      if (cellQuestion?.id === question) {
        setCellQuestion(null);
      } else {
        stack.withdraw(question);
      }
    },

    /** 画面点到了一格，-1 是地图外。 */
    cell(cell: number): void {
      // 弹出窗口时手指可能还按着地牢，松开以后不能算点了一格。
      if (stack.top !== null) {
        return;
      }
      if (cellQuestion === null) {
        input.tapCell(cell);
        return;
      }
      const { id } = cellQuestion;
      setCellQuestion(null);
      input.answer(id, cell === -1 ? null : { cell });
    },

    closePrompt(): void {
      input.cancel();
    },

    selectQuickslot(slot: 1 | 2): void {
      dropCellQuestion();
      pickItem('quickslot', QUICKSLOT_TITLE, (item) => {
        input.setQuickslot(slot, item.ref);
      });
    },

    /** 没有窗口时的按键；有窗口时按键先被窗口栈拦走。 */
    key(key: Key): void {
      if (!key.pressed || stack.top !== null) {
        return;
      }
      if (key.code === Keys.BACK) {
        input.cancel();
      } else if (queries.hud().ready) {
        openBag();
      }
    },

    /** notify 里调用，只改界面自己的状态。 */
    handle(event: GameEvent): void {
      if (event.kind === 'leave') {
        stack.clear();
        setCellQuestion(null);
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
