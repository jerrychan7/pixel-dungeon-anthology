import { afterEach, expect, test, vi } from 'vitest';
import type { ActResult, Agent, LookResult } from '@agent/types';
import { createPageApi, installPageApi, type Interrupt } from './page-api';

vi.mock('@agent', () => ({
  formatRun: () => 'run',
  formatLook: (result: LookResult) => `look ${result.view}`,
  formatAct: (result: ActResult) => `steps ${result.steps}`,
}));

afterEach(() => {
  vi.unstubAllGlobals();
});

const looked: LookResult = { view: 'error', message: 'x' };
// oxlint-disable-next-line typescript/consistent-type-assertions, typescript/no-unsafe-type-assertion -- 只用到 steps
const acted = { steps: 3 } as ActResult;

function fakeAgent() {
  return {
    look: vi.fn<Agent['look']>(() => looked),
    act: vi.fn<Agent['act']>(() => Promise.resolve(acted)),
    notify: () => {},
    ask: () => {},
    withdraw: () => {},
    frame: () => {},
    dispose: () => {},
  };
}

const watch = (): Promise<Interrupt> =>
  Promise.resolve({ signal: new AbortController().signal, release: () => {} });

const opened = (agent: ReturnType<typeof fakeAgent>) => async () => ({
  agent,
  runtime: await import('./runtime'),
});

test('window.pdAgent 返回数据，text 返回短文字；没有解除暂停的办法', async () => {
  const window: { pdAgent?: Window['pdAgent'] } = {};
  vi.stubGlobal('window', window);
  const agent = fakeAgent();
  const remove = installPageApi(createPageApi(opened(agent), watch));
  const api = window.pdAgent;
  if (api === undefined) {
    throw new Error('没有挂上');
  }

  await expect(api.look({ view: 'bag' })).resolves.toBe(looked);
  expect(agent.look).toHaveBeenCalledWith({ view: 'bag' });
  const { signal } = new AbortController();
  await expect(api.act({ rev: 1, do: ['rest'] }, { signal })).resolves.toBe(acted);
  expect(agent.act).toHaveBeenLastCalledWith({ rev: 1, do: ['rest'] }, { signal });
  await expect(api.text.look()).resolves.toBe('look error');
  await expect(api.text.act({ rev: 2, do: ['wait'] })).resolves.toBe('steps 3');
  expect(Object.keys(api).toSorted((a, b) => a.localeCompare(b))).toEqual([
    'act',
    'look',
    'run',
    'text',
    'wiki',
  ]);

  remove();
  expect('pdAgent' in window).toBe(false);
});

test('撤销时不删掉后来挂上的那一份', () => {
  const window: { pdAgent?: Window['pdAgent'] } = {};
  vi.stubGlobal('window', window);
  const first = installPageApi(createPageApi(opened(fakeAgent()), watch));
  installPageApi(createPageApi(opened(fakeAgent()), watch));
  const second = window.pdAgent;
  first();
  expect(window.pdAgent).toBe(second);
});

test('脚本执行中 act 返回 busy；打断时脚本结束并写出原因', async () => {
  const agent = fakeAgent();
  const controller = new AbortController();
  const release = vi.fn<() => void>();
  const api = createPageApi(opened(agent), () =>
    Promise.resolve({ signal: controller.signal, release }),
  );
  // 脚本在沙箱里，node 里没有沙箱：开始前就打断，runScript 不会去建它。
  controller.abort('paused');
  const running = api.run({ code: 'return 1' });
  await expect(api.act({ rev: 1, do: ['rest'] })).resolves.toMatchObject({ rejected: 'busy' });
  await expect(running).resolves.toMatchObject({ error: { message: 'paused' }, commands: 0 });
  expect(release).toHaveBeenCalledOnce();
});
