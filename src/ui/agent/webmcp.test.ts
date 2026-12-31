import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import type { PageApi } from './page-api';

const allowed = vi.hoisted(() => ({ value: true }));
vi.mock('./allowed', () => ({ toolsAllowed: () => allowed.value }));

interface Registered {
  name: string;
  signal: AbortSignal;
  execute: (args: unknown, options?: { signal?: AbortSignal }) => Promise<string>;
  tool: Record<string, unknown>;
}

let registered: Registered[];
let page: EventTarget & { isSecureContext: boolean; top: unknown; toolManager?: unknown };
let doc: { modelContext?: unknown };

/** 还挂着的工具名 */
const live = (): string[] => registered.filter((one) => !one.signal.aborted).map((one) => one.name);

const settle = () => new Promise((resolve) => setTimeout(resolve, 50));

const chrome = () => ({
  registerTool: (tool: Registered, options: { signal: AbortSignal }) => {
    registered.push({ ...tool, signal: options.signal, tool: { ...tool } });
  },
});

const draft = () => ({
  registerTool: (tool: Registered) => {
    registered.push({ ...tool, tool: { ...tool } });
  },
});

beforeEach(() => {
  vi.resetModules();
  allowed.value = true;
  sandbox.prepare = () => Promise.resolve();
  registered = [];
  const target: typeof page = Object.assign(new EventTarget(), {
    isSecureContext: true,
    top: null,
  });
  page = target;
  page.top = page;
  doc = {};
  vi.stubGlobal('window', page);
  vi.stubGlobal('document', doc);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

const sandbox = vi.hoisted(() => ({ prepare: (): Promise<void> => Promise.resolve() }));
vi.mock('./sandbox', () => ({ prepareSandbox: () => sandbox.prepare() }));

const load = () => import('./webmcp');

function fakeApi() {
  const text = {
    look: vi.fn<PageApi['text']['look']>(() => Promise.resolve('looked')),
    act: vi.fn<PageApi['text']['act']>(() => Promise.resolve('acted')),
    wiki: vi.fn<PageApi['text']['wiki']>(() => Promise.resolve('wiki')),
    run: vi.fn<PageApi['text']['run']>(() => Promise.resolve('ran')),
  };
  const api: PageApi = {
    look: vi.fn<PageApi['look']>(),
    act: vi.fn<PageApi['act']>(),
    wiki: vi.fn<PageApi['wiki']>(),
    run: vi.fn<PageApi['run']>(),
    text,
  };
  return { api, text };
}

test('Chrome 159 的 document.modelContext：没建出 Agent 也注册，调用时才取执行方', async () => {
  doc.modelContext = chrome();
  const { registerTools, setToolHost } = await load();
  registerTools();
  await settle();
  expect(live()).toEqual(['look', 'act', 'wiki', 'run']);
  expect(registered.map((one) => one.tool['annotations'])).toMatchObject([
    { readOnlyHint: true },
    { readOnlyHint: false },
    { readOnlyHint: true },
    { readOnlyHint: false },
  ]);
  const [look, act] = registered;
  await expect(look?.execute({})).resolves.toContain('not ready');

  const { api, text } = fakeApi();
  const create = vi.fn<() => PageApi>(() => api);
  const clear = setToolHost(create);
  expect(create).not.toHaveBeenCalled();
  await expect(look?.execute({ view: 'bag' })).resolves.toBe('looked');
  const { signal } = new AbortController();
  await expect(act?.execute({ rev: 1 }, { signal })).resolves.toBe('acted');
  expect(text.act).toHaveBeenCalledWith({ rev: 1 }, { signal });
  clear();
  await expect(act?.execute({})).resolves.toContain('not ready');
  expect(live()).toHaveLength(4);
});

test('草案的 window.toolManager 优先', async () => {
  page.toolManager = draft();
  doc.modelContext = chrome();
  const { registerTools } = await load();
  registerTools();
  await settle();
  expect(live()).toEqual(['look', 'act', 'wiki', 'run']);
  expect(registered[0]?.tool['naturalLanguageProperties']).toMatchObject({
    annotations: { effectHint: 'none' },
  });
});

test('注销和注册可以反复；离开页面注销，回来再注册', async () => {
  doc.modelContext = chrome();
  const { registerTools } = await load();
  const stop = registerTools();
  expect(registerTools()).toBe(stop);
  await settle();
  stop();
  expect(live()).toEqual([]);
  const again = registerTools();
  await settle();
  expect(live()).toHaveLength(4);
  page.dispatchEvent(new Event('blur'));
  expect(live()).toHaveLength(4);
  page.dispatchEvent(new Event('pagehide'));
  expect(live()).toEqual([]);
  page.dispatchEvent(new Event('pageshow'));
  await settle();
  expect(live()).toHaveLength(4);
  again();
  page.dispatchEvent(new Event('pageshow'));
  await settle();
  expect(live()).toEqual([]);
});

test('不允许用或者没有入口时什么也不做', async () => {
  const { registerTools } = await load();
  registerTools()();
  doc.modelContext = chrome();
  allowed.value = false;
  registerTools();
  await settle();
  expect(registered).toEqual([]);
});

test('沙箱一直没载入完时另外三个照常注册，注销以后还能再注册', async () => {
  doc.modelContext = chrome();
  sandbox.prepare = () => new Promise(() => {});
  const { registerTools } = await load();
  const stop = registerTools();
  await settle();
  expect(live()).toEqual(['look', 'act', 'wiki']);
  stop();
  sandbox.prepare = () => Promise.resolve();
  registerTools();
  await settle();
  expect(live()).toEqual(['look', 'act', 'wiki', 'run']);
});

test('沙箱载入中途被扔掉时换一个，run 照样注册', async () => {
  doc.modelContext = chrome();
  const prepare = vi.fn<() => Promise<void>>(() => Promise.resolve());
  prepare.mockRejectedValueOnce(new Error('sandbox discarded'));
  sandbox.prepare = prepare;
  const { registerTools } = await load();
  registerTools();
  await settle();
  expect(live()).toEqual(['look', 'act', 'wiki', 'run']);
  expect(prepare).toHaveBeenCalledTimes(2);
});
