// window.pdAgent：页面函数。look、act、wiki、run 返回结构化数据，text 下面的同名函数返回短文字。
// WebMCP 工具用的也是这一份。全新编写。

import { RUNNING } from '@agent/tools';
import type { ActOptions, ActResult, Agent, LookResult, RunResult, WikiResult } from '@agent/types';
import type * as Runtime from './runtime';

export interface PageApi {
  /** 参数见 Agent.look，不写时看状态 */
  look(args?: unknown): Promise<LookResult>;
  /** 例如 act({ rev: 3, do: ['explore'] }) */
  act(args: unknown, options?: ActOptions): Promise<ActResult>;
  /** 例如 wiki({ q: 'potions' }) */
  wiki(args?: unknown): Promise<WikiResult>;
  /** 例如 run({ code: 'return (await look()).status' }) */
  run(args: unknown, options?: ActOptions): Promise<RunResult>;
  readonly text: {
    look(args?: unknown): Promise<string>;
    act(args: unknown, options?: ActOptions): Promise<string>;
    wiki(args?: unknown): Promise<string>;
    run(args: unknown, options?: ActOptions): Promise<string>;
  };
}

declare global {
  interface Window {
    pdAgent?: PageApi;
  }
}

/** 一段脚本用的中止信号。暂停、真人操作时中止，reason 是原因的文字。 */
export interface Interrupt {
  readonly signal: AbortSignal;
  /** 脚本结束后不再监视。succeeded 是脚本做完了没有出错、没被打断 */
  release(succeeded: boolean): void;
}

/** 第一次用到时才载入命令执行、造出 Agent */
export interface Opened {
  readonly agent: Pick<Agent, 'look' | 'act'>;
  readonly runtime: typeof Runtime;
}

// wiki 的页面抽取用到时才取。
const wikiSource = () => import('./read-wiki');

export function createPageApi(
  open: () => Promise<Opened>,
  watch: () => Promise<Interrupt>,
): PageApi {
  // 正在执行的脚本数。多出来的会被沙箱自己拒绝。
  let running = 0;

  const look: PageApi['look'] = async (args) => (await open()).agent.look(args);
  const act: PageApi['act'] = async (args, options) => {
    const { agent } = await open();
    if (running === 0) {
      return agent.act(args, options);
    }
    // 借一次参数不对的调用拿到带局面的拒绝结果。
    const refused = await agent.act(undefined);
    return { ...refused, rejected: 'busy', message: RUNNING };
  };
  const wiki: PageApi['wiki'] = async (args) => (await wikiSource()).wiki(args);
  const run: PageApi['run'] = async (args, options) => {
    running += 1;
    let interrupt: Interrupt | null = null;
    let succeeded = false;
    try {
      const { agent, runtime } = await open();
      interrupt = await watch();
      const given = options?.signal;
      const signal =
        given instanceof AbortSignal
          ? AbortSignal.any([interrupt.signal, given])
          : interrupt.signal;
      const result = await runtime.runScript(runtime.agentRunApi(agent, wiki), args, signal);
      succeeded = result.error === null && !signal.aborted;
      // 被打断时把原因写出来。
      return signal.aborted && typeof signal.reason === 'string'
        ? { ...result, error: { message: signal.reason, line: null } }
        : result;
    } finally {
      running -= 1;
      interrupt?.release(succeeded);
    }
  };

  return {
    look,
    act,
    wiki,
    run,
    text: {
      look: async (args) => {
        const result = await look(args);
        return (await open()).runtime.formatLook(result);
      },
      act: async (args, options) => {
        const result = await act(args, options);
        return (await open()).runtime.formatAct(result);
      },
      wiki: async (args) => (await wikiSource()).wikiText(await wiki(args)),
      run: async (args, options) => {
        const result = await run(args, options);
        return (await open()).runtime.formatRun(result);
      },
    },
  };
}

/** 返回撤销的办法。 */
export function installPageApi(api: PageApi): () => void {
  window.pdAgent = api;
  return () => {
    if (window.pdAgent === api) {
      delete window.pdAgent;
    }
  };
}
