// 把四个工具注册给浏览器的 WebMCP 入口。全新编写。
// 注册是整个页面的事，和有没有地牢、有没有建出 Agent 无关：工具被调用时才向 setToolHost
// 交进来的函数要执行的一方。失去焦点、按键、换层都不注销。
// 这个文件由入口直接引用，只带工具定义，执行部分用到时才取。

import { NO_GAME, TOOLS, type ToolDefinition } from '@agent/tools';
import { toolsAllowed } from './allowed';
import type { PageApi } from './page-api';

type ToolName = keyof PageApi['text'];

/** 现在能执行工具的一方；还没接上时返回 null。它可以在这次调用里才建出 Agent。 */
export type ToolHost = () => PageApi | null;

let currentHost: ToolHost | null = null;

/** 返回撤销的办法。后交进来的盖掉先前的。 */
export function setToolHost(host: ToolHost): () => void {
  currentHost = host;
  return () => {
    if (currentHost === host) {
      currentHost = null;
    }
  };
}

function isToolName(name: string): name is ToolName {
  return name === 'look' || name === 'act' || name === 'wiki' || name === 'run';
}

async function call(name: ToolName, args: unknown, signal: unknown): Promise<string> {
  const api = currentHost?.() ?? null;
  if (api === null) {
    // wiki 讲的是通用规则，页面没接上也能查。
    if (name !== 'wiki') {
      return NO_GAME;
    }
    const { wiki, wikiText } = await import('./read-wiki');
    return wikiText(await wiki(args));
  }
  const options = signal instanceof AbortSignal ? { signal } : undefined;
  switch (name) {
    case 'look':
      return api.text.look(args);
    case 'wiki':
      return api.text.wiki(args);
    case 'act':
      return api.text.act(args, options);
    case 'run':
      return api.text.run(args, options);
  }
}

interface ExecuteOptions {
  readonly signal?: unknown;
}

type Execute = (args: unknown, options?: ExecuteOptions) => Promise<string>;

// Chrome 159 的 document.modelContext。
interface ModelContext {
  registerTool(tool: object, options: { signal: AbortSignal }): unknown;
}

// 草案 https://webmachinelearning.github.io/webmcp/ 的 window.toolManager。
interface ToolManager {
  registerTool(tool: object): unknown;
}

type Register = (tool: ToolDefinition, execute: Execute, signal: AbortSignal) => unknown;

/** 浏览器的入口只在这里取。两种都没有时返回 null。 */
function entry(): Register | null {
  if (!window.isSecureContext || window !== window.top) {
    return null;
  }
  const { toolManager } = window as Window & { toolManager?: ToolManager };
  if (typeof toolManager?.registerTool === 'function') {
    return ({ name, description, inputSchema, readOnlyHint }, execute, signal) =>
      toolManager.registerTool({
        name,
        naturalLanguageProperties: {
          description,
          inputSchema,
          annotations: {
            effectHint: readOnlyHint ? 'none' : 'modifies',
            outputTrustHint: 'untrusted',
          },
        },
        execute,
        signal,
      });
  }
  const { modelContext } = document as Document & { modelContext?: ModelContext };
  if (typeof modelContext?.registerTool === 'function') {
    return ({ name, description, inputSchema, readOnlyHint }, execute, signal) =>
      modelContext.registerTool(
        {
          name,
          description,
          inputSchema,
          annotations: { readOnlyHint, untrustedContentHint: true },
          execute,
        },
        { signal },
      );
  }
  return null;
}

let stop: (() => void) | null = null;
// 上一批注册还没返回时不注册下一批，免得同名的两次注册交错。
let registering: Promise<unknown> = Promise.resolve();

async function registerAll(register: Register, signal: AbortSignal): Promise<void> {
  // 写成函数：等待注册的时候信号可能被中止，类型检查不知道这一点。
  const revoked = (): boolean => signal.aborted;
  for (const tool of TOOLS) {
    const { name } = tool;
    if (revoked() || !isToolName(name) || name === 'run') {
      continue;
    }
    await registerOne(register, tool, name, signal);
  }
  // run 要等沙箱载入。不让这次注册等它：沙箱一直载入不了时，别的工具以后还要能重新注册。
  void registerRun(register, signal);
}

async function registerOne(
  register: Register,
  tool: ToolDefinition,
  name: ToolName,
  signal: AbortSignal,
): Promise<void> {
  try {
    await register(tool, (args, options) => call(name, args, options?.signal), signal);
  } catch (error) {
    // 注册被撤销时浏览器会让它失败，那不算错。
    if (!signal.aborted) {
      console.error(error);
    }
  }
}

// 载入中途被扔掉时最多换几个。
const SANDBOX_TRIES = 5;

// 沙箱要在工具被调用以前载入好，见 prepareSandbox。
async function registerRun(register: Register, signal: AbortSignal): Promise<void> {
  const tool = TOOLS.find((one) => one.name === 'run');
  const { prepareSandbox } = await import('./sandbox');
  // 写成函数：等待的时候信号可能被中止，类型检查不知道这一点。
  const revoked = (): boolean => signal.aborted;
  for (let tries = 0; tool !== undefined && tries < SANDBOX_TRIES; tries += 1) {
    if (revoked()) {
      return;
    }
    try {
      await prepareSandbox();
    } catch {
      continue;
    }
    // 等的时候可能已经注销。
    await (revoked() ? undefined : registerOne(register, tool, 'run', signal));
    return;
  }
}

/**
 * 注册工具，返回注销的办法。已经注册着时不重复注册，返回同一个注销办法；注销以后可以再注册。
 * 不允许用或者浏览器没有 WebMCP 时什么也不做。页面离开时注销，从后退缓存回来时重新注册。
 */
export function registerTools(): () => void {
  if (stop !== null) {
    return stop;
  }
  const register = toolsAllowed() ? entry() : null;
  if (register === null) {
    return () => {};
  }
  let access = new AbortController();
  const add = (): void => {
    const { signal } = access;
    registering = registering.then(() => registerAll(register, signal));
  };
  const hide = (): void => {
    access.abort();
  };
  const show = (): void => {
    if (access.signal.aborted) {
      access = new AbortController();
      add();
    }
  };
  window.addEventListener('pagehide', hide);
  window.addEventListener('pageshow', show);
  const remove = (): void => {
    if (stop === remove) {
      stop = null;
      window.removeEventListener('pagehide', hide);
      window.removeEventListener('pageshow', show);
      access.abort();
    }
  };
  stop = remove;
  add();
  return remove;
}
