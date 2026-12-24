// 测试场面里核对每个写日志的函数：执行时不用随机数，并且记下了拼法。新写的。

import { GLog, type LogMessage } from '@logic/GLog';
import { Random, type RandomSource } from '@logic/outside';

// 列出 RandomSource 的全部方法，少一个类型检查报错。
const METHODS = Object.keys({
  Float: true,
  Int: true,
  IntRange: true,
  NormalIntRange: true,
  chances: true,
  index: true,
  oneOf: true,
  element: true,
  elementOfCollection: true,
  shuffle: true,
} satisfies Record<keyof RandomSource, true>);

function forbidden(): never {
  throw new Error('写日志的函数里用了随机数：它不止执行一次。');
}

/** 执行 run 期间，现在接着的随机数来源一调用就抛错。 */
function withoutRandom<T>(run: () => T): T {
  const source: object = Random;
  const saved = METHODS.map(
    (name) => [name, Object.getOwnPropertyDescriptor(source, name)] as const,
  );
  for (const name of METHODS) {
    Object.defineProperty(source, name, { value: forbidden, configurable: true, writable: true });
  }
  try {
    return run();
  } finally {
    for (const [name, descriptor] of saved) {
      if (descriptor === undefined) {
        Reflect.deleteProperty(source, name);
      } else {
        Object.defineProperty(source, name, descriptor);
      }
    }
  }
}

// 模块载入时记下原来的方法，重复安装不会一层套一层。
const originals = {
  i: GLog.i.bind(GLog),
  p: GLog.p.bind(GLog),
  n: GLog.n.bind(GLog),
  w: GLog.w.bind(GLog),
  h: GLog.h.bind(GLog),
};

/** 从现在起，经 GLog 写日志的函数每次执行都不许用随机数。 */
export function forbidRandomInLogs(): void {
  for (const name of ['i', 'p', 'n', 'w', 'h'] as const) {
    const original = originals[name];
    GLog[name] = (write, ...args) => {
      original(() => withoutRandom(write), ...args);
    };
  }
}

/** 日志监听者里调用：这条消息没记下拼法时抛错，换语言以后它会一直是旧语言。 */
export function requireRewrite({ text, rewrite }: LogMessage): void {
  if (rewrite === undefined) {
    throw new Error(`这条日志没记下拼法：${text}`);
  }
}
