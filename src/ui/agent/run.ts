// run 工具：在沙箱里执行一段 JS，里面只能调 look、act、wiki，见方案第 3 节。全新编写。

import type {
  ActOptions,
  ActResult,
  Agent,
  LookResult,
  RunResult,
  Status,
  WikiResult,
} from '@agent/types';

import { runCode } from './sandbox';

export interface RunApi {
  look(args?: unknown): LookResult;
  // options.signal 中止表示整段脚本已经结束，正在执行的这次调用要停下。
  act(commands: readonly string[], options?: ActOptions): Promise<ActResult>;
  wiki(args?: unknown): Promise<WikiResult>;
}

function isCommands(value: unknown): value is readonly string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function codeOf(args: unknown): string | null {
  const code: unknown =
    typeof args === 'object' && args !== null ? Reflect.get(args, 'code') : null;
  return typeof code === 'string' ? code : null;
}

function currentStatus(api: Pick<RunApi, 'look'>): Status | null {
  try {
    const result = api.look({ view: 'status' });
    return result.view === 'status' ? result.status : null;
  } catch {
    // 标题页没有英雄，拿不到状态。
    return null;
  }
}

// 标题页和选职业页上没有状态，rev 在页面信息里。
function currentRev(api: Pick<RunApi, 'look'>): number {
  const result = api.look({ view: 'status' });
  if (result.view === 'menu') {
    return result.rev;
  }
  return result.view === 'status' ? result.status.rev : 0;
}

// 把 Agent 接成脚本能用的样子：rev 由这里接续。开头取一次，之后用每次 act 返回的；
// 中间别人改了局面时，下一次 act 按 stale 拒绝。
export function agentRunApi(agent: Pick<Agent, 'look' | 'act'>, wiki: RunApi['wiki']): RunApi {
  let rev: number | null = null;
  return {
    look: (args) => agent.look(args),
    act: async (commands, options) => {
      rev ??= currentRev(agent);
      const result = await agent.act({ rev, do: commands }, options);
      rev = result.status?.rev ?? result.menu?.rev ?? rev;
      return result;
    },
    wiki,
  };
}

// 这次 act 开始执行了几条命令。
function executed(result: ActResult, submitted: number): number {
  const { rejected, stop, steps, turns } = result;
  if (rejected !== undefined) {
    return 0;
  }
  if (stop === null) {
    return submitted;
  }
  const beforeStart =
    (stop.reason === 'hidden' || stop.reason === 'aborted') &&
    stop.command === 0 &&
    steps === 0 &&
    turns === 0;
  return beforeStart ? 0 : stop.command + 1;
}

/** signal 中止时（暂停、真人操作）立刻终止整段。参数没有校验过。 */
export async function runScript(
  api: RunApi,
  args: unknown,
  signal: AbortSignal,
): Promise<RunResult> {
  const code = codeOf(args);
  if (code === null) {
    return {
      value: null,
      console: [],
      error: { message: new TypeError('code must be a string').message, line: null },
      commands: 0,
      status: currentStatus(api),
    };
  }
  let commands = 0;
  const result = await runCode(
    code,
    {
      look: (input) => api.look(input),
      act: async (input, ended) => {
        // runCode 已经查过，这里只是让类型对得上。
        if (!isCommands(input)) {
          throw new TypeError('act: commands must be an array of strings');
        }
        const acted = await api.act(input, { signal: ended });
        commands += executed(acted, input.length);
        return acted;
      },
      wiki: (input) => api.wiki(input),
    },
    { signal },
  );
  const { error } = result;
  return {
    value: result.value,
    console: result.console,
    error: error === null ? null : { message: error.message, line: error.line },
    commands,
    status: currentStatus(api),
  };
}
