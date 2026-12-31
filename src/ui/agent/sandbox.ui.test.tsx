// run 工具的隔离执行环境，在真的浏览器里测。全新编写，期望值来自 plans 里对 run 工具的要求。

import { afterEach, describe, expect, test, vi } from 'vitest';
import {
  prepareSandbox,
  runCode,
  type RunOptions,
  type SandboxResult,
  type SandboxTools,
} from './sandbox';

const NOT_STOPPED = '(a call did not stop in time and may still be running)';
const calls: { name: string; args: unknown }[] = [];

function tools(overrides: Partial<SandboxTools> = {}): SandboxTools {
  const record = (name: string) => (args: unknown) => {
    calls.push({ name, args });
    return Promise.resolve({ name, n: calls.length });
  };
  return { look: record('look'), act: record('act'), wiki: record('wiki'), ...overrides };
}

async function run(code: string, options?: RunOptions, given = tools()): Promise<SandboxResult> {
  const result = await runCode(code, given, options);
  // 页面上最多只有那一个转发用的 iframe。
  expect(document.querySelectorAll('iframe').length).toBeLessThanOrEqual(1);
  return result;
}

function failure(result: SandboxResult) {
  if (result.error === null) {
    throw new Error(`应当失败：${String(result.value)}`);
  }
  const { reason, message, line } = result.error;
  return { reason, error: message, line, console: result.console, commands: result.commands };
}

const done = (value: unknown, commands = 0, console: string[] = []) => ({
  value,
  console,
  error: null,
  commands,
});

// 返回值、console 和错误信息一共占了多少字符。
function size(result: SandboxResult): number {
  const value =
    typeof result.value === 'string'
      ? result.value
      : result.value === null
        ? ''
        : JSON.stringify(result.value);
  return value.length + result.console.join('\n').length + (result.error?.message.length ?? 0);
}

// 一直不结束的调用，记下它收到的取消信号。
function hanging(): { act: SandboxTools['act']; signals: AbortSignal[] } {
  const signals: AbortSignal[] = [];
  return {
    signals,
    act: (_args, signal) => {
      signals.push(signal);
      return new Promise(() => {});
    },
  };
}

// 沙箱启动要多久看机器忙不忙，时间上限用真的时间时可能在第一次调用以前就到了。
// 这里扣下时长是 maxMs 的那个定时器，由测试在调用开始以后自己触发。
function heldTimeout(maxMs: number): () => void {
  const real = globalThis.setTimeout.bind(globalThis);
  let expire: (() => void) | undefined;
  vi.spyOn(globalThis, 'setTimeout').mockImplementation((handler, delay, ...rest: unknown[]) => {
    if (delay === maxMs && expire === undefined && typeof handler === 'function') {
      expire = () => {
        handler();
      };
      return real(() => {}, 0);
    }
    return real(handler, delay, ...rest);
  });
  return () => expire?.();
}

afterEach(() => {
  calls.length = 0;
  vi.restoreAllMocks();
});

describe('正常执行', () => {
  test('三个函数拿到参数，返回值回到脚本里', async () => {
    const result = await run(
      "const a = await look({view:'map'}); const b = await act(['go 1 2']);\n" +
        "const c = await wiki({q:'x'}); return [a.n, b.n, c.name];",
    );
    expect(result).toEqual(done([1, 2, 'wiki'], 1));
    expect(calls).toEqual([
      { name: 'look', args: { view: 'map' } },
      { name: 'act', args: ['go 1 2'] },
      { name: 'wiki', args: { q: 'x' } },
    ]);
  });

  test('循环里连续调用，console 输出和返回值分开', async () => {
    const result = await run(
      "for (let i = 0; i < 200; i++) await look(); console.log('at', {i: 1}); return 'ok';",
    );
    expect(result).toEqual(done('ok', 0, ['at {"i":1}']));
    expect(calls).toHaveLength(200);
  });

  test('没有返回值时是 null', async () => {
    expect(await run('await look();')).toEqual(done(null));
  });

  test('调用抛错可以在脚本里接住', async () => {
    const given = tools({
      act: () => {
        throw new Error('nope');
      },
    });
    const result = await run('try { await act(["a"]) } catch (e) { return e.message }', {}, given);
    expect(result).toEqual(done('nope', 1));
  });

  test('没有 await 的调用按顺序执行，结束时取消并说明', async () => {
    const { act, signals } = hanging();
    const result = await run(
      'act(["a"]); act(["b"]); return 1;',
      { stopWaitMs: 50 },
      tools({ act }),
    );
    expect(result).toEqual(done(1, 1, ['(2 calls without await were cancelled)', NOT_STOPPED]));
    expect(signals.map((signal) => signal.aborted)).toEqual([true]);
  });
});

describe('出错', () => {
  test('抛错给出错误、行号和命令条数', async () => {
    const result = await run('await act(["a", "b"]);\nconst a = 1;\nnull.x;');
    expect(failure(result)).toMatchObject({ reason: 'error', line: 3, commands: 2 });
    expect(failure(result).error).toContain('TypeError');
  });

  test('调用抛出的错没被接住时，行号是调用所在的行', async () => {
    const given = tools({
      look: () => Promise.reject(new Error('bad view')),
    });
    const result = await run('const a = 1;\nawait look();', {}, given);
    expect(failure(result)).toMatchObject({ error: 'Error: bad view', line: 2 });
  });

  test('定时器回调里抛错', async () => {
    const result = await run(
      'setTimeout(() => { throw new Error("late") });\nawait new Promise(() => {});',
    );
    expect(failure(result)).toMatchObject({ reason: 'error', line: 1 });
    expect(failure(result).error).toContain('late');
  });

  test('抛出的不是 Error', async () => {
    const result = await run("throw 'plain'");
    expect(failure(result)).toMatchObject({ reason: 'error', error: 'plain', line: null });
  });

  test('语法错误', async () => {
    const result = failure(await run('const a = 1;\nconst = ;'));
    expect(result.reason).toBe('syntax');
    // WebKit 不给任何信息，别的浏览器给自己的说明。
    expect(result.error).toMatch(/语法错误|SyntaxError/);
  });
});

describe('终止', () => {
  test('死循环超时后掐断，页面的定时器照常走', async () => {
    let ticks = 0;
    let beat: ReturnType<typeof setInterval> | undefined;
    const expire = heldTimeout(30_000);
    // 从脚本调到 act 起算 1 秒，沙箱启动的时间不算在里面。
    const act = () => {
      beat = setInterval(() => ticks++, 50);
      setTimeout(expire, 1000);
      return null;
    };
    const result = await run(
      'await act(["a"]); while (true) {}',
      { maxMs: 30_000 },
      tools({ act }),
    );
    clearInterval(beat);
    expect(failure(result)).toMatchObject({ reason: 'timeout', commands: 1 });
    expect(ticks).toBeGreaterThan(8);
    // 掐断以后还能接着运行。
    expect(await run('return 2')).toEqual(done(2));
  });

  test('超时时正在等的调用被取消', async () => {
    const { act, signals } = hanging();
    const expire = heldTimeout(30_000);
    const result = await run(
      'await act(["a"])',
      { maxMs: 30_000, stopWaitMs: 50 },
      tools({
        act: (args, signal) => {
          queueMicrotask(expire);
          return act(args, signal);
        },
      }),
    );
    expect(failure(result).reason).toBe('timeout');
    expect(signals.map((signal) => signal.aborted)).toEqual([true]);
  });

  test('中止', async () => {
    const controller = new AbortController();
    const signals: AbortSignal[] = [];
    const given = tools({
      act: (_args, signal) => {
        signals.push(signal);
        controller.abort();
        return new Promise(() => {});
      },
    });
    const result = await run(
      'console.log("before"); await act(["a"]); await look();',
      { signal: controller.signal, stopWaitMs: 50 },
      given,
    );
    expect(failure(result)).toMatchObject({
      reason: 'aborted',
      console: ['before', NOT_STOPPED],
      commands: 1,
    });
    expect(signals[0]?.aborted).toBe(true);
    expect(calls).toEqual([]);
  });

  test('开始前已经中止时不执行', async () => {
    const result = await run('await act(["a"])', { signal: AbortSignal.abort() });
    expect(failure(result).reason).toBe('aborted');
    expect(calls).toEqual([]);
  });

  test('恰好 50 条命令可以，第 51 条终止整段且不执行', async () => {
    const batch = 'for (let i = 0; i < 10; i++) await act(["a","b","c","d","e"]);';
    expect(await run(batch)).toMatchObject({ error: null, commands: 50 });
    calls.length = 0;
    const result = await run(`${batch} try { await act(["x"]) } catch {} await look();`);
    expect(failure(result)).toMatchObject({ reason: 'commands', commands: 50 });
    expect(calls).toHaveLength(10);
  });

  test('超过上限的一批整批不执行', async () => {
    const result = await run('await act(["a","b","c"])', { maxCommands: 2 });
    expect(failure(result)).toMatchObject({ reason: 'commands', commands: 0 });
    expect(calls).toEqual([]);
  });

  test('不停发消息', async () => {
    const result = await run('while (true) postMessage({type:"x"})');
    expect(failure(result).reason).toBe('flood');
  });

  test('同时只能运行一段', async () => {
    const first = runCode('await new Promise((r) => setTimeout(r, 300)); return 1', tools());
    const second = await runCode('return 2', tools());
    expect(failure(second).reason).toBe('busy');
    expect(await first).toEqual(done(1));
  });
});

describe('输出上限', () => {
  test('返回值超长时截断并说明', async () => {
    const result = await run("return 'x'.repeat(10000)");
    expect(result.value).toHaveLength(4000);
    // 返回值按 JSON 文字算长度，两个引号也算。
    expect(result.value).toMatch(/…\(truncated, 10002 characters in total\)$/);
  });

  test('JSON 文字恰好 4000 不截断', async () => {
    expect((await run("return 'x'.repeat(3998)")).value).toBe('x'.repeat(3998));
    expect((await run("return 'x'.repeat(3999)")).value).toContain('truncated');
  });

  test('大量 console 输出加返回值合计不超过上限', async () => {
    const result = await run("for (let i = 0; i < 10000; i++) console.log(i); return 'end'");
    expect(size(result)).toBeLessThanOrEqual(4000);
    expect(result.value).toBe('end');
    expect(result.console.at(-1)).toContain('truncated');
  });

  test('错误信息也算在内', async () => {
    const result = await run("console.log('y'.repeat(5000)); throw new Error('z'.repeat(100))");
    expect(failure(result).error).toContain('zzz');
    expect(size(result)).toBeLessThanOrEqual(4000);
  });
});

describe('隔离', () => {
  test('碰不到页面、存储和网络', async () => {
    localStorage.setItem('sandbox-test', 'secret');
    const url = `${location.origin}/sandbox-leak`;
    const result = await run(`
      const out = {};
      const t = async (k, f) => { try { out[k] = await f() } catch (e) { out[k] = 'x' } };
      await t('document', () => typeof document);
      await t('window', () => typeof window);
      await t('parent', () => typeof parent);
      await t('localStorage', () => typeof localStorage);
      await t('origin', () => origin);
      await t('indexedDB', () => new Promise((res, rej) => {
        const q = indexedDB.open('a'); q.onsuccess = () => res('opened'); q.onerror = () => rej(q.error);
      }));
      await t('fetch', () => fetch('${url}', { mode: 'no-cors' }).then(() => 'sent'));
      await t('xhr', () => new Promise((res, rej) => {
        const x = new XMLHttpRequest(); x.open('GET', '${url}'); x.onload = () => res('sent'); x.onerror = () => rej(); x.send();
      }));
      await t('ws', () => new Promise((res, rej) => {
        const w = new WebSocket('${url.replace('http', 'ws')}'); w.onopen = () => res('sent'); w.onerror = () => rej();
      }));
      await t('importScripts', () => { importScripts('${url}.js'); return 'loaded' });
      await t('import', () => import('${url}.js').then(() => 'loaded'));
      return out;`);
    localStorage.removeItem('sandbox-test');
    expect(result.value).toMatchObject({
      document: 'undefined',
      window: 'undefined',
      parent: 'undefined',
      localStorage: 'undefined',
      origin: 'null',
      indexedDB: 'x',
      fetch: 'x',
      xhr: 'x',
      ws: 'x',
      importScripts: 'x',
      import: 'x',
    });
    expect(JSON.stringify(result.value)).not.toContain('opened');
  });

  // WebKit 里沙箱能用 caches，但它是空来源自己的：读不到页面的，也留不到下一次运行。
  test('缓存和页面、和上一次运行都不相通', async () => {
    await caches.open('sandbox-page-cache');
    const code = `try {
      const names = await caches.keys();
      await caches.open('sandbox-run-cache');
      return names;
    } catch { return [] }`;
    expect((await run(code)).value).toEqual([]);
    expect((await run(code)).value).toEqual([]);
    expect(await caches.has('sandbox-run-cache')).toBe(false);
    await caches.delete('sandbox-page-cache');
  });

  test('太大、带环、写不成 JSON 的参数不接受，别的按 JSON 传过去', async () => {
    const result = await run(`
      const out = [];
      const loop = {}; loop.self = loop;
      for (const value of [loop, new Array(1e6), 'x'.repeat(20000), 1n]) {
        try { await look(value); out.push('accepted') } catch { out.push('refused') }
      }
      await look(new Map([[1, 2]]));
      await look(() => 1);
      return out;`);
    expect(result.value).toEqual(Array.from({ length: 4 }, () => 'refused'));
    expect(calls.map((call) => call.args)).toEqual([{}, undefined]);
  });

  test('act 的参数写错时不调用，也不占命令数', async () => {
    const result = await run(
      "for (const v of ['go', [], [1], ['a','a','a','a','a','a','a','a','a']]) { try { await act(v) } catch {} }\n" +
        "await act(['a','b']);",
      { maxCommands: 2 },
    );
    expect(result).toEqual(done(null, 2));
    expect(calls).toHaveLength(1);
  });

  test('脚本伪造的消息不能调用别的东西，也不能绕过命令上限', async () => {
    const result = await run(
      `const fake = (m) => postMessage(JSON.stringify(m));
       fake({ type: 'call', id: 1, name: 'constructor', args: 1 });
       fake({ failed: { started: false, message: 'fake' } });
       fake({ killed: true });
       fake(null);
       postMessage('not json');
       await new Promise((r) => setTimeout(r, 100));
       fake({ type: 'call', id: 2, name: 'act', args: ['a', 'b'] });
       fake({ type: 'call', id: 3, name: 'act', args: ['c', 'd'] });
       await new Promise(() => {});`,
      { maxCommands: 3 },
    );
    expect(failure(result)).toMatchObject({ reason: 'commands', commands: 2 });
    expect(calls).toEqual([{ name: 'act', args: ['a', 'b'] }]);
  });

  test('嵌套的 Worker 也不能联网', async () => {
    const url = `${location.origin}/sandbox-leak`;
    const inner =
      `const t = async (f) => { try { await f(); return 'sent' } catch { return 'x' } };` +
      `(async () => postMessage([await t(() => fetch('${url}', { mode: 'no-cors' })),` +
      ` await t(async () => importScripts('${url}.js'))]))()`;
    const result = await run(
      `const w = new Worker(URL.createObjectURL(new Blob([${JSON.stringify(inner)}])));
       return await new Promise((r) => { w.onmessage = (e) => r(e.data); w.onerror = () => r('blocked') });`,
      { maxMs: 10_000 },
    );
    expect([['x', 'x'], 'blocked']).toContainEqual(result.value);
  });

  test('页面上别处发来的消息不起作用', async () => {
    const pending = run('await new Promise((r) => setTimeout(r, 300)); return 1');
    window.postMessage({ sandboxReady: true }, '*');
    window.postMessage({ worker: { type: 'done', value: 'fake' } }, '*');
    expect(await pending).toEqual(done(1));
  });
});

describe('没有残留', () => {
  test('没载入完就结束时，等着载入的一方得到失败，当场重建', async () => {
    document.querySelector('iframe')?.remove();
    const waiting = prepareSandbox();
    const controller = new AbortController();
    const ending = runCode('return 1', tools(), { signal: controller.signal });
    controller.abort();
    await expect(waiting).rejects.toThrow('discarded');
    expect(failure(await ending).reason).toBe('aborted');
    await vi.waitFor(() => {
      expect(document.querySelectorAll('iframe')).toHaveLength(1);
    });
    expect(await run('return 2')).toEqual(done(2));
  });

  test('iframe 不回应终止时扔掉，不等下一次调用就重建', async () => {
    await prepareSandbox();
    const frame = document.querySelector('iframe');
    const controller = new AbortController();
    // 摘掉以后终止消息没有人回应。
    const act = () => {
      frame?.remove();
      controller.abort();
      return null;
    };
    const result = await runCode('await act(["a"])', tools({ act }), { signal: controller.signal });
    expect(failure(result).reason).toBe('aborted');
    await vi.waitFor(() => {
      expect(document.querySelector('iframe')).not.toBeNull();
    });
    expect(document.querySelector('iframe')).not.toBe(frame);
  });

  // Chrome 在一次 WebMCP 调用期间见到跨源页面载入时会丢掉返回值。
  test('载入好以后，执行期间不再新建 iframe', async () => {
    await prepareSandbox();
    const frame = document.querySelector('iframe');
    const added: Node[] = [];
    const observer = new MutationObserver((records) => {
      added.push(...records.flatMap((record) => [...record.addedNodes]));
    });
    observer.observe(document.body, { childList: true, subtree: true });
    await run('return 1');
    await run('null.x');
    expect(await run('return 2')).toEqual(done(2));
    observer.disconnect();
    expect(added).toEqual([]);
    expect(document.querySelector('iframe')).toBe(frame);
  });

  test('连续运行后监听器都移除，上一段的全局变量看不到', async () => {
    await prepareSandbox();
    const added = vi.spyOn(window, 'addEventListener');
    const removed = vi.spyOn(window, 'removeEventListener');
    const controller = new AbortController();
    const onSignal = vi.spyOn(controller.signal, 'addEventListener');
    const offSignal = vi.spyOn(controller.signal, 'removeEventListener');
    const options = { signal: controller.signal, maxMs: 1500 };
    await run('self.kept = 1', options);
    await run('null.x', options);
    await run('const = ;', options);
    await run('while (true) {}', options);
    // 这一次要看返回值，时间上限用默认的，免得忙的时候还没启动完就到点。
    const last = await run('return typeof self.kept', { signal: controller.signal });
    expect(last.value).toBe('undefined');
    // iframe 载入时用的监听器，没被移除的最多是还没载入完的那一个。
    const messages = (spy: typeof added) => spy.mock.calls.filter(([type]) => type === 'message');
    expect(messages(added).length).toBe(messages(removed).length);
    expect(onSignal).toHaveBeenCalledTimes(5);
    expect(offSignal).toHaveBeenCalledTimes(5);
  });
});

// 运行一段代码，记下用时和其间页面定时器两次触发最长隔了多久。
async function measured(code: string, options?: RunOptions) {
  let last = performance.now();
  let gap = 0;
  const tick = () => {
    const now = performance.now();
    gap = Math.max(gap, now - last);
    last = now;
  };
  const beat = setInterval(tick, 20);
  const start = performance.now();
  const result = await run(code, options);
  const ms = performance.now() - start;
  tick();
  clearInterval(beat);
  return { result, ms, gap };
}

// 这些代码不拦住的话会让页面卡几秒到一直不结束。时间上限给得很长，结束要靠拦截本身。
describe('恶意代码卡不住页面', () => {
  test.each([
    [
      '不停转移端口',
      'while (true) { const c = new MessageChannel(); postMessage(c.port1, [c.port1]) }',
    ],
    ['不停发大字符串', "const s = 'x'.repeat(5e6); while (true) postMessage(s)"],
    [
      '不停发对象',
      'const o = Array.from({ length: 100000 }, () => ({})); while (true) postMessage(o)',
    ],
    ['不停发小字符串', "while (true) postMessage('1')"],
  ])('%s', async (_name, code) => {
    const { result, ms, gap } = await measured(code, { maxMs: 30_000 });
    expect(failure(result).reason).toBe('flood');
    expect(ms).toBeLessThan(10_000);
    expect(gap).toBeLessThan(2000);
  });

  test('伪造的超长调用栈', async () => {
    const { result, ms, gap } = await measured(
      "postMessage(JSON.stringify({ type: 'error', message: 'm', stack: 'blob:'.repeat(12000) })); await new Promise(() => {})",
      { maxMs: 30_000 },
    );
    expect(failure(result)).toMatchObject({ reason: 'error', line: null });
    expect(ms).toBeLessThan(10_000);
    expect(gap).toBeLessThan(2000);
  });

  test('键特别多的参数', async () => {
    const { result, ms, gap } = await measured(
      `const o = {}; for (let i = 0; i < 300000; i++) o['k' + i] = i;
       try { await look(o) } catch { return 'refused' }`,
      { maxMs: 30_000 },
    );
    expect(result.value).toBe('refused');
    expect(ms).toBeLessThan(10_000);
    expect(gap).toBeLessThan(2000);
  });
});

describe('结束时等调用停下', () => {
  // 收到取消后过一会儿才停下。
  function stopping(delay: number, started: () => void) {
    const log: string[] = [];
    const act: SandboxTools['act'] = (_args, signal) =>
      new Promise((resolve) => {
        log.push('start');
        queueMicrotask(started);
        signal.addEventListener('abort', () => {
          setTimeout(() => {
            log.push('stopped');
            resolve(null);
          }, delay);
        });
      });
    return { log, act };
  }

  test('停下以后才返回，之后不再有调用', async () => {
    const expire = heldTimeout(30_000);
    const { log, act } = stopping(300, expire);
    const result = await run(
      'act(["a"]); act(["b"]); await look();',
      { maxMs: 30_000 },
      tools({ act }),
    );
    expect(log).toEqual(['start', 'stopped']);
    expect(failure(result)).toMatchObject({ reason: 'timeout', console: [] });
    await new Promise((resolve) => setTimeout(resolve, 300));
    expect(log).toEqual(['start', 'stopped']);
    expect(calls).toEqual([]);
  });

  test('超过等待上限时说明', async () => {
    const { act } = hanging();
    const expire = heldTimeout(30_000);
    const result = await run(
      'await act(["a"])',
      { maxMs: 30_000, stopWaitMs: 100 },
      tools({
        act: (args, signal) => {
          queueMicrotask(expire);
          return act(args, signal);
        },
      }),
    );
    expect(result.console).toEqual(['(a call did not stop in time and may still be running)']);
  });
});
