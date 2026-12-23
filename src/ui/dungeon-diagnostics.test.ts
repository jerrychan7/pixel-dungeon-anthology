import { expect, test, vi } from 'vitest';
import { createDiagnostics } from './dungeon-diagnostics';

test('记下场景、层数、最近十个事件的种类和调用栈', () => {
  const log = vi.spyOn(console, 'error').mockImplementation(() => {});
  const diagnostics = createDiagnostics('new', () => ({ halted: false, leaving: 'descend' }));
  diagnostics.scene = 'DungeonScene';
  diagnostics.depth = 3;
  for (let i = 0; i < 12; i += 1) {
    diagnostics.record({ kind: 'sound', name: `name-${i}` });
  }
  diagnostics.record({ kind: 'leave', to: 'ascend' });

  diagnostics.report('游戏帧', new Error('boom'));

  const message = String(log.mock.calls[0]?.[0]);
  const stack = String(log.mock.calls[0]?.[1]);
  expect(message).toContain('游戏帧');
  expect(message).toContain('"depth":3');
  expect(message).toContain('"leave:ascend"');
  expect(message.match(/"sound"/g)).toHaveLength(9);
  expect(message).not.toContain('name-');
  expect(stack).toContain('boom');
  log.mockRestore();
});
