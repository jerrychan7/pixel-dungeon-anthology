// 局域网 https 转发的测试。用 ::1 当“局域网地址”：本机服务听 127.0.0.1，转发听 ::1 的同一端口。
// 机器上没有 openssl 时，要生成证书的测试跳过；没有 ::1 时，要连转发的测试跳过。

import { spawnSync } from 'node:child_process';
import { X509Certificate } from 'node:crypto';
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { createServer, request as httpRequest, type Server } from 'node:http';
import { request } from 'node:https';
import { tmpdir, type NetworkInterfaceInfo } from 'node:os';
import { dirname, join } from 'node:path';
import { connect } from 'node:tls';
import { fileURLToPath } from 'node:url';
import { createLogger, createServer as createViteServer, resolveConfig } from 'vite';
import type { InlineConfig, Plugin, ViteDevServer } from 'vite';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import {
  CERT_DIRECTORY,
  deniedPaths,
  ensureCertificate,
  forwardFromLan,
  lanAccess,
  privateAddresses,
  VITE_DEFAULT_DENY,
  type LanForwarder,
  type LanOptions,
} from './lan-access.plugin.ts';

function portOf(address: unknown): number {
  if (typeof address === 'object' && address !== null && 'port' in address) {
    return Number(address.port);
  }
  throw new Error('没有监听端口');
}

function listen(server: Server, port: number, host: string): Promise<boolean> {
  return new Promise((done) => {
    server.once('error', () => {
      done(false);
    });
    server.listen(port, host, () => {
      done(true);
    });
  });
}

const hasOpenssl = spawnSync('openssl', ['version']).status === 0;
const probe = createServer();
const hasIpv6 = await listen(probe, 0, '::1');
probe.close();

const test = it.extend<{ directory: string; port: number; messages: string[] }>({
  directory: async ({ task: _task }, use) => {
    const directory = mkdtempSync(join(tmpdir(), 'lan-'));
    await use(directory);
    rmSync(directory, { recursive: true, force: true });
  },
  // 本机服务：回显收到的请求头和路径，websocket 回显收到的数据。
  port: async ({ task: _task }, use) => {
    const upstream = createServer((incoming, response) => {
      response.end(`${incoming.headers.host} ${incoming.headers.origin} ${incoming.url}`);
    });
    upstream.on('upgrade', (_incoming, socket) => {
      socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\n');
      socket.write('Connection: Upgrade\r\n\r\n');
      socket.on('data', (data: Buffer) => socket.write(`echo:${data.toString()}`));
      socket.on('error', () => {
        socket.destroy();
      });
      socket.on('end', () => {
        socket.end();
      });
    });
    await listen(upstream, 0, '127.0.0.1');
    await use(portOf(upstream.address()));
    upstream.closeAllConnections();
    upstream.close();
  },
  messages: async ({ task: _task }, use) => {
    await use([]);
  },
});

/** 默认只等 1 秒，机器忙时不够。 */
function waitFor(check: () => unknown): Promise<unknown> {
  return vi.waitFor(check, { timeout: 10_000 });
}

interface Answer {
  status: number;
  body: string;
}

/** 经 ::1 上的 https 请求。path 原样写进请求行。 */
function get(port: number, path: string, headers: Record<string, string> = {}): Promise<Answer> {
  return new Promise((done, fail) => {
    const options = { host: '::1', port, path, headers, agent: false, rejectUnauthorized: false };
    request(options, (response) => {
      let body = '';
      response.setEncoding('utf8');
      response.on('data', (data: string) => {
        body += data;
      });
      response.on('end', () => {
        done({ status: response.statusCode ?? 0, body });
      });
    })
      .on('error', fail)
      .end();
  });
}

/** 直接请求本机的 http 服务。 */
function getLocal(port: number, path: string): Promise<Answer> {
  return new Promise((done, fail) => {
    httpRequest({ host: '127.0.0.1', port, path, agent: false }, (response) => {
      let body = '';
      response.setEncoding('utf8');
      response.on('data', (data: string) => {
        body += data;
      });
      response.on('end', () => {
        done({ status: response.statusCode ?? 0, body });
      });
    })
      .on('error', fail)
      .end();
  });
}

function certificateIn(directory: string): X509Certificate {
  return new X509Certificate(readFileSync(join(directory, 'cert.pem')));
}

/** 转发端现在给出的证书的指纹。 */
function served(port: number): Promise<string> {
  return new Promise((done, fail) => {
    const socket = connect({ host: '::1', port, rejectUnauthorized: false }, () => {
      done(socket.getPeerCertificate().fingerprint256);
      socket.destroy();
    });
    socket.on('error', fail);
  });
}

describe.concurrent('privateAddresses', () => {
  it('只留三个私有网段的 IPv4 地址', () => {
    const shared = { internal: false, netmask: '', mac: '', cidr: null };
    const info = (address: string, internal = false): NetworkInterfaceInfo => ({
      ...shared,
      address,
      internal,
      family: 'IPv4',
    });
    const v6: NetworkInterfaceInfo = { ...shared, address: 'fd00::1', family: 'IPv6', scopeid: 0 };
    expect(
      privateAddresses({
        a: [info('127.0.0.1', true), info('192.168.1.2'), info('10.0.0.3'), info('8.8.8.8')],
        b: [info('172.16.0.1'), info('172.31.0.1'), info('172.32.0.1'), info('169.254.1.1')],
        c: [info('100.64.0.1'), v6, info('192.168.1.2')],
      }),
    ).toEqual(['10.0.0.3', '172.16.0.1', '172.31.0.1', '192.168.1.2']);
  });
});

describe.skipIf(!hasOpenssl)('ensureCertificate', { concurrent: true }, () => {
  test('地址都写在证书里时沿用，私钥只有本人能读', ({ directory }) => {
    const first = ensureCertificate(directory, ['192.168.1.2', '10.0.0.3']);
    const second = ensureCertificate(directory, ['10.0.0.3']);
    expect([first.replaced, second.replaced, second.cert]).toEqual([false, false, first.cert]);
    if (process.platform !== 'win32') {
      expect(statSync(join(directory, 'key.pem')).mode & 0o777).toBe(0o600);
      expect(statSync(directory).mode & 0o777).toBe(0o700);
    }
  });

  test('多出新地址时重新生成，旧的私有地址一起写进去', ({ directory }) => {
    ensureCertificate(directory, ['10.0.0.3']);
    expect(ensureCertificate(directory, ['192.168.1.9']).replaced).toBe(true);
    expect(certificateIn(directory).checkIP('10.0.0.3')).toBe('10.0.0.3');
    expect(ensureCertificate(directory, ['10.0.0.3']).replaced).toBe(false);
  });

  test('连旧地址最多写 8 个，先丢最早的', ({ directory }) => {
    const old = Array.from({ length: 8 }, (_value, index) => `10.0.0.${index + 1}`);
    ensureCertificate(directory, old);
    ensureCertificate(directory, ['192.168.1.9']);
    const names = certificateIn(directory).subjectAltName?.split(', ');
    expect(names).toEqual(
      ['192.168.1.9', ...old.slice(0, 7)].map((address) => `IP Address:${address}`),
    );
  });

  test('私钥是另一份有效私钥时重新生成', ({ directory }) => {
    const other = join(directory, 'other');
    ensureCertificate(other, ['10.0.0.3']);
    const first = ensureCertificate(directory, ['10.0.0.3']);
    copyFileSync(join(other, 'key.pem'), join(directory, 'key.pem'));
    const second = ensureCertificate(directory, ['10.0.0.3']);
    expect([second.replaced, second.cert.equals(first.cert)]).toEqual([true, false]);
  });
});

// 要改系统时间，不和别的测试同时跑。
describe.skipIf(!hasOpenssl)('过期的证书', () => {
  test('重新生成', ({ directory }) => {
    ensureCertificate(directory, ['10.0.0.3']);
    vi.useFakeTimers({ toFake: ['Date'] });
    try {
      vi.setSystemTime(certificateIn(directory).validToDate.getTime() + 1000);
      expect(ensureCertificate(directory, ['10.0.0.3']).replaced).toBe(true);
    } finally {
      vi.useRealTimers();
    }
  });
});

function forward(
  port: number,
  messages: string[],
  options: Partial<LanOptions> & { directory: string },
): LanForwarder {
  return forwardFromLan(
    { host: '127.0.0.1', port },
    { addresses: () => ['::1'], ...options },
    {
      report: (message) => {
        messages.push(message);
      },
    },
  );
}

describe.skipIf(!hasOpenssl || !hasIpv6)('forwardFromLan', { concurrent: true }, () => {
  test('https 请求原样转给本机，Host、Origin 和路径不变', async ({
    directory,
    port,
    messages,
    onTestFinished,
  }) => {
    const forwarder = forward(port, messages, { directory });
    onTestFinished(() => {
      forwarder.close();
    });
    await forwarder.ready;
    expect(forwarder.urls()).toEqual([`https://[::1]:${port}/`]);
    const answer = await get(port, '/a?b=1', { origin: 'https://example.test' });
    expect(answer.body).toBe(`[::1]:${port} https://example.test /a?b=1`);
  });

  test('websocket 两个方向都通，关闭时断开连接并停止监听', async ({
    directory,
    port,
    messages,
    onTestFinished,
  }) => {
    const forwarder = forward(port, messages, { directory });
    onTestFinished(() => {
      forwarder.close();
    });
    await forwarder.ready;
    const socket = connect({ host: '::1', port, rejectUnauthorized: false });
    let received = '';
    socket.on('data', (data: Buffer) => {
      received += data.toString();
    });
    socket.on('error', () => {});
    socket.write('GET / HTTP/1.1\r\nHost: x\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n\r\n');
    await waitFor(() => {
      expect(received).toContain('101');
    });
    socket.write('hello');
    await waitFor(() => {
      expect(received).toContain('echo:hello');
    });
    const closed = new Promise((done) => {
      socket.on('close', done);
    });
    forwarder.close();
    await closed;
    await expect(get(port, '/')).rejects.toThrow('ECONNREFUSED');
  });

  test('读不到网卡地址、没有局域网地址时不监听', async ({
    directory,
    port,
    messages,
    onTestFinished,
  }) => {
    const none = forward(port, messages, { directory, addresses: () => [] });
    onTestFinished(() => {
      none.close();
    });
    await none.ready;
    expect([none.urls(), messages]).toEqual([[], []]);
    expect(() => statSync(join(directory, 'cert.pem'))).toThrow('ENOENT');
    const denied = () => {
      throw new Error('denied');
    };
    const broken = forward(port, messages, { directory, addresses: denied });
    onTestFinished(() => {
      broken.close();
    });
    await broken.ready;
    expect(messages).toEqual([expect.stringContaining('denied')]);
  });

  test('端口被占时提示一次，本机服务不受影响，端口空出来后自动开', async ({
    directory,
    port,
    messages,
    onTestFinished,
  }) => {
    const other = createServer();
    await listen(other, port, '::1');
    const forwarder = forward(port, messages, { directory, interval: 10 });
    onTestFinished(() => {
      forwarder.close();
    });
    await forwarder.ready;
    expect(forwarder.urls()).toEqual([]);
    await new Promise((done) => setTimeout(done, 40));
    expect(messages).toEqual([expect.stringContaining('已被别的程序占用')]);
    expect((await getLocal(port, '/')).status).toBe(200);
    other.close();
    await waitFor(() => {
      expect(forwarder.urls()).toHaveLength(1);
    });
  });

  test('地址出现和消失时跟着开和关；监听中多出地址时换上新证书', async ({
    directory,
    port,
    messages,
    onTestFinished,
  }) => {
    let addresses: string[] = [];
    const options = { directory, addresses: () => addresses, interval: 10 };
    const forwarder = forward(port, messages, options);
    onTestFinished(() => {
      forwarder.close();
    });
    addresses = ['::1'];
    await waitFor(() => {
      expect(forwarder.urls()).toHaveLength(1);
    });
    const before = await served(port);
    // 10.255.255.254 本机没有，监听会失败，但证书要为它重新生成。
    addresses = ['::1', '10.255.255.254'];
    await waitFor(async () => {
      expect(await served(port)).not.toBe(before);
    });
    expect(await served(port)).toBe(certificateIn(directory).fingerprint256);
    expect(messages).toContainEqual(expect.stringContaining('证书已重新生成'));
    addresses = [];
    await waitFor(() => {
      expect(forwarder.urls()).toEqual([]);
    });
    await expect(get(port, '/')).rejects.toThrow('ECONNREFUSED');
  });
});

describe.concurrent('生成不了证书', () => {
  test('没有 openssl 时说明原因，不监听，不抛错', async ({
    directory,
    port,
    messages,
    onTestFinished,
  }) => {
    const openssl = join(directory, 'no-openssl');
    const forwarder = forward(port, messages, { directory, openssl });
    onTestFinished(() => {
      forwarder.close();
    });
    await forwarder.ready;
    expect(forwarder.urls()).toEqual([]);
    expect(messages).toEqual([expect.stringContaining('没找到 openssl')]);
  });
});

/** 建一个只有首页和几个文件的项目。项目本身放在名字以 .ignore 结尾的目录里。 */
function project(directory: string, files: Record<string, string> = {}): string {
  const root = join(directory, 'trees.ignore', 'project');
  for (const [file, text] of Object.entries({ 'index.html': '<p>home</p>', ...files })) {
    mkdirSync(dirname(join(root, file)), { recursive: true });
    writeFileSync(join(root, file), text);
  }
  return root;
}

async function start(
  root: string,
  config: InlineConfig,
  messages: string[] = [],
): Promise<ViteDevServer> {
  const logger = createLogger('info', { allowClearScreen: false });
  logger.info = logger.warn = (message) => {
    messages.push(message);
  };
  logger.error = () => {};
  logger.warnOnce = () => {};
  const server = await createViteServer({
    root,
    configFile: false,
    customLogger: logger,
    ...config,
    server: { host: '127.0.0.1', port: 0, ws: false, ...config.server },
  });
  return server.listen();
}

describe.concurrent('开发服务器不给读的文件', () => {
  it('Vite 默认的那几条没有漏掉', async () => {
    const config = await resolveConfig({ configFile: false }, 'serve');
    expect(VITE_DEFAULT_DENY).toEqual(config.server.fs.deny);
  });

  it('项目的 vite.config.ts 配上了', async () => {
    const root = fileURLToPath(new URL('..', import.meta.url));
    const configFile = join(root, 'vite.config.ts');
    const config = await resolveConfig({ root, configFile }, 'serve');
    expect(config.server.fs.deny).toEqual(deniedPaths(root));
  });

  test('各种写法的网址都读不到，项目里别的文件照常读', async ({ directory, onTestFinished }) => {
    const secrets = [
      `${CERT_DIRECTORY}/key.pem`,
      'plans.ignore/notes.ts',
      'pd.ignore/Hero.java',
      'demo.ignore/page.html',
      'sub/old.ignore.json',
      '.claude/settings.json',
    ];
    const root = project(directory, {
      ...Object.fromEntries(secrets.map((file) => [file, 'export default "TOPSECRET";'])),
      'src/open.ts': 'export default "VISIBLE";',
    });
    const server = await start(root, { server: { fs: { deny: deniedPaths(root) } } });
    onTestFinished(() => server.close());
    const port = portOf(server.httpServer?.address());
    expect((await getLocal(port, '/src/open.ts')).body).toContain('VISIBLE');

    const paths = secrets.flatMap((file) => {
      const encoded = file.replaceAll('.', '%2E').replaceAll('e', '%65');
      return [file, encoded, file.toUpperCase()].flatMap((name) =>
        [`/${name}`, `/@fs${root}/${name}`].flatMap((path) =>
          ['', '?raw', '?import', '?import&raw', '?url&inline'].map((query) => path + query),
        ),
      );
    });
    const leaked: string[] = [];
    for (const path of paths) {
      const { body } = await getLocal(port, path);
      if (/TOPSECRET|PRIVATE KEY|base64,[A-Za-z0-9+/]{20}/.test(body)) leaked.push(path);
    }
    expect(leaked).toEqual([]);
  });
});

describe.skipIf(!hasOpenssl || !hasIpv6)('挂上插件的开发服务器', () => {
  beforeAll(() => {
    vi.stubEnv('VITEST', undefined);
    vi.stubEnv('PD_LAN', undefined);
  });
  afterAll(() => {
    vi.unstubAllEnvs();
  });

  const plugin = (root: string): Plugin => lanAccess(root, { addresses: () => ['::1'] });
  const editor = '/__open-in-editor?file=';

  test('打印网址；重启后在新端口监听；关闭时一起关', async ({ directory, onTestFinished }) => {
    const root = project(directory);
    const messages: string[] = [];
    const server = await start(root, { plugins: [plugin(root)] }, messages);
    onTestFinished(() => server.close());
    const first = portOf(server.httpServer?.address());
    server.printUrls();
    await waitFor(() => {
      expect(messages).toContain(`  ➜  Network: https://[::1]:${first}/`);
    });
    expect((await get(first, '/')).body).toContain('home');

    await server.restart();
    const second = portOf(server.httpServer?.address());
    await waitFor(async () => {
      expect((await get(second, '/')).body).toContain('home');
    });
    if (second !== first) await expect(get(first, '/')).rejects.toThrow('ECONNREFUSED');

    await server.close();
    await expect(get(second, '/')).rejects.toThrow('ECONNREFUSED');
  });

  test('重启后不打印地址列表时，端口被占的提示照样显示', async ({
    directory,
    port: busy,
    onTestFinished,
  }) => {
    // busy 端口上 127.0.0.1 已被占，拿它占住 ::1 上另一个空闲端口。
    const other = createServer();
    await listen(other, 0, '::1');
    const port = portOf(other.address());
    expect(port).not.toBe(busy);
    const root = project(directory);
    const messages: string[] = [];
    const config = { plugins: [plugin(root)], server: { port, strictPort: true } };
    const server = await start(root, config, messages);
    onTestFinished(async () => {
      other.close();
      await server.close();
    });
    const count = () => messages.filter((text) => text.includes('已被别的程序占用')).length;
    await waitFor(() => {
      expect(count()).toBe(1);
    });
    await server.restart();
    await waitFor(() => {
      expect(count()).toBe(2);
    });
  });

  test('局域网来的请求打不开编辑器，本机的照常', async ({ directory, onTestFinished }) => {
    const root = project(directory);
    const reached: string[] = [];
    const after: Plugin = {
      name: 'after',
      configureServer(server) {
        server.middlewares.use((incoming, _response, next) => {
          reached.push(incoming.url ?? '');
          next();
        });
      },
    };
    const server = await start(root, { plugins: [plugin(root), after] });
    onTestFinished(() => server.close());
    const port = portOf(server.httpServer?.address());
    await waitFor(async () => {
      expect((await get(port, '/')).status).toBe(200);
    });

    // 不存在的文件：就算放过去了，也不会真的打开编辑器。
    const missing = join(root, 'missing.ts');
    const paths = [
      `${editor}${missing}`,
      `${editor}file://${missing}`,
      `/__OPEN-IN-EDITOR?file=${missing}`,
      `/__open-in-editor/?file=${missing}`,
      `http://localhost:${port}${editor}${missing}`,
    ];
    for (const path of paths) {
      expect((await get(port, path, { host: `localhost:${port}` })).status, path).toBe(403);
    }
    // 百分号编码过的路径，Vite 自带的中间件认不出来，只会当成普通页面。
    const encoded = await get(port, `/__open%2Din-editor?file=${missing}`);
    expect(encoded.body).toContain('home');

    // 发完请求立刻断开。
    reached.length = 0;
    await new Promise<void>((done) => {
      const socket = connect({ host: '::1', port, rejectUnauthorized: false }, () => {
        socket.end(`GET ${editor}${missing} HTTP/1.1\r\nHost: localhost\r\n\r\n`);
      });
      socket.on('data', () => {});
      socket.on('close', () => {
        done();
      });
    });
    expect(reached).toEqual([]);

    expect((await getLocal(port, `${editor}${missing}`)).status).toBe(200);
  });

  test('Vite 监听的不是本机回环地址时不开', async ({ directory, onTestFinished }) => {
    const root = project(directory);
    const server = await start(root, { plugins: [plugin(root)], server: { host: '0.0.0.0' } });
    onTestFinished(() => server.close());
    await expect(get(portOf(server.httpServer?.address()), '/')).rejects.toThrow('ECONNREFUSED');
    expect(() => statSync(join(root, CERT_DIRECTORY))).toThrow('ENOENT');
  });
});

describe('开不开', () => {
  it.each([
    ['测试工具里的 Vite 服务器', { VITEST: 'true', PD_LAN: undefined }, 0],
    ['设了 PD_LAN=off', { VITEST: undefined, PD_LAN: 'off' }, 0],
    ['平常启动', { VITEST: undefined, PD_LAN: undefined }, 1],
  ])('%s', (_name, env, times) => {
    for (const [name, value] of Object.entries(env)) vi.stubEnv(name, value);
    const plugin = lanAccess(fileURLToPath(new URL('..', import.meta.url)));
    const server = {
      config: { server: {} },
      middlewares: { use: vi.fn() },
      httpServer: { once: vi.fn() },
      printUrls: vi.fn(),
    };
    expect(typeof plugin.configureServer).toBe('function');
    if (typeof plugin.configureServer === 'function') {
      Reflect.apply(plugin.configureServer, undefined, [server]);
    }
    expect(server.middlewares.use).toHaveBeenCalledTimes(times);
    vi.unstubAllEnvs();
  });
});
