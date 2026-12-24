// 现在开着哪些窗口、谁在最上面。
// 对应 [Window.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/Window.java#hide,destroy,onSignal,onBackPressed,onMenuPressed)
// 里窗口怎样关、按键归谁的部分。这里不碰页面，画出来由 WindowHost.tsx 做。
//
// 和逻辑的来往：收到问题调用 ask，逻辑收回时调用 withdraw。窗口回答时用 ask 给它的 resolve：
// 先收起窗口再回答，回答途中逻辑接着提的问题才不会被误关。
// 回答抛错时（回答和问题对不上，逻辑保留问题）把窗口放回原处。
// 换层时，调用 closeLevel 的地方还要调用 clear。

import type { QuestionId } from '@logic/GameEvent';
import type { Answer, Question } from '@logic/questions';
import { type Key, Keys } from '@platform/Keys';
import type { ChromeType } from '../widgets/chrome';

/** 打开一个窗口要给的东西。C 是窗口内容的类型。 */
export interface WindowSpec<C> {
  /** 读屏软件读出的窗口名称 */
  readonly label: string;
  readonly content: C;
  /** 窗口里说明情况的正文的 id，读屏软件念完名称接着念它 */
  readonly describedBy?: string;
  /** 外框的图，不写是普通窗口 */
  readonly frame?: ChromeType;
  /** 外框的宽度，单位是原版像素，不写是 130。横屏背包一行六格要 187 左右。 */
  readonly width?: number;
  /** 能不能按返回键或点外面关掉，不写是能 */
  readonly closable?: boolean;
  /** 返回键或点外面关掉以后调用 */
  readonly onDismiss?: () => void;
  /** 菜单键。不写时菜单键没有作用。 */
  readonly onMenu?: () => void;
}

export interface OpenWindow<C> extends WindowSpec<C> {
  readonly key: number;
  readonly question: QuestionId | null;
}

/** 选格子不弹窗口，由地牢界面自己处理。 */
export type WindowQuestion = Exclude<Question, { readonly kind: 'cell' }>;

export class WindowStack<C> {
  private windows: readonly OpenWindow<C>[] = [];
  private lastKey = 0;
  private readonly listeners = new Set<() => void>();
  private readonly answer: (question: QuestionId, answer: Answer) => void;
  // 还有几处要求窗口别关。
  private holds = 0;
  private readonly keyListener = {
    onSignal: (key: Key): void => {
      // 松开也拦住，下面的页面一个按键都收不到。
      Keys.event.cancel();
      if (key.pressed) {
        if (key.code === Keys.BACK) {
          this.back();
        } else {
          this.menu();
        }
      }
    },
  };

  /** answer 一般是 GameInput.answer。 */
  constructor(answer: (question: QuestionId, answer: Answer) => void) {
    this.answer = answer;
  }

  get entries(): readonly OpenWindow<C>[] {
    return this.windows;
  }

  get top(): OpenWindow<C> | null {
    return this.windows.at(-1) ?? null;
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  /** 返回这个窗口的编号，close 用它收起。 */
  open(spec: WindowSpec<C>): number {
    return this.push(spec, null);
  }

  /** 为一个问题开窗口。make 拿到的 resolve 收起这个窗口并回答，窗口已经不在时什么也不做。 */
  ask(question: WindowQuestion, make: (resolve: (answer: Answer) => void) => WindowSpec<C>): void {
    const key = this.lastKey + 1;
    const spec = make((answer) => {
      const index = this.windows.findIndex((entry) => entry.key === key);
      const entry = this.windows[index];
      if (entry === undefined) {
        return;
      }
      this.close(key);
      try {
        this.answer(question.id, answer);
      } catch (error) {
        this.update(this.windows.toSpliced(index, 0, entry));
        throw error;
      }
    });
    const closable = question.kind !== 'dialog' || question.closable;
    this.push({ ...spec, closable }, question.id);
  }

  /** 收掉这个问题的窗口，不回答。没有对应的窗口时什么也不做。 */
  withdraw(question: QuestionId): void {
    const found = this.windows.find((entry) => entry.question === question);
    if (found !== undefined) {
      this.close(found.key);
    }
  }

  /** 收起一个窗口，不调用任何回调。返回它原来开没开着。 */
  close(key: number): boolean {
    const next = this.windows.filter((entry) => entry.key !== key);
    if (next.length === this.windows.length) {
      return false;
    }
    this.update(next);
    return true;
  }

  /** 全部收起，不回答任何问题，也不调用任何回调。换层时用。 */
  clear(): void {
    this.update([]);
  }

  /** 收起规则代码没在等回答的窗口，不调用任何回调。 */
  closeAnswerless(): void {
    this.update(this.windows.filter((entry) => entry.question !== null));
  }

  /** 从现在起返回键和点外面关不掉任何窗口，直到调用返回的函数。close 和 clear 不受影响。 */
  keepOpen(): () => void {
    this.holds += 1;
    let held = true;
    return () => {
      if (held) {
        held = false;
        this.holds -= 1;
      }
    };
  }

  /** 按返回键或点外面：只作用于最上面的窗口。 */
  back(): void {
    const { top } = this;
    if (top === null || top.closable === false || this.holds > 0) {
      return;
    }
    this.close(top.key);
    if (top.question !== null) {
      this.answer(top.question, null);
    }
    top.onDismiss?.();
  }

  menu(): void {
    this.top?.onMenu?.();
  }

  private push(spec: WindowSpec<C>, question: QuestionId | null): number {
    this.lastKey += 1;
    this.update([...this.windows, { ...spec, key: this.lastKey, question }]);
    return this.lastKey;
  }

  private update(next: readonly OpenWindow<C>[]): void {
    this.windows = next;
    // 后登记的监听者先收到。有窗口时才登记，这样它总排在场景的监听者前面。
    if (next.length === 0) {
      Keys.event.remove(this.keyListener);
    } else {
      Keys.event.add(this.keyListener);
    }
    for (const listener of this.listeners) {
      listener();
    }
  }
}
