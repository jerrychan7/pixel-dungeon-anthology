// 逻辑需要的外部能力，由应用入口调用一次 connect 交进来，见
// [随机数、时钟和存档](/docs/architecture/logic-core.md#随机数时钟和存档)。

import type { Bundle } from '@logic/Bundlable';
import type { GameEvent, QuestionId } from '@logic/GameEvent';
import type { Question } from '@logic/questions';
import { onReset } from '@logic/reset';

// 由平台服务的 Random 实现，各方法的行为写在那一边。
export interface RandomSource {
  Float(): number;
  Float(max: number): number;
  Float(min: number, max: number): number;
  Int(max: number): number;
  Int(min: number, max: number): number;
  IntRange(min: number, max: number): number;
  NormalIntRange(min: number, max: number): number;
  chances(chances: readonly number[]): number;
  chances<K>(chances: ReadonlyMap<K, number>): K;
  index(collection: readonly unknown[] | ReadonlySet<unknown>): number;
  oneOf<T>(...array: T[]): T;
  element<T>(array: readonly T[], max?: number): T;
  elementOfCollection<T>(collection: Iterable<T>): T | null;
  shuffle<T>(array: T[]): void;
  shuffle<U, V>(u: U[], v: V[]): void;
}

export interface Clock {
  // 现在的时刻，从 1970 年起的毫秒数。
  now(): number;
  // 当地时间现在是几点，0 到 23。
  hour(): number;
}

// 方法都是同步的，各方法的约定见 [存取文件](/docs/research/original/dungeon-and-badges.md#存取文件)。
export interface SaveFiles {
  // 新建空容器。
  newBundle(): Bundle;
  // 只有文件不存在时返回 null；内容坏了时抛错。
  read(name: string): Bundle | null;
  // 调用时就把容器转成文本，以后再改容器不影响已经写的内容。
  write(name: string, bundle: Bundle): void;
  // 返回文件原来在不在。
  delete(name: string): boolean;
  // 把读不出来的文件原样另存一份，名字不和已有的重复，再删掉原来的。
  setAside(name: string): void;
}

// 由画面和界面实现。三个方法执行期间都不能调用 GameInput。
export interface GameOutput {
  notify(event: GameEvent): void;
  ask(question: Question): void;
  // 问题作废：界面收起它，不要再回答。
  withdraw(question: QuestionId): void;
}

export interface Outside {
  readonly random: RandomSource;
  readonly clock: Clock;
  readonly files: SaveFiles;
  readonly output: GameOutput;
}

// 这三个由 connect 赋值。别的文件 import 到的总是当前的值；connect 之前是 undefined，一用就抛错。
export let Random: RandomSource;
export let clock: Clock;
export let files: SaveFiles;

let output: GameOutput | null = null;
// 是假时 notify 不发事件。
let eventsOn = true;
let sending = false;

onReset(() => {
  eventsOn = true;
});

export function connect(outside: Outside): void {
  ({ random: Random, clock, files, output } = outside);
}

// 换层期间没有地牢画面，关掉以后 notify 什么也不做，画面建好以后再打开。只给换层的代码用。
export function setEventsOn(on: boolean): void {
  eventsOn = on;
}

function send(call: (output: GameOutput) => void): void {
  if (output === null) {
    throw new Error('还没有调用 connect，逻辑没有地方发事件。');
  }
  sending = true;
  try {
    call(output);
  } finally {
    sending = false;
  }
}

export function notify(event: GameEvent): void {
  if (eventsOn) {
    send((to) => {
      to.notify(event);
    });
  }
}

// 下面两个只给 questions.ts 用，规则代码用那里的 ask 和 withdraw。
export function sendQuestion(question: Question): void {
  send((to) => {
    to.ask(question);
  });
}

export function sendWithdraw(question: QuestionId): void {
  send((to) => {
    to.withdraw(question);
  });
}

// GameInput 的每个方法先调用它。
export function assertNotSending(): void {
  if (sending) {
    throw new Error('notify、ask、withdraw 执行期间不能调用 GameInput。');
  }
}
