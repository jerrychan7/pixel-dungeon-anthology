// 局域网 https 转发的测试。用 ::1 当“局域网地址”：上游听 127.0.0.1，转发听 ::1 的同一端口。

import { mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer, request as httpRequest, type Server } from 'node:http';
import { request } from 'node:https';
import { tmpdir, type NetworkInterfaceInfo } from 'node:os';
import { join } from 'node:path';
import { connect } from 'node:tls';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  CERT_DIRECTORY,
  ensureCertificate,
  forwardFromLan,
  lanAccess,
  privateAddresses,
  type LanForwarder,
  type LanOptions,
} from './lan-access.plugin.ts';

let directory: string;
let upstream: Server;
let port: number;
let forwarders: LanForwarder[];

function portOf(address: unknown): number {
  if (typeof address === 'object' && address !== null && 'port' in address) {
    return Number(address.port);
  }
  throw new Error('没有监听端口');
}

function listen(server: Server, at: number, host: string): Promise<void> {
  return new Promise((done) => {
    server.listen(at, host, () => {
      done();
    });
  });
}

beforeEach(async () => {
  directory = mkdtempSync(join(tmpdir(), 'lan-'));
  forwarders = [];
  upstream = createServer((incoming, response) => {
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
  port = portOf(upstream.address());
});

afterEach(() => {
  for (const forwarder of forwarders) forwarder.close();
  upstream.closeAllConnections();
  upstream.close();
  rmSync(directory, { recursive: true, force: true });
});

async function forward(options: Partial<LanOptions> = {}, messages: string[] = []) {
  const forwarder = forwardFromLan(
    { host: '127.0.0.1', port },
    { directory, addresses: () => ['::1'], ...options },
    (message) => messages.push(message),
  );
  forwarders.push(forwarder);
  await forwarder.ready;
  return forwarder;
}

function get(path: string): Promise<string> {
  const ca = readFileSync(join(directory, 'cert.pem'));
  return new Promise((done, fail) => {
    const headers = { origin: 'https://example.test' };
    request({ host: '::1', port, path, ca, headers, agent: false }, (response) => {
      let body = '';
      response.setEncoding('utf8');
      response.on('data', (data: string) => {
        body += data;
      });
      response.on('end', () => {
        done(body);
      });
    })
      .on('error', fail)
      .end();
  });
}

const refused = () => expect(get('/')).rejects.toThrow('ECONNREFUSED');

describe('privateAddresses', () => {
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

describe('ensureCertificate', () => {
  it('地址都写在证书里时沿用，多出新地址时重新生成，私钥只有本人能读', () => {
    const first = ensureCertificate(directory, ['192.168.1.2', '10.0.0.3']);
    expect(ensureCertificate(directory, ['10.0.0.3']).cert).toEqual(first.cert);
    expect(ensureCertificate(directory, ['192.168.1.9']).cert).not.toEqual(first.cert);
    if (process.platform !== 'win32') {
      expect(statSync(join(directory, 'key.pem')).mode & 0o777).toBe(0o600);
      expect(statSync(directory).mode & 0o777).toBe(0o700);
    }
  });

  it('私钥和证书配不上时重新生成', () => {
    const first = ensureCertificate(directory, ['10.0.0.3']);
    writeFileSync(join(directory, 'key.pem'), 'broken');
    expect(ensureCertificate(directory, ['10.0.0.3']).cert).not.toEqual(first.cert);
  });
});

describe('forwardFromLan', () => {
  it('https 请求原样转给本机，Host、Origin 和路径不变', async () => {
    const forwarder = await forward();
    expect(forwarder.urls()).toEqual([`https://[::1]:${port}/`]);
    expect(await get('/a?b=1')).toBe(`[::1]:${port} https://example.test /a?b=1`);
  });

  it('websocket 两个方向都通，关闭时断开连接并停止监听', async () => {
    const forwarder = await forward();
    const socket = connect({ host: '::1', port, ca: readFileSync(join(directory, 'cert.pem')) });
    let received = '';
    socket.on('data', (data: Buffer) => {
      received += data.toString();
    });
    socket.on('error', () => {});
    socket.write('GET / HTTP/1.1\r\nHost: x\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n\r\n');
    await vi.waitFor(() => {
      expect(received).toContain('101');
    });
    socket.write('hello');
    await vi.waitFor(() => {
      expect(received).toContain('echo:hello');
    });
    const closed = new Promise((done) => {
      socket.on('close', done);
    });
    forwarder.close();
    await closed;
    await refused();
  });

  it('没有 openssl 时说明原因，不监听，不抛错', async () => {
    const messages: string[] = [];
    const forwarder = await forward({ openssl: join(directory, 'no-openssl') }, messages);
    expect(forwarder.urls()).toEqual([]);
    expect(messages).toEqual([expect.stringContaining('没找到 openssl')]);
  });

  it('没有局域网地址时什么都不做', async () => {
    const messages: string[] = [];
    const forwarder = await forward({ addresses: () => [] }, messages);
    expect([forwarder.urls(), messages]).toEqual([[], []]);
    expect(() => statSync(join(directory, 'cert.pem'))).toThrow('ENOENT');
  });

  it('读不到网卡地址时说明原因', async () => {
    const messages: string[] = [];
    await forward(
      {
        addresses: () => {
          throw new Error('denied');
        },
      },
      messages,
    );
    expect(messages).toEqual([expect.stringContaining('denied')]);
  });

  it('端口被占时提示一次，本机服务不受影响，端口空出来后自动开', async () => {
    const other = createServer();
    await listen(other, port, '::1');
    const messages: string[] = [];
    const forwarder = await forward({ interval: 20 }, messages);
    expect(forwarder.urls()).toEqual([]);
    await new Promise((done) => setTimeout(done, 100));
    expect(messages).toEqual([expect.stringContaining('已被别的程序占用')]);
    await new Promise<void>((done, fail) => {
      httpRequest({ host: '127.0.0.1', port, agent: false }, (response) => {
        response.resume();
        response.on('end', () => {
          done();
        });
      })
        .on('error', fail)
        .end();
    });
    other.close();
    await vi.waitFor(() => {
      expect(forwarder.urls()).toHaveLength(1);
    });
  });

  it('地址出现和消失时跟着开和关', async () => {
    let addresses: string[] = [];
    const forwarder = await forward({ addresses: () => addresses, interval: 20 });
    addresses = ['::1'];
    await vi.waitFor(() => {
      expect(forwarder.urls()).toHaveLength(1);
    });
    addresses = [];
    await vi.waitFor(() => {
      expect(forwarder.urls()).toEqual([]);
    });
    await refused();
  });
});

describe('开发服务器', () => {
  it('放证书的目录里的文件读不到', async () => {
    const root = mkdtempSync(join(tmpdir(), 'lan-vite-'));
    ensureCertificate(join(root, CERT_DIRECTORY), ['10.0.0.3']);
    writeFileSync(join(root, 'index.html'), '<p>page</p>');
    const server = await createViteServer({
      root,
      configFile: false,
      logLevel: 'silent',
      server: { host: '127.0.0.1', port: 0, ws: false },
    });
    try {
      await server.listen();
      const base = `http://127.0.0.1:${portOf(server.httpServer?.address())}`;
      const file = `${CERT_DIRECTORY}/key.pem`;
      const paths = [`/${file}`, `/@fs${join(root, file)}`].flatMap((path) => [
        path,
        `${path}?raw`,
        `${path}?import&raw`,
        `${path}?url&inline`,
      ]);
      for (const path of paths) {
        const text = await (await fetch(base + path)).text();
        expect(text, path).not.toContain('PRIVATE KEY');
        expect(text, path).not.toContain('base64');
      }
    } finally {
      await server.close();
      rmSync(root, { recursive: true, force: true });
    }
  });

  it.each([
    ['测试工具里的 Vite 服务器', { VITEST: 'true', PD_LAN: undefined }, 0],
    ['设了 PD_LAN=off', { VITEST: undefined, PD_LAN: 'off' }, 0],
    ['平常启动', { VITEST: undefined, PD_LAN: undefined }, 2],
  ])('%s：按情况决定开不开', (_name, env, hooks) => {
    for (const [name, value] of Object.entries(env)) vi.stubEnv(name, value);
    const plugin = lanAccess(fileURLToPath(new URL('..', import.meta.url)));
    const server = {
      config: { server: {} },
      httpServer: { once: vi.fn() },
      printUrls: vi.fn(),
    };
    expect(typeof plugin.configureServer).toBe('function');
    if (typeof plugin.configureServer === 'function') {
      Reflect.apply(plugin.configureServer, undefined, [server]);
    }
    expect(server.httpServer.once).toHaveBeenCalledTimes(hooks);
    vi.unstubAllEnvs();
  });
});
