// look、act、wiki、run 的参数和返回，以及要由使用方实现的 Port。全新编写，不对应任何 Java 文件。
// 返回值都是能写成 JSON 的普通数据；文字只是它们的一种写法，见 format.ts。

import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { GameEvent, QuestionId } from '@logic/GameEvent';
import type { GameInput } from '@logic/GameInput';
import type { Answer, Question } from '@logic/questions';
import type { BagKind } from '@logic/queries/windows';

export type Pos = readonly [x: number, y: number];

export interface Status {
  /** 每次 act 和真人改变局面的操作加 1，起始值随机 */
  readonly rev: number;
  readonly depth: number;
  readonly pos: Pos;
  readonly hp: number;
  readonly maxHp: number;
  readonly str: number;
  readonly level: number;
  readonly xp: number;
  readonly maxXp: number;
  readonly gold: number;
  readonly keys: { readonly iron: number; readonly golden: number; readonly skeleton: number };
  /** 状态的名字，按当前语言 */
  readonly buffs: readonly string[];
}

export interface Enemy {
  /** 字母，和 rev 绑定 */
  readonly id: string;
  readonly name: string;
  readonly pos: Pos;
  /** null 表示只是感知到、没看见，不知道生命 */
  readonly hpPct: number | null;
  /** 切比雪夫距离 */
  readonly dist: number;
  readonly state?: 'sleeping' | 'fleeing' | 'passive';
  /** blockedBy 是挡路的敌人的字母；挡路的不在已知敌人里时是 null */
  readonly shot?: 'clear' | { readonly blockedBy: string | null };
}

export interface ItemAt {
  readonly name: string;
  readonly pos: Pos;
  /** 假表示是记住的上次看见时的样子 */
  readonly seenNow: boolean;
}

export interface Place {
  readonly kind: 'stairsDown' | 'stairsUp' | 'lockedDoor' | 'npc' | 'sign' | 'well' | 'alchemy';
  readonly pos: Pos;
  readonly name?: string;
}

export interface Exit {
  readonly pos: Pos;
  readonly door: boolean;
  /** 相对英雄的方向：N NE E SE S SW W NW */
  readonly dir: 'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW';
  readonly steps: number;
}

export interface Gas {
  readonly name: string;
  /** 离英雄近的排前面 */
  readonly cells: readonly Pos[];
  /** 英雄在里面 */
  readonly here: boolean;
}

export interface MapView {
  /** 裁出的范围左上角 */
  readonly x0: number;
  readonly y0: number;
  readonly rows: readonly string[];
  /** 本次地图里出现的少见符号，例如 "& statue" */
  readonly notes: readonly string[];
}

export type Only = 'water' | 'flammable' | 'door' | 'item' | 'trap' | 'unexplored';

export interface MapRequest {
  /** 最多穿过几道门；all 是全部已知。给了 steps 时不看它 */
  readonly range: number | 'all';
  /** 走几步以内 */
  readonly steps?: number;
  readonly only?: Only;
}

export interface BagItem {
  /** 编号，命令里指代物品用 */
  readonly id: number;
  readonly name: string;
  readonly quantity: number;
  /** 身上穿着的是 null，其余是所在的包 */
  readonly bag: BagKind | null;
  /** 可用动作，默认动作排第一 */
  readonly actions: readonly string[];
  readonly defaultAction: string | null;
  /** 背包格子底色看得出的：已知受诅咒，或没鉴定 */
  readonly mark: 'cursed' | 'unidentified' | null;
}

export type QuestionView =
  | {
      readonly kind: 'dialog';
      readonly text: string;
      /** 次序就是 choose 的编号减 1 */
      readonly options: readonly { readonly label: string; readonly enabled: boolean }[];
      readonly closable: boolean;
    }
  /** items 只列能选的 */
  | {
      readonly kind: 'item' | 'reforge';
      readonly title: string;
      readonly items: readonly BagItem[];
    }
  | { readonly kind: 'cell'; readonly prompt: string };

export type ConditionName = 'hp' | 'new' | 'dist' | 'hurt' | 'status' | 'lost';

export type StopReason =
  | ConditionName
  // attack
  | 'target dead'
  | 'gone'
  | 'no ammo'
  | 'blocked'
  // explore
  | 'item'
  | 'stairs found'
  | 'fork'
  | 'explored'
  | 'enemies'
  // search walls
  | 'found'
  | 'searched'
  // 走路和操作
  | 'no effect'
  | 'no path'
  | 'loop'
  // 局面变化
  | 'question'
  | 'level'
  | 'dead'
  | 'ended'
  /** 批量中途的命令在当时的局面下不能做 */
  | 'invalid'
  // 上限和外部
  | 'limit'
  | 'paused'
  | 'human'
  | 'hidden'
  /** 调用方用 ActOptions.signal 中止了这次调用 */
  | 'aborted';

export interface Stop {
  readonly reason: StopReason;
  /** 第几条命令停的，从 0 数 */
  readonly command: number;
  /** 挡路的敌人的字母（blocked by b、路被 a 占住），或者挡路的 NPC，写成「NPC 名字」 */
  readonly by?: string;
}

export type Rejection = 'stale' | 'paused' | 'busy' | 'invalid';

/** 一次能看到的局面：act 的返回和 look 的 status 视图共有的部分。 */
export interface Snapshot {
  readonly status: Status;
  readonly enemies: readonly Enemy[];
  readonly items: readonly ItemAt[];
  readonly places: readonly Place[];
  readonly gas: readonly Gas[];
  readonly exits: readonly Exit[];
  /** exits 只列最近 4 个，这里是没列出来的个数 */
  readonly moreExits: number;
  readonly question: QuestionView | null;
}

/**
 * 现在是哪一页。title 是标题页，start 是选职业页，这两页上只能开新局或读档；loading 是还没载完或正在进地牢；
 * other 是排行榜、徽章、护身符等要真人操作的页。
 */
export type Screen = 'dungeon' | 'title' | 'start' | 'loading' | 'other';

export interface SaveSlot {
  readonly heroClass: HeroClass;
  /** 还没解锁，不能开新局也不能读档 */
  readonly locked: boolean;
  /** 没有存档或者读不出来时是 null */
  readonly saved: { readonly depth: number; readonly level: number } | null;
  /** 有存档文件，但是读不出来 */
  readonly damaged?: true;
}

/** 不在地牢里时看到的东西 */
export interface MenuView {
  readonly rev: number;
  readonly page: Exclude<Screen, 'dungeon'>;
  /** 还没载完、存档还没打开时是空的，这时不知道有没有存档 */
  readonly classes: readonly SaveSlot[];
}

export interface ActResult extends Omit<Snapshot, 'status'> {
  /** 标题页等没有英雄时是 null */
  readonly status: Status | null;
  /** 不在地牢里时是现在的页面和各职业的存档 */
  readonly menu?: MenuView;
  /** 一条命令都没执行时说明为什么 */
  readonly rejected?: Rejection;
  /** 拒绝或停下的补充说明（英文固定文字，或游戏里的原因） */
  readonly message?: string;
  /** 所有命令正常做完时是 null */
  readonly stop: Stop | null;
  /** 这次走了几步、过了几回合、生命变化 */
  readonly steps: number;
  readonly turns: number;
  readonly hpChange: number;
  readonly log: readonly string[];
  /** items、places、exits 和上次返回相比有没有变化，format 据此决定写不写 */
  readonly changed: {
    readonly items: boolean;
    readonly places: boolean;
    readonly exits?: boolean;
  };
  /** 画面上看得见的角色头顶飘过的数字和躲闪。who 是敌人的字母（没有时是名字），英雄是 you */
  readonly floating?: readonly { readonly who: string; readonly texts: readonly string[] }[];
  /** 要先看的提醒，例如路会经过醒着的敌人旁边 */
  readonly warnings?: readonly string[];
  /** 批量命令每条的结果；只有一条时不写 */
  readonly commands?: readonly {
    readonly command: string;
    /** 停下原因，正常做完是 done */
    readonly outcome: string;
    readonly steps: number;
  }[];
  /** 换层时附默认范围的地图 */
  readonly map?: MapView;
}

export type LookView =
  | 'status'
  | 'map'
  | 'nearest'
  | 'at'
  | 'bag'
  | 'item'
  | 'journal'
  | 'catalogue';

/** 记事里的一条 */
export interface Note {
  readonly name: string;
  readonly depth: number;
  /** 就在这一层 */
  readonly here: boolean;
}

/** 图鉴里的一类。认识的种类带身上第一叠的数量，没有是 0 */
export interface Kinds {
  readonly identified: readonly { readonly name: string; readonly quantity: number }[];
  /** 名字在图鉴里看得到，但不知道对应哪种外观 */
  readonly unidentified: readonly string[];
}

/** 校验过的 look 参数。map 的 range 默认 1。 */
export type LookArgs =
  | { readonly view: 'status' | 'bag' | 'journal' | 'catalogue' }
  | { readonly view: 'map'; readonly map: MapRequest }
  | { readonly view: 'nearest'; readonly only: Only }
  | { readonly view: 'at'; readonly pos: Pos }
  | { readonly view: 'item'; readonly item: number };

export interface NearestHit {
  readonly pos: Pos;
  /** 按已知地图走到它的步数；走不上去的格子算走到旁边再加一步；走不到是 null */
  readonly steps: number | null;
}

export type LookResult =
  | ({ readonly view: 'status' } & Snapshot)
  | { readonly view: 'map'; readonly status: Status; readonly map: MapView }
  /** 最多 3 处；一处都走不到时给走不到的 */
  | { readonly view: 'nearest'; readonly only: Only; readonly hits: readonly NearestHit[] }
  | {
      readonly view: 'at';
      readonly pos: Pos;
      readonly seen: 'visible' | 'visited' | 'mapped' | null;
      readonly terrain: { readonly name: string; readonly desc: string } | null;
      readonly things: readonly {
        readonly kind: 'hero' | 'enemy' | 'npc' | 'item' | 'plant' | 'gas';
        readonly name: string;
        readonly desc: string;
      }[];
    }
  | { readonly view: 'bag'; readonly items: readonly BagItem[]; readonly gold: number }
  | { readonly view: 'item'; readonly item: BagItem; readonly info: string }
  /** 不在地牢里时，look 的任何参数都返回这个 */
  | ({ readonly view: 'menu' } & MenuView)
  | { readonly view: 'journal'; readonly notes: readonly Note[] }
  | { readonly view: 'catalogue'; readonly potions: Kinds; readonly scrolls: Kinds }
  | { readonly view: 'error'; readonly message: string };

export interface ActArgs {
  readonly rev: number;
  /** 1 到 8 条命令 */
  readonly do: readonly string[];
}

export interface WikiArgs {
  readonly q?: string;
  readonly part?: number;
}

export interface WikiHit {
  readonly name: string;
  /** `页面` 或 `页面#小节`，可以直接当 q 再查 */
  readonly address: string;
}

export interface WikiResult {
  readonly status: 'text' | 'list' | 'notFound' | 'loading' | 'offline' | 'unavailable';
  /** 本段给出的是哪一页或哪一节；不是某一页的内容时是 null */
  readonly address: string | null;
  /** 列出来的全部项目，不分段 */
  readonly hits: readonly WikiHit[];
  readonly part: number;
  /** 本段的文字。列表也已经写成文字 */
  readonly text: string;
  /** 还有下一段时是它的号 */
  readonly more: number | null;
}

export interface RunArgs {
  readonly code: string;
}

export interface RunResult {
  /** 脚本的返回值，已经是 JSON 能表示的 */
  readonly value: unknown;
  readonly console: readonly string[];
  readonly error: { readonly message: string; readonly line: number | null } | null;
  /** 执行了几条命令 */
  readonly commands: number;
  readonly status: Status | null;
}

/** AI 能用的那几个操作，执行时用没有包装过的 GameInput（用来发现真人操作的那层包装不套在这里）。 */
export type AgentInput = Pick<GameInput, 'tapCell' | 'cancel' | 'useItem' | 'rest' | 'search'>;

/** 使用 src/agent/ 的一方要实现的东西：浏览器页面、命令行、测试的假实现。 */
export interface Port {
  readonly input: AgentInput;
  /** 推进一帧。页面在后台时也必须返回（例如改用定时器），否则调用会一直停在这里 */
  step(): Promise<void>;
  /** 回答提问；浏览器里还要收起对应的窗口 */
  answer(question: QuestionId, answer: Answer): void;
  /**
   * 开新局。返回拒绝原因；replace 为假时不覆盖已有存档。返回 null 时只表示开始换局，
   * 调用方接着调 step，直到 screen 是 dungeon、英雄就绪。
   */
  start(heroClass: HeroClass, replace: boolean): Promise<string | null>;
  /** 读档。返回值和之后的做法同 start */
  resume(heroClass: HeroClass): Promise<string | null>;
  /** 存档打开了没有；没打开时不能查存档。一开始就打开好的使用方不实现 */
  savesReady?(): boolean;
  /** 现在是哪一页；没有页面的使用方不实现，当作一直在地牢里 */
  screen?(): Screen;
  /** 进过几次地牢画面。变了说明换了一局，记住的东西和还没回答的问题都要忘掉 */
  game?(): number;
  /** 换层中、换语言时：地牢不推进 */
  frozen(): boolean;
  save(): void;
  /** 有没有要打断执行的事。human 由实现方在下一次 act 开始时自己清掉 */
  interrupted(): 'human' | 'paused' | null;
  /** 页面在后台并且游戏推进不了。能自己推进时是假 */
  hidden(): boolean;
  /** 毫秒，只用来判断一次调用有没有超过 30 秒 */
  now(): number;
}

export interface ActOptions {
  /** 中止后在下一个帧间检查点停下，不再执行后面的命令；开始前已经中止就一条也不执行 */
  readonly signal?: AbortSignal;
}

export interface Agent {
  /** 参数没有校验过。只读，不耗回合；暂停时照常。 */
  look(args?: unknown): LookResult;
  /** 参数没有校验过。同时只能有一个在执行。 */
  act(args: unknown, options?: ActOptions): Promise<ActResult>;
  // 下面四个是游戏反过来告诉它的事。它们自己接住错误：关掉工具、记下错误，不停掉玩家的游戏。
  notify(event: GameEvent): void;
  ask(question: Question): void;
  withdraw(question: QuestionId): void;
  /** 每个游戏帧调用一次，用来记住看见过的东西 */
  frame(): void;
  /** 撤销在 GLog 上的登记 */
  dispose(): void;
}
