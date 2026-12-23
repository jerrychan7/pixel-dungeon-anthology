// 开发服务器和预览服务器启动后，在本机每个局域网 IPv4 地址的同一端口上接 https，原样转给本机的 http 服务。
//
// 为什么要 https：存档要用 navigator.locks，http 的局域网网址不是安全环境，浏览器不提供它。
// 为什么不让 Vite 自己开 https：玩家的存档跟着网址走，本机的 http://localhost:5173 不能换。
// 为什么按 TCP 字节转发，不解析请求：热更新的 websocket 不用另外处理，Host、Origin 和 Sec-Fetch-*
// 请求头原样到达 Vite，它对 host 和跨源请求的检查照常起作用。

import { execFileSync } from 'node:child_process';
import { createPrivateKey, X509Certificate } from 'node:crypto';
import {
  chmodSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { connect, type AddressInfo, type Socket } from 'node:net';
import { networkInterfaces, type NetworkInterfaceInfo } from 'node:os';
import { join } from 'node:path';
import { createServer, type Server } from 'node:tls';
import type { Logger, Plugin } from 'vite';

/** 证书和私钥放在项目根目录下的这个目录里，.gitignore 的 *.ignore 让它不进版本库。 */
export const CERT_DIRECTORY = '.lan-cert.ignore';

/** Vite 8.4.4 默认不给读的文件。设置 server.fs.deny 会整个换掉默认值，所以要一起写上。 */
export const VITE_DEFAULT_DENY = [
  '.env',
  '.env.*',
  '*.{crt,pem,key,p12,pfx,cer,der}',
  '.npmrc',
  '.yarnrc.yml',
  '**/.git/**',
];

/**
 * server.fs.deny 的值：Vite 默认的几条，加上项目里不进版本库的文件和目录（node_modules 要经网址读，不挡）。
 * 这几条从项目根目录起匹配：项目本身放在名字以 .ignore 结尾的目录里时（例如 plans.ignore/ 下的独立检出），
 * 不会把整个项目挡掉。
 */
export function deniedPaths(root: string): string[] {
  // Vite 按解析掉符号链接以后的根目录找文件，匹配串也要用它。
  const base = realpathSync(root)
    .replaceAll('\\', '/')
    .replace(/\/$/, '')
    .replace(/[()[\]{}*?!+@|]/g, '\\$&');
  return [
    ...VITE_DEFAULT_DENY,
    ...[
      '**/*.ignore',
      '**/*.ignore/**',
      '**/*.ignore.*',
      '**/*.ignore.*/**',
      '**/.claude/**',
      '**/.vitest/**',
      '**/*.tsbuildinfo',
      '.vscode/settings.json',
      'coverage/**',
      'dist/**',
    ].map((pattern) => `${base}/${pattern}`),
  ];
}

type Interfaces = NodeJS.Dict<NetworkInterfaceInfo[]>;

/** 10/8、172.16/12、192.168/16。 */
function isPrivate(address: string): boolean {
  return /^(?:10\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.)/.test(address);
}

/** 重新生成证书时，连同以前的地址最多写这么多个。 */
const MAX_ADDRESSES = 8;

/** 10/8、172.16/12、192.168/16 三个私有网段里的 IPv4 地址。 */
export function privateAddresses(interfaces: Interfaces): string[] {
  const found = Object.values(interfaces)
    .flatMap((list) => list ?? [])
    .filter((info) => info.family === 'IPv4' && !info.internal)
    .map((info) => info.address)
    .filter(isPrivate);
  return [...new Set(found)].toSorted();
}

interface Certificate {
  readonly key: Buffer;
  readonly cert: Buffer;
}

/** 已有的证书没过期、和私钥配得上、写着全部地址时返回它。 */
function readCertificate(directory: string, addresses: string[]): Certificate | null {
  try {
    const key = readFileSync(join(directory, 'key.pem'));
    const cert = readFileSync(join(directory, 'cert.pem'));
    const parsed = new X509Certificate(cert);
    const usable =
      parsed.validToDate.getTime() > Date.now() &&
      parsed.checkPrivateKey(createPrivateKey(key)) &&
      addresses.every((address) => parsed.checkIP(address) !== undefined);
    return usable ? { key, cert } : null;
  } catch {
    return null;
  }
}

/** 已有证书里写着的私有网段地址，不管证书还能不能用。 */
function previousAddresses(directory: string): string[] | null {
  try {
    const { subjectAltName } = new X509Certificate(readFileSync(join(directory, 'cert.pem')));
    return [...(subjectAltName ?? '').matchAll(/IP Address:([\d.]+)/g)]
      .map((match) => match[1] ?? '')
      .filter(isPrivate);
  } catch {
    return null;
  }
}

/**
 * 读出能用的证书，没有就用 openssl 生成一份。失败时抛错。
 * replaced 表示原来有一份证书、这次换掉了，浏览器要重新选一次“继续访问”。
 * 新证书连旧证书里的私有地址一起写，在几个网络之间来回换时不用每次重新生成。
 */
export function ensureCertificate(
  directory: string,
  addresses: string[],
  openssl = 'openssl',
): Certificate & { readonly replaced: boolean } {
  const existing = readCertificate(directory, addresses);
  if (existing !== null) return { ...existing, replaced: false };
  const previous = previousAddresses(directory);
  const listed = [...new Set([...addresses, ...(previous ?? [])])].slice(
    0,
    Math.max(MAX_ADDRESSES, addresses.length),
  );

  mkdirSync(directory, { recursive: true, mode: 0o700 });
  chmodSync(directory, 0o700);
  // 先生成到临时目录再改名：dev 和 preview 同时启动时，不会读到写了一半的文件。
  const temporary = mkdtempSync(join(directory, 'new-'));
  try {
    // 用自己的配置文件，不依赖各系统 openssl 的默认配置（Windows 上经常没有）。
    const config = join(temporary, 'openssl.cnf');
    writeFileSync(
      config,
      [
        '[req]',
        'prompt = no',
        'distinguished_name = name',
        'x509_extensions = extensions',
        '[name]',
        'CN = pixel-dungeon-anthology LAN',
        '[extensions]',
        'basicConstraints = critical, CA:FALSE',
        'extendedKeyUsage = serverAuth',
        `subjectAltName = ${listed.map((address) => `IP:${address}`).join(', ')}`,
        '',
      ].join('\n'),
    );
    const key = join(temporary, 'key.pem');
    const cert = join(temporary, 'cert.pem');
    writeFileSync(key, '', { mode: 0o600 });
    execFileSync(
      openssl,
      [
        'req',
        '-x509',
        '-newkey',
        'rsa:2048',
        '-nodes',
        '-sha256',
        '-days',
        '825',
        '-config',
        config,
        '-keyout',
        key,
        '-out',
        cert,
      ],
      { stdio: 'pipe', timeout: 30_000 },
    );
    chmodSync(key, 0o600);
    const result = { key: readFileSync(key), cert: readFileSync(cert) };
    renameSync(key, join(directory, 'key.pem'));
    renameSync(cert, join(directory, 'cert.pem'));
    return { ...result, replaced: previous !== null };
  } finally {
    rmSync(temporary, { recursive: true, force: true });
  }
}

function messageOf(error: unknown): string {
  return error instanceof Error ? error.message.trim() : String(error);
}

function isMissingCommand(error: unknown): boolean {
  if (!(error instanceof Error) || !('code' in error) || !('syscall' in error)) return false;
  return error.code === 'ENOENT' && String(error.syscall).startsWith('spawn');
}

export interface LanOptions {
  /** 放证书的目录。 */
  readonly directory: string;
  /** 要监听的地址。测试时换掉。 */
  readonly addresses?: () => string[];
  /** openssl 的命令名或路径。测试时换掉。 */
  readonly openssl?: string;
  /** 每隔多少毫秒看一次本机地址有没有变。 */
  readonly interval?: number;
}

export interface LanForwarder {
  /** 第一次监听全部有了结果（成功或失败）。 */
  readonly ready: Promise<void>;
  /** 现在能打开的局域网网址。 */
  urls(): string[];
  close(): void;
}

interface Listener {
  readonly server: Server;
  readonly sockets: Set<Socket>;
  listening: boolean;
}

export interface LanEvents {
  /** 收到要告诉使用者的话。 */
  report(message: string): void;
  /** 地址后来变化、多出新网址时调用。 */
  announce?(url: string): void;
  /** 为局域网来的连接向本机服务开了一条连接时调用，这时 upstream.localPort 已经有值。 */
  connected?(upstream: Socket): void;
}

/**
 * 把局域网地址上 target.port 端口的 https 连接转给 target。
 */
export function forwardFromLan(
  target: { host: string; port: number },
  options: LanOptions,
  events: LanEvents,
): LanForwarder {
  const read = options.addresses ?? (() => privateAddresses(networkInterfaces()));
  const listeners = new Map<string, Listener>();
  // 同一句话只说一次：地址每隔几秒查一遍，失败会一直重复。
  const said = new Set<string>();
  const say = (message: string): void => {
    if (said.has(message)) return;
    said.add(message);
    events.report(message);
  };
  const url = (address: string): string =>
    `https://${address.includes(':') ? `[${address}]` : address}:${target.port}/`;
  let certificate: Certificate | null = null;
  let started = false;
  // 生成证书失败时记下那时的地址，地址没变就不再试，免得每隔几秒跑一次 openssl。
  let failed: string | null = null;

  const stop = (address: string): void => {
    const listener = listeners.get(address);
    if (listener === undefined) return;
    listeners.delete(address);
    listener.server.close();
    for (const socket of listener.sockets) socket.destroy();
  };

  const start = (address: string, { key, cert }: Certificate): Promise<void> => {
    const sockets = new Set<Socket>();
    const server = createServer({ key, cert }, (client) => {
      const upstream = connect(target.port, target.host);
      // 这个回调比下面 pipe 写入的数据先处理，本机服务读到请求时端口已经记下。
      upstream.once('connect', () => events.connected?.(upstream));
      client.on('error', () => upstream.destroy());
      upstream.on('error', () => client.destroy());
      client.on('close', () => upstream.destroy());
      client.pipe(upstream).pipe(client);
    });
    // 记下握手之前的连接，关闭时一起断开。
    server.on('connection', (socket: Socket) => {
      sockets.add(socket);
      socket.on('close', () => sockets.delete(socket));
    });
    const listener: Listener = { server, sockets, listening: false };
    listeners.set(address, listener);
    return new Promise((resolve) => {
      server.on('error', (error: NodeJS.ErrnoException) => {
        say(
          error.code === 'EADDRINUSE'
            ? `局域网访问没开：${address} 的 ${target.port} 端口已被别的程序占用（本机地址不受影响）。` +
                '关掉那个程序后会自动开。'
            : `局域网访问没开：监听 ${address}:${target.port} 失败（${error.message}）。`,
        );
        if (listeners.get(address) === listener) stop(address);
        resolve();
      });
      server.listen(target.port, address, () => {
        listener.listening = true;
        if (started) events.announce?.(url(address));
        resolve();
      });
    });
  };

  const update = (): Promise<unknown> => {
    let addresses: string[];
    try {
      addresses = read();
    } catch (error) {
      say(`局域网访问没开：读不到本机的网卡地址（${messageOf(error)}）。`);
      return Promise.resolve();
    }
    for (const address of listeners.keys()) {
      if (!addresses.includes(address)) stop(address);
    }
    if (addresses.every((address) => listeners.has(address))) return Promise.resolve();
    if (failed === addresses.join()) return Promise.resolve();

    let next: Certificate & { readonly replaced: boolean };
    try {
      next = ensureCertificate(options.directory, addresses, options.openssl);
    } catch (error) {
      failed = addresses.join();
      say(
        isMissingCommand(error)
          ? '局域网访问没开：没找到 openssl，生成不了证书。装上 openssl 并加进 PATH 后重启；本机地址不受影响。'
          : `局域网访问没开：生成证书失败（${messageOf(error)}）。本机地址不受影响。`,
      );
      return Promise.resolve();
    }
    failed = null;
    if (certificate !== null && !certificate.cert.equals(next.cert)) {
      for (const { server } of listeners.values()) server.setSecureContext(next);
    }
    if (next.replaced) {
      events.report('本机地址变了或旧证书不能用了，证书已重新生成，浏览器会再提示一次不受信任。');
    }
    certificate = next;
    return Promise.all(
      addresses.filter((address) => !listeners.has(address)).map((address) => start(address, next)),
    );
  };

  const ready = update().then(() => {
    started = true;
  });
  const timer = setInterval(() => void update(), options.interval ?? 5000);
  timer.unref();

  return {
    ready,
    urls: () => [...listeners].filter(([, { listening }]) => listening).map(([a]) => url(a)),
    close() {
      clearInterval(timer);
      for (const address of listeners.keys()) stop(address);
    },
  };
}

interface ViteServer {
  readonly httpServer: {
    address(): AddressInfo | string | null;
    once(event: 'listening' | 'close', listener: () => void): unknown;
  } | null;
  printUrls(): void;
}

/** 端口连接关掉以后记录再留这么久：局域网那一头可能发完请求立刻断开，本机服务稍后才处理到。 */
const FORGET_AFTER = 5000;

/** fromLan 按本机这一头的端口记着局域网转来的连接。 */
function attach(
  server: ViteServer,
  logger: Logger,
  options: LanOptions,
  fromLan: Map<number, Socket>,
): void {
  const { httpServer } = server;
  if (httpServer === null) return;
  const line = (url: string): string => `  ➜  Network: ${url}`;
  // Vite 启动时会清屏再打印地址列表，在那之前说的话先存着。
  const pending: string[] = [];
  let printed = false;
  const report = (message: string): void => {
    if (printed) logger.warn(`  ${message}`);
    else pending.push(message);
  };
  const flush = (): void => {
    printed = true;
    for (const message of pending.splice(0)) report(message);
  };
  let forwarder: LanForwarder | null = null;
  httpServer.once('listening', () => {
    const address = httpServer.address();
    // 只在 Vite 监听本机回环地址时开。用了 --host 时 Vite 自己已经对外了。
    if (address === null || typeof address === 'string') return;
    if (address.address !== '127.0.0.1' && address.address !== '::1') return;
    forwarder = forwardFromLan({ host: address.address, port: address.port }, options, {
      report,
      announce: (url) => {
        logger.info(line(url));
      },
      connected: (upstream) => {
        const port = upstream.localPort ?? 0;
        fromLan.set(port, upstream);
        upstream.once('close', () => {
          setTimeout(() => {
            // 端口可能已经被新的连接用上，记录换成了它，这时不能删。
            if (fromLan.get(port) === upstream) fromLan.delete(port);
          }, FORGET_AFTER).unref();
        });
      },
    });
    // 改配置或按 r 重启后网址没变时，Vite 不再打印地址列表，存着的话过一会自己说出来。
    void forwarder.ready.then(() => setTimeout(flush, 100));
  });
  httpServer.once('close', () => forwarder?.close());

  const printUrls = server.printUrls.bind(server);
  server.printUrls = () => {
    printUrls();
    void forwarder?.ready.then(() => {
      const urls = forwarder?.urls() ?? [];
      for (const url of urls) logger.info(line(url));
      if (urls.length > 0) {
        logger.info(
          '     局域网地址第一次打开会提示证书不受信任，选“继续访问”。不想开放时设环境变量 PD_LAN=off。',
        );
      }
      flush();
    });
  };
}

/** root 是项目根目录。overrides 给测试用。 */
export function lanAccess(root: string, overrides: Partial<LanOptions> = {}): Plugin {
  const options = { directory: join(root, CERT_DIRECTORY), ...overrides };
  // 测试工具也用 Vite 的服务器，不该因此对局域网开放。
  const enabled = (): boolean => process.env.PD_LAN !== 'off' && process.env.VITEST === undefined;
  return {
    name: 'lan-access',
    configureServer(server) {
      // Vite 配了 https 时，转过去的明文它不认。
      if (!enabled() || server.config.server.https !== undefined) return;
      const fromLan = new Map<number, Socket>();
      // /__open-in-editor 能让这台电脑的编辑器打开任意文件，局域网来的请求一律不给。
      // 按连接的端口认，不按 Host 请求头认（可以伪造）。这里挂的中间件排在 Vite 自带的那个前面。
      server.middlewares.use((request, response, next) => {
        const port = request.socket.remotePort;
        const lan = port === undefined || fromLan.has(port);
        if (lan && /__open-in-editor/i.test(request.url ?? '')) {
          response.statusCode = 403;
          response.end('局域网访问不能打开本机的编辑器。');
          return;
        }
        next();
      });
      attach(server, server.config.logger, options, fromLan);
    },
    configurePreviewServer(server) {
      if (enabled() && server.config.preview.https === undefined) {
        attach(server, server.config.logger, options, new Map());
      }
    },
  };
}
