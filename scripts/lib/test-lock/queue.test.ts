import { describe, expect, it } from 'vitest';
import { Queue } from './queue.ts';

describe('Queue', () => {
  it('查不出进程还在不在时，一条记录也不删', () => {
    let running: Map<number, string> | undefined;
    const queue = new Queue(':memory:', () => running);
    queue.add({ pid: 123, start: 'x' }, '/a', 'one');
    expect(queue.live()).toHaveLength(1);
    running = new Map();
    expect(queue.live()).toHaveLength(0);
    running = undefined;
    expect(queue.live()).toHaveLength(0);
    queue.close();
  });
});
