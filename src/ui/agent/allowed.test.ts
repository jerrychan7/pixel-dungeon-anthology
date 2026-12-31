import { beforeEach, expect, test, vi } from 'vitest';

const stored = vi.hoisted(() => ({ agent: true }));
vi.mock('../app-settings', () => ({
  appSettings: {
    agent: () => stored.agent,
    setAgent: (next: boolean) => {
      stored.agent = next;
    },
  },
}));

beforeEach(() => {
  stored.agent = true;
  vi.resetModules();
});

test('别的标签页改了开关：变了才告诉监听者，没变不重复告诉', async () => {
  const { onToolsAllowed, syncToolsAllowed } = await import('./allowed');
  const heard: boolean[] = [];
  onToolsAllowed((allowed) => heard.push(allowed));
  syncToolsAllowed();
  expect(heard).toEqual([]);
  stored.agent = false;
  syncToolsAllowed();
  syncToolsAllowed();
  stored.agent = true;
  syncToolsAllowed();
  expect(heard).toEqual([false, true]);
});
