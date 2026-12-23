// 覆盖：[Sample.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Sample.java#MAX_STREAMS,ids,enabled,reset,load,loadNext,play,enable,isEnabled)。

import { afterEach, describe, expect, it, vi } from 'vitest';
import { MAX_STREAMS, Sample } from './Sample';
import { FakeOutput } from './testing-audio';

async function loaded(...names: string[]) {
  const output = new FakeOutput();
  const sample = new Sample(output);
  await sample.load(...names);
  return { output, sample };
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Sample', () => {
  it('放载过的声音，音量和速度超出范围时按边界放', async () => {
    const { output, sample } = await loaded('a');
    sample.play('a');
    sample.play('a', 0.3);
    sample.play('a', 0.2, 0.4, 1.5);
    sample.play('a', 2, -1, 3);
    sample.play('a', 1, 1, 0.1);
    expect(output.voices.map((v) => [v.options.left, v.options.right, v.options.rate])).toEqual([
      [1, 1, 1],
      [0.3, 0.3, 1],
      [0.2, 0.4, 1.5],
      [1, 0, 2],
      [1, 1, 0.5],
    ]);
    expect(output.voices.every((v) => !v.options.loop)).toBe(true);
  });

  it('没载过、正在载、关掉、听不到时不放', async () => {
    const output = new FakeOutput();
    const sample = new Sample(output);
    sample.play('a');
    const loading = sample.load('a');
    sample.play('a');
    await loading;
    sample.enable(false);
    expect(sample.isEnabled()).toBe(false);
    sample.play('a');
    sample.enable(true);
    output.canHear = false;
    sample.play('a');
    expect(output.voices).toHaveLength(0);
    output.canHear = true;
    sample.play('a');
    expect(output.voices).toHaveLength(1);
  });

  it('同时最多放 8 个，多了停最早的，放完的不占位置', async () => {
    const { output, sample } = await loaded('a');
    for (let i = 0; i < MAX_STREAMS; i++) {
      sample.play('a');
    }
    expect(MAX_STREAMS).toBe(8);
    expect(output.voices.filter((v) => v.stopped)).toHaveLength(0);
    sample.play('a');
    expect(output.voices.map((v) => v.stopped).indexOf(true)).toBe(0);
    output.voices[3]?.end();
    sample.play('a');
    expect(output.voices.filter((v) => v.stopped)).toHaveLength(1);
    sample.play('a');
    expect(output.voices[1]?.stopped).toBe(true);
  });

  it('同一个文件只取一次；失败时不抛错，下次重新取', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const output = new FakeOutput();
    output.failing.add('bad');
    const sample = new Sample(output);
    await sample.load('a', 'a', 'bad');
    await sample.load('a');
    expect(output.loads).toEqual(['a', 'bad']);
    expect(warn).toHaveBeenCalledTimes(1);
    sample.play('bad');
    expect(output.voices).toHaveLength(0);
    output.failing.clear();
    await sample.load('bad');
    sample.play('bad');
    expect(output.voices).toHaveLength(1);
  });

  it('一次载入里失败多个只警告一次，写明哪几个', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    warn.mockClear();
    const output = new FakeOutput();
    output.failing.add('b').add('c');
    await new Sample(output).load('a', 'b', 'c');
    expect(warn).toHaveBeenCalledOnce();
    expect(warn.mock.calls[0]?.[0]).toContain('b、c');
  });

  it('reset 停掉正在放的，丢掉载过的', async () => {
    const { output, sample } = await loaded('a');
    sample.play('a');
    sample.reset();
    expect(output.voices[0]?.stopped).toBe(true);
    sample.play('a');
    expect(output.voices).toHaveLength(1);
    await sample.load('a');
    expect(output.loads).toEqual(['a', 'a']);
  });
});
