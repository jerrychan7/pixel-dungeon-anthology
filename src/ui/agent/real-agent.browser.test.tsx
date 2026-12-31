// 测试局里用真的命令执行，从 window.pdAgent 走到画面上的地牢。

import { page, userEvent } from 'vitest/browser';
import { afterAll, beforeAll, expect, test, vi } from 'vitest';
import { setViewport } from '../testing/set-viewport';

const WAIT = { timeout: 20_000, interval: 50 };
const original = location.href;

beforeAll(async () => {
  const url = new URL(original);
  url.searchParams.set('webmcp', 'trial');
  url.searchParams.set('seed', '1');
  history.replaceState(history.state, '', url);
  await setViewport({ width: 390, height: 844, density: 2 });
  const root = document.createElement('div');
  root.id = 'app';
  document.body.append(root);
  await import('../main');
}, 120_000);

afterAll(() => {
  history.replaceState(history.state, '', original);
});

async function click(selector: string): Promise<void> {
  const element = await vi.waitFor(async () => {
    const found = document.querySelector<HTMLElement>(selector);
    if (found === null) {
      throw new Error(`页面上没有 ${selector}`);
    }
    return found;
  }, WAIT);
  await userEvent.click(page.elementLocator(element));
}

const api = () => {
  const found = window.pdAgent;
  if (found === undefined) {
    throw new Error('没有 window.pdAgent');
  }
  return found;
};

test('看状态、等三个回合、暂停以后被拒绝', async () => {
  await click('.pd-dashboard-item');
  await click('.pd-start-actions button');
  await vi.waitFor(async () => {
    expect(document.querySelector('dialog[open] .pd-story')).not.toBeNull();
  }, WAIT);
  await vi.waitFor(async () => {
    await userEvent.keyboard('{Escape}');
    expect(document.querySelector('dialog')).toBeNull();
    expect(window.pdAgent).toBeDefined();
  }, WAIT);

  const seen = await api().look();
  if (seen.view !== 'status') {
    throw new Error(`看到的是 ${seen.view}`);
  }
  expect(seen.status).toMatchObject({ depth: 1, hp: 20, maxHp: 20 });
  expect(await api().text.look()).toContain('hp 20/20');

  const waited = await api().act({ rev: seen.status.rev, do: ['wait 3'] });
  expect(waited.rejected).toBeUndefined();
  expect(waited.turns).toBe(3);
  expect(waited.stop).toBeNull();

  await click('.pd-pause');
  const refused = await api().act({ rev: waited.status?.rev, do: ['wait'] });
  expect(refused.rejected).toBe('paused');
  await click('.pd-pause');
  const after = await api().act({ rev: refused.status?.rev, do: ['wait'] });
  expect(after.turns).toBe(1);
});

test('被拒绝的 act 不收玩家开着的窗口，接受了的才收', async () => {
  const seen = await api().look();
  if (seen.view !== 'status') {
    throw new Error(`看到的是 ${seen.view}`);
  }
  const { rev } = seen.status;
  await click('.pd-avatar');
  const open = () => document.querySelector('dialog[open]');
  await vi.waitFor(async () => {
    expect(open()).not.toBeNull();
  }, WAIT);

  for (const args of [{ rev: rev + 1, do: ['wait'] }, { bad: 1 }, { rev, do: ['nonsense'] }]) {
    const refused = await api().act(args);
    expect(refused.rejected).toBeDefined();
    expect(open()).not.toBeNull();
  }

  const done = await api().act({ rev, do: ['wait'] });
  expect(done.turns).toBe(1);
  await vi.waitFor(() => {
    expect(open()).toBeNull();
  }, WAIT);
});
