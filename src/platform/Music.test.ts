// 覆盖：[Music.java](/pd.ignore/original/PD-classes/com/watabou/noosa/audio/Music.java#player,lastPlayed,lastLooping,enabled,play,mute,onPrepared,onError,stop,volume,isPlaying,enable,isEnabled)。

import { afterEach, describe, expect, it, vi } from 'vitest';
import { Music } from './Music';
import { FakeOutput } from './testing-audio';

// 等载入完成的回调跑完。
const settle = () => new Promise((resolve) => setTimeout(resolve));

function create() {
  const output = new FakeOutput();
  return { output, music: new Music(output) };
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Music', () => {
  it('准备好以后按要不要循环来放；同一首正在放时不重来', async () => {
    const { output, music } = create();
    music.play('a', true);
    expect(music.isPlaying()).toBe(false);
    await settle();
    expect(music.isPlaying()).toBe(true);
    expect(output.voices[0]?.options).toMatchObject({ loop: true, left: 1, right: 1, rate: 1 });
    music.play('a', true);
    await settle();
    expect(output.voices).toHaveLength(1);
    music.play('b', false);
    await settle();
    expect(output.voices[0]?.stopped).toBe(true);
    expect(output.voices[1]).toMatchObject({ data: 'b', options: { loop: false } });
  });

  it('准备的时候换了曲子，旧的不放出来', async () => {
    const { output, music } = create();
    music.play('a', true);
    music.play('b', true);
    await settle();
    expect(output.voices.map((v) => v.data)).toEqual(['b']);
  });

  it('不循环的放完以后，再要同一首会重新放', async () => {
    const { output, music } = create();
    music.play('a', false);
    await settle();
    output.voices[0]?.end();
    expect(music.isPlaying()).toBe(false);
    music.play('a', false);
    await settle();
    expect(output.voices).toHaveLength(2);
  });

  it('音量只改这一首，准备中改的也算数', async () => {
    const { output, music } = create();
    music.volume(0.1);
    music.play('a', true);
    music.volume(0.4);
    await settle();
    expect(output.voices[0]?.volume).toBe(0.4);
    music.volume(-1);
    expect(output.voices[0]?.volume).toBe(0);
    music.volume(5);
    expect(output.voices[0]?.volume).toBe(1);
    music.volume(0.2);
    music.play('b', true);
    await settle();
    expect(output.voices[1]?.volume).toBe(1);
  });

  it('关掉时停下并记着要放的，打开时接着放记着的那首', async () => {
    const { output, music } = create();
    music.play('a', true);
    await settle();
    music.enable(false);
    expect(music.isEnabled()).toBe(false);
    expect(output.voices[0]?.stopped).toBe(true);
    music.play('b', false);
    await settle();
    expect(output.voices).toHaveLength(1);
    music.enable(true);
    await settle();
    expect(output.voices[1]).toMatchObject({ data: 'b', options: { loop: false } });
    // 已经在放时再打开一次不重来。
    music.enable(true);
    await settle();
    expect(output.voices).toHaveLength(2);
  });

  it('准备中关掉，准备好以后不放；再打开时放记着的那首', async () => {
    const { output, music } = create();
    music.play('a', true);
    music.enable(false);
    await settle();
    expect(output.voices).toHaveLength(0);
    music.enable(true);
    await settle();
    expect(output.voices.map((v) => v.data)).toEqual(['a']);
  });

  it('准备中再要同一首或再打开一次，不重新载入，音量回到满的', async () => {
    const { output, music } = create();
    music.play('a', true);
    music.volume(0.4);
    music.play('a', true);
    music.enable(true);
    await settle();
    expect(output.loads).toEqual(['a']);
    expect(output.voices.map((v) => v.volume)).toEqual([1]);
  });

  it('mute 忘掉记着的曲子', async () => {
    const { output, music } = create();
    music.play('a', true);
    await settle();
    music.mute();
    expect(output.voices[0]?.stopped).toBe(true);
    music.enable(true);
    await settle();
    expect(output.voices).toHaveLength(1);
  });

  it('载入失败只留警告，之后可以重试', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { output, music } = create();
    output.failing.add('a');
    music.play('a', true);
    await settle();
    expect(warn).toHaveBeenCalledTimes(1);
    expect(music.isPlaying()).toBe(false);
    music.play('a', true);
    await settle();
    expect(warn).toHaveBeenCalledTimes(1);
    output.failing.clear();
    music.play('a', true);
    await settle();
    expect(music.isPlaying()).toBe(true);
  });
});
