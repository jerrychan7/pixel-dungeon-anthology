// run 工具的隔离执行环境。全新编写。
// 页面建一个没有 allow-same-origin 的隐藏 iframe，iframe 里用 blob 地址开 Worker 执行代码，
// iframe 整个页面只建一个、只做转发；每次执行开一个新的 Worker，结束时终止。
// 代码只能经消息调用 look、act、wiki。Worker 发来的一切都当作不可信数据。

import { FRAME_PAGE, messageLimit, workerSource } from './sandbox-worker';
import { setSandboxDisposer } from './sandbox-handle';

type Tool = (args: unknown, signal: AbortSignal) => unknown;

export interface SandboxTools {
  look: Tool;
  act: Tool;
  wiki: Tool;
}

export interface RunOptions {
  signal?: AbortSignal;
  maxMs?: number;
  maxCommands?: number;
  maxOutput?: number;
  // 结束时最多等正在执行的调用多久。
  stopWaitMs?: number;
}

export type RunFailure = 'error' | 'syntax' | 'aborted' | 'timeout' | 'commands' | 'flood' | 'busy';

export interface SandboxError {
  reason: RunFailure;
  message: string;
  // 出错的代码行号，从 1 数；不知道时是 null。
  line: number | null;
}

// value、console 里的文字和 error.message 合起来不超过 maxOutput 个字符。
export interface SandboxResult {
  // 脚本的返回值，JSON 能表示的数据。没有返回或没执行完时是 null；超长时是截断了的 JSON 文字。
  value: unknown;
  console: string[];
  error: SandboxError | null;
  // 已经交给 act 的命令条数，命令上限按它算。act 可能中途停下，实际执行的条数由 act 的返回决定。
  commands: number;
}

interface Failure {
  reason: RunFailure;
  error: string;
  line?: number | null;
}

// 正常的脚本到不了这个数。
const MAX_PENDING = 100;
// 一次 act 最多几条命令，和 act 自己的上限一样。
const MAX_BATCH = 8;
// 结束时等正在执行的调用停下的时间。
const STOP_WAIT_MS = 5000;
// 在 Worker 报来的调用栈里只看开头这么多字符、这么多行。
const MAX_STACK_CHARS = 4000;
const MAX_STACK_LINES = 50;
// 等 iframe 回应「Worker 已终止」的时间。过了就移除 iframe，Worker 随它结束。
const KILL_WAIT_MS = 500;

let running = false;

let shared: { frame: HTMLIFrameElement; loaded: Promise<Window>; discard: () => void } | null =
  null;

// 载入装 Worker 的 iframe，已经有了就用原来的。Chrome 在一次 WebMCP 工具调用期间见到跨源页面
// 载入时会丢掉这次调用的返回值，所以要在工具被调用以前载入好，之后不换。
// 载入好以前被扔掉时，返回的 Promise 失败。
export function prepareSandbox(): Promise<Window> {
  if (shared?.frame.isConnected === true) {
    return shared.loaded;
  }
  // 被别人从页面上摘掉的那个不会再回应。
  discardSandbox();
  const frame = document.createElement('iframe');
  let discard = (): void => {};
  const loaded = new Promise<Window>((resolve, reject) => {
    const onReady = (event: MessageEvent<unknown>): void => {
      const target = frame.contentWindow;
      if (target === null || event.source !== target) {
        return;
      }
      if (!isRecord(event.data) || event.data['sandboxReady'] !== true) {
        return;
      }
      window.removeEventListener('message', onReady);
      resolve(target);
    };
    window.addEventListener('message', onReady);
    discard = () => {
      window.removeEventListener('message', onReady);
      frame.remove();
      // 已经载入好时这一句没有作用。
      reject(new Error('sandbox discarded'));
    };
  });
  // 扔掉时可能没有人在等它。
  loaded.catch(() => {});
  frame.setAttribute('sandbox', 'allow-scripts');
  frame.hidden = true;
  frame.srcdoc = FRAME_PAGE;
  document.body.append(frame);
  shared = { frame, loaded, discard };
  return loaded;
}

function discardSandbox(): void {
  shared?.discard();
  shared = null;
}

// 开关关掉过几次。关掉以前开始的那次执行，结束时不能再建或扔 iframe。
let disposals = 0;

// 开关关掉时扔掉 iframe，里面的 Worker 随它结束。
setSandboxDisposer(() => {
  disposals += 1;
  discardSandbox();
});

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

// 参数是从 JSON 解析出来的，只剩大小和深度要查。边遍历边扣，超了马上停。
function isSmall(value: unknown, budget: { left: number }, depth = 0): boolean {
  budget.left -= typeof value === 'string' ? 1 + value.length : 1;
  if (budget.left < 0 || depth > 8) {
    return false;
  }
  if (!isRecord(value)) {
    return true;
  }
  for (const key in value) {
    budget.left -= key.length;
    if (!isSmall(value[key], budget, depth + 1)) {
      return false;
    }
  }
  return true;
}

function isBatch(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.length >= 1 &&
    value.length <= MAX_BATCH &&
    value.every((item) => typeof item === 'string')
  );
}

function describe(error: unknown): string {
  return error instanceof Error ? `${error.name}: ${error.message}` : String(error);
}

class Run {
  private readonly channel = new MessageChannel();
  private readonly calls = new AbortController();
  private readonly source: string;
  private readonly lineOffset: number;
  private readonly codeLines: number;
  private readonly maxCommands: number;
  private readonly maxOutput: number;
  private readonly logs: string[] = [];
  // 因为超长没有放进结果的字符数。
  private dropped = 0;
  // 返回值的 JSON 文字，和它截断前的长度。
  private returned = '';
  private returnedLength = 0;
  private commands = 0;
  private used = 0;
  // 正在执行的那次调用，结束时等它停下。
  private current: Promise<unknown> | null = null;
  private pending = 0;
  private queue = Promise.resolve();
  private connected = false;
  // 这次结束时扔掉了 iframe，要重建。
  private discarded = false;
  private readonly disposalsBefore = disposals;
  private ended = false;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private killed: (() => void) | undefined;
  private settle: ((result: SandboxResult) => void) | undefined;

  constructor(
    code: string,
    private readonly tools: SandboxTools,
    private readonly options: RunOptions,
  ) {
    this.maxCommands = options.maxCommands ?? 50;
    this.maxOutput = options.maxOutput ?? 4000;
    const { source, lineOffset } = workerSource(code, this.maxOutput);
    this.source = source;
    this.lineOffset = lineOffset;
    this.codeLines = code.split('\n').length;
  }

  start(): Promise<SandboxResult> {
    return new Promise((resolve) => {
      this.settle = resolve;
      this.timer = setTimeout(() => {
        this.fail({ reason: 'timeout', error: 'time limit' });
      }, this.options.maxMs ?? 60_000);
      this.options.signal?.addEventListener('abort', this.onAbort);
      this.channel.port1.onmessage = (event: MessageEvent<unknown>) => {
        this.receive(event.data);
      };
      this.attach();
    });
  }

  private attach(): void {
    void prepareSandbox().then(
      (target) => {
        this.connect(target);
      },
      () => {
        // 别处扔掉的换一个接着等。
        if (!this.ended) {
          this.attach();
        }
      },
    );
  }

  private readonly onAbort = (): void => {
    this.fail({ reason: 'aborted', error: 'aborted' });
  };

  private connect(target: Window): void {
    if (this.ended) {
      return;
    }
    this.connected = true;
    // 沙箱页面的来源是空的，只能用 '*'。
    const start = { source: this.source, limit: messageLimit(this.maxOutput) };
    target.postMessage(start, '*', [this.channel.port2]);
  }

  private receive(data: unknown): void {
    if (!isRecord(data)) {
      return;
    }
    if (data['killed'] === true) {
      this.killed?.();
    } else if (this.ended) {
      return;
    } else if (isRecord(data['failed'])) {
      this.crashed(data['failed']);
    } else if (typeof data['flood'] === 'string') {
      this.fail({ reason: 'flood', error: data['flood'] });
    } else if (typeof data['worker'] === 'string') {
      this.parse(data['worker']);
    }
  }

  private parse(text: string): void {
    let message: unknown;
    try {
      message = JSON.parse(text);
    } catch {
      return;
    }
    if (isRecord(message)) {
      this.fromWorker(message);
    }
  }

  // Worker 本身报错：代码解析不了，或者在定时器一类的回调里抛错。
  private crashed(failed: Record<string, unknown>): void {
    const message = typeof failed['message'] === 'string' ? failed['message'] : '';
    const reported = typeof failed['line'] === 'number' ? failed['line'] : 0;
    const syntax = failed['started'] !== true;
    this.fail({
      reason: syntax ? 'syntax' : 'error',
      // WebKit 的语法错误不带任何信息。
      error: message === '' ? (syntax ? '语法错误' : 'error') : message,
      line: this.codeLine(reported),
    });
  }

  private codeLine(reported: number): number | null {
    const line = reported - this.lineOffset;
    return line >= 1 && line <= this.codeLines ? line : null;
  }

  private stackLine(stack: unknown): number | null {
    if (typeof stack !== 'string') {
      return null;
    }
    // 调用栈可能是伪造的，先截短，免得正则匹配耗时随长度平方增长。
    const lines = stack.slice(0, MAX_STACK_CHARS).split('\n', MAX_STACK_LINES);
    for (const text of lines) {
      const match = text.includes('blob:') ? /:(\d+):\d+/.exec(text) : null;
      const line = match === null ? null : this.codeLine(Number(match[1]));
      if (line !== null) {
        return line;
      }
    }
    return null;
  }

  private fromWorker(message: Record<string, unknown>): void {
    switch (message['type']) {
      case 'call':
        this.enqueue(message);
        break;
      case 'log':
        this.log(message['text'], message['length']);
        break;
      case 'done':
        this.keepValue(message['value'], message['length']);
        this.finish(null);
        break;
      case 'error':
        this.fail({
          reason: 'error',
          error: typeof message['message'] === 'string' ? message['message'] : 'error',
          line: this.stackLine(message['stack']),
        });
        break;
      default:
        break;
    }
  }

  private keepValue(text: unknown, length: unknown): void {
    if (typeof text !== 'string') {
      return;
    }
    this.returned = text.slice(0, this.maxOutput);
    this.returnedLength = typeof length === 'number' && length > text.length ? length : text.length;
  }

  // length 是截断前的长度。
  private log(text: unknown, length: unknown): void {
    if (typeof text !== 'string') {
      return;
    }
    const full = typeof length === 'number' && length > text.length ? length : text.length;
    // 每行多算的 1 是拼接时的换行。
    const room = this.maxOutput - this.used - 1;
    const kept = text.slice(0, Math.max(0, room));
    this.dropped += full - kept.length;
    if (room >= 0) {
      this.logs.push(kept);
      this.used += kept.length + 1;
    }
  }

  // 调用按发来的顺序一个接一个执行，没有 await 的脚本也不会让两条命令同时进行。
  private enqueue(message: Record<string, unknown>): void {
    if (++this.pending > MAX_PENDING) {
      this.fail({ reason: 'flood', error: 'too many pending calls' });
      return;
    }
    this.queue = this.queue.then(() => this.call(message));
  }

  private async call(message: Record<string, unknown>): Promise<void> {
    const { id, name, args } = message;
    if (this.ended || typeof id !== 'number') {
      return;
    }
    let reply: { id: number; value?: unknown; error?: string };
    try {
      reply = { id, value: await this.invoke(name, args) };
    } catch (error) {
      reply = { id, error: error instanceof Error ? error.message : String(error) };
    }
    // 调用期间可能已经结束。
    if (this.hasEnded()) {
      return;
    }
    this.pending--;
    try {
      this.channel.port1.postMessage(reply);
    } catch (error) {
      this.channel.port1.postMessage({ id, error: describe(error) });
    }
  }

  private hasEnded(): boolean {
    return this.ended;
  }

  private invoke(name: unknown, args: unknown): unknown {
    if (name !== 'look' && name !== 'act' && name !== 'wiki') {
      throw new TypeError('unknown function');
    }
    if (!isSmall(args, { left: 10_000 })) {
      throw new TypeError(`${name}: arguments must be small plain values`);
    }
    if (name === 'act') {
      // 先校验再计数，写错的调用不占命令数。命令文字的内容由 act 自己校验。
      if (!isBatch(args)) {
        throw new TypeError(`act: commands must be an array of 1..${MAX_BATCH} strings`);
      }
      if (this.commands + args.length > this.maxCommands) {
        this.fail({ reason: 'commands', error: `more than ${this.maxCommands} commands` });
        return undefined;
      }
      this.commands += args.length;
    }
    const work = Promise.resolve(this.tools[name](args, this.calls.signal));
    this.current = work.then(
      () => null,
      () => null,
    );
    return work;
  }

  private fail(failure: Failure): void {
    this.finish(failure);
  }

  private result(failure: Failure | null): SandboxResult {
    const message = failure?.error.slice(0, this.maxOutput) ?? '';
    // 返回值先占位置，剩下的给 console。
    const room = this.maxOutput - message.length;
    const value = this.value(room);
    const logs = [...this.logs];
    if (failure === null && this.pending > 0) {
      logs.push(`(${this.pending} calls without await were cancelled)`);
    }
    return {
      value: value.data,
      console: this.fit(logs, room - value.size),
      error:
        failure === null ? null : { reason: failure.reason, message, line: failure.line ?? null },
      commands: this.commands,
    };
  }

  private value(room: number): { data: unknown; size: number } {
    const text = this.returned;
    if (text === '') {
      return { data: null, size: 0 };
    }
    if (this.returnedLength > room) {
      const note = `…(truncated, ${this.returnedLength} characters in total)`;
      const cut = `${text.slice(0, Math.max(0, room - note.length))}${note}`.slice(0, room);
      return { data: cut, size: cut.length };
    }
    try {
      return { data: JSON.parse(text), size: text.length };
    } catch {
      // 只有伪造的消息会走到这里。
      return { data: text, size: text.length };
    }
  }

  private fit(lines: string[], room: number): string[] {
    const total = lines.reduce((sum, line) => sum + line.length + 1, this.dropped);
    if (total <= room) {
      return lines;
    }
    const note = `(truncated, ${total} characters in total)`;
    let left = Math.max(0, room - note.length - 1);
    const kept: string[] = [];
    for (const line of lines) {
      if (left === 0) {
        break;
      }
      kept.push(line.slice(0, left - 1));
      left -= Math.min(left, line.length + 1);
    }
    return note.length <= room ? [...kept, note] : kept;
  }

  private finish(failure: Failure | null): void {
    if (this.ended) {
      return;
    }
    this.ended = true;
    const result = this.result(failure);
    clearTimeout(this.timer);
    this.options.signal?.removeEventListener('abort', this.onAbort);
    // 正在执行的那次调用经这个信号取消。
    this.calls.abort();
    void this.destroy()
      .then(() => this.stopped())
      .then((stopped) => {
        if (!stopped) {
          this.note(result, '(a call did not stop in time and may still be running)');
        }
        this.settle?.(result);
        if (this.discarded && disposals === this.disposalsBefore) {
          // 现在就重建，等到下一次调用里才载入会丢掉它的返回值。
          // 放到下一个任务：这次的返回值要先交出去。
          setTimeout(() => {
            prepareSandbox().catch(() => {});
          }, 0);
        }
      });
  }

  // 等正在执行的调用停下，停不下来时返回 false。
  private async stopped(): Promise<boolean> {
    if (this.current === null) {
      return true;
    }
    let wait: ReturnType<typeof setTimeout> | undefined;
    const late = new Promise<boolean>((resolve) => {
      wait = setTimeout(() => {
        resolve(false);
      }, this.options.stopWaitMs ?? STOP_WAIT_MS);
    });
    const done = await Promise.race([this.current.then(() => true), late]);
    clearTimeout(wait);
    return done;
  }

  // 结束后才知道的说明。放在 console 末尾，超出的部分从它前面的行里扣。
  private note(result: SandboxResult, text: string): void {
    const size =
      (result.error?.message.length ?? 0) +
      (result.value === null ? 0 : JSON.stringify(result.value).length);
    result.console = this.fit([...result.console, text], this.maxOutput - size);
    if (!result.console.includes(text)) {
      result.console = [text];
    }
  }

  private async destroy(): Promise<void> {
    if (this.connected) {
      let wait: ReturnType<typeof setTimeout> | undefined;
      await new Promise<void>((resolve) => {
        this.killed = resolve;
        wait = setTimeout(() => {
          this.discard();
          resolve();
        }, KILL_WAIT_MS);
        this.channel.port1.postMessage({ kill: true });
      });
      clearTimeout(wait);
    } else {
      // 到结束时 iframe 还没载入完。
      this.discard();
    }
    // 从页面上摘掉的 iframe 有时还来得及回应，一样要换掉。
    if (shared !== null && !shared.frame.isConnected) {
      this.discard();
    }
    this.channel.port1.close();
  }

  private discard(): void {
    if (disposals !== this.disposalsBefore) {
      return;
    }
    this.discarded = true;
    discardSandbox();
  }
}

// 执行一段 JS。代码是一个异步函数的函数体，里面能用 look、act、wiki 和 console，可以 return。
// 同时只能有一段在执行。
export async function runCode(
  code: string,
  tools: SandboxTools,
  options: RunOptions = {},
): Promise<SandboxResult> {
  const refused = (reason: RunFailure, message: string): SandboxResult => ({
    value: null,
    console: [],
    error: { reason, message, line: null },
    commands: 0,
  });
  if (running) {
    return refused('busy', 'another run is in progress');
  }
  if (options.signal?.aborted === true) {
    return refused('aborted', 'aborted');
  }
  running = true;
  try {
    return await new Run(code, tools, options).start();
  } finally {
    running = false;
  }
}
