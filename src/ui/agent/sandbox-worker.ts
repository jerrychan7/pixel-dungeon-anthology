// run 工具里在沙箱中执行的两段脚本源码：沙箱 iframe 的页面和 Worker。全新编写。
// 写成字符串而不是把函数转成字符串：打包压缩不会改字符串里的内容。
// Worker 和要执行的代码在同一个全局环境里，代码能改掉这里的任何东西、伪造任何消息，
// 所以校验和计数在 iframe 和 sandbox.ts 里做，Worker 里的限制只是为了正常的代码少发消息。

const CSP =
  "default-src 'none'; script-src 'unsafe-inline' blob:; worker-src blob:; connect-src 'none'";

// 正常的脚本到不了下面两个数。超过说明它在不停地发消息或发很大的消息，会拖慢页面。
const MAX_MESSAGES = 5000;
const MAX_TOTAL_CHARS = 2_000_000;

// 一条消息最多多少字符。正常的消息是截断过的输出（JSON 转义后会变长）或很小的调用参数。
export function messageLimit(maxOutput: number): number {
  return Math.max(64_000, maxOutput * 8);
}

// iframe 里的脚本转发消息，并在这里拦住刷消息的代码：Worker 只能发字符串，条数和长度超限时
// 当场终止 Worker，页面收不到超限的内容。Worker 发来的内容整个放在 worker 字段里，
// 所以代码伪造不出「语法错误」「已终止」这类由 iframe 自己发的消息。
const FRAME_SCRIPT = `
addEventListener('message', function start(event) {
  if (event.source !== parent) return;
  let started = false;
  const port = event.ports[0];
  const limit = event.data.limit;
  const url = URL.createObjectURL(new Blob([event.data.source], { type: 'text/javascript' }));
  const revoke = () => URL.revokeObjectURL(url);
  const worker = new Worker(url);
  let dead = false;
  let count = 0;
  let total = 0;
  const kill = () => {
    dead = true;
    worker.terminate();
    revoke();
  };
  const flood = (what) => {
    kill();
    port.postMessage({ flood: what });
  };
  worker.onmessageerror = () => flood('unreadable message');
  worker.onmessage = (message) => {
    if (dead) return;
    const data = message.data;
    if (typeof data !== 'string') return flood('unexpected message');
    if (++count > ${MAX_MESSAGES}) return flood('too many messages');
    total += data.length;
    if (data.length > limit || total > ${MAX_TOTAL_CHARS}) return flood('messages too large');
    if (!started) revoke();
    started = true;
    port.postMessage({ worker: data });
  };
  worker.onerror = (error) => {
    error.preventDefault();
    revoke();
    const message = String(error.message || '').slice(0, limit);
    port.postMessage({ failed: { started, message, line: error.lineno || 0 } });
  };
  port.onmessage = (message) => {
    if (message.data.kill) {
      kill();
      port.postMessage({ killed: true });
    } else if (!dead) {
      worker.postMessage(message.data);
    }
  };
});
parent.postMessage({ sandboxReady: true }, '*');
`;

export const FRAME_PAGE = `<!doctype html><meta http-equiv="Content-Security-Policy" content="${CSP}"><script>${FRAME_SCRIPT}</script>`;

function bootstrap(maxOutput: number): string {
  return `(() => {
const post = self.postMessage.bind(self);
const stringify = JSON.stringify;
const send = (message) => post(stringify(message));
const waiting = new Map();
let next = 0;
let logged = 0;
self.addEventListener('message', (event) => {
  const call = waiting.get(event.data.id);
  if (!call) return;
  waiting.delete(event.data.id);
  if (event.data.error === undefined) {
    call.resolve(event.data.value);
  } else {
    call.at.message = event.data.error;
    call.reject(call.at);
  }
});
for (const name of ['look', 'act', 'wiki']) {
  self[name] = (args) => new Promise((resolve, reject) => {
    const id = ++next;
    const message = stringify({ type: 'call', id, name, args });
    if (message.length > ${messageLimit(maxOutput)}) {
      throw new TypeError(name + ': arguments must be small plain values');
    }
    waiting.set(id, { resolve, reject, at: new Error() });
    post(message);
  });
}
const text = (value) => {
  try {
    if (typeof value === 'string') return value;
    if (value instanceof Error) return String(value);
    return JSON.stringify(value) ?? String(value);
  } catch {
    return '[无法显示的值]';
  }
};
for (const level of ['log', 'info', 'warn', 'error', 'debug']) {
  console[level] = (...values) => {
    if (logged > ${maxOutput}) return;
    const line = values.map(text).join(' ');
    // 多算的 1 是拼接时的换行。
    logged += line.length + 1;
    send({ type: 'log', text: line.slice(0, ${maxOutput}), length: line.length });
  };
}
const fail = (error) => {
  let stack = '';
  try {
    stack = String(error?.stack ?? '');
  } catch {}
  send({ type: 'error', message: text(error).slice(0, ${maxOutput}), stack: stack.slice(0, 4000) });
};
const json = (value) => {
  try {
    return JSON.stringify(value) ?? JSON.stringify(String(value));
  } catch {
    return JSON.stringify('[无法显示的值]');
  }
};
// 几次执行共用同一个来源，上一次存进缓存的东西先删掉。有的浏览器在这种来源里不让用缓存。
const clear = async () => {
  try {
    for (const name of await caches.keys()) await caches.delete(name);
  } catch {}
};
self.__run = (main) => clear().then(main).then((value) => {
  const result = value === undefined ? '' : json(value);
  send({ type: 'done', value: result.slice(0, ${maxOutput}), length: result.length });
}, fail);
send({ type: 'started' });
})();`;
}

// lineOffset：Worker 报出的行号减去它，就是传进来的代码里的行号。
export function workerSource(
  code: string,
  maxOutput: number,
): { source: string; lineOffset: number } {
  const head = `${bootstrap(maxOutput)}\nself.__run(async () => {\n`;
  return { source: `${head}${code}\n});\n`, lineOffset: head.split('\n').length - 1 };
}
