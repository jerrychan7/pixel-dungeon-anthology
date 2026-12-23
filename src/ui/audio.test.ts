import { describe, expect, it, vi } from 'vitest';
import { Assets } from '@content/Assets';
import { playSound } from '@render/sound';
import { music, playSoundEvent, sample, setSoundEffects, soundNames, startAudio } from './audio';

describe('声音的接线', () => {
  it('声音清单是 Assets 里全部短声音，不含音乐', () => {
    const names = soundNames();
    expect(names).toHaveLength(46);
    expect(names).toContain(Assets.SND_CLICK);
    expect(names).toContain(Assets.SND_MIMIC);
    expect(names.every((name) => name.startsWith('snd_'))).toBe(true);
  });

  it('sound 事件换成 play 的参数，速度是范围时在范围里抽', () => {
    const play = vi.spyOn(sample, 'play').mockReturnValue(true);
    playSoundEvent({ kind: 'sound', name: 'a' });
    playSoundEvent({ kind: 'sound', name: 'b', volume: 0.6, rate: 1.5 });
    playSoundEvent({ kind: 'sound', name: 'c', rate: { min: 0.8, max: 1.25 } });
    expect(play.mock.calls.slice(0, 2)).toEqual([
      ['a', 1, 1, 1],
      ['b', 0.6, 0.6, 1.5],
    ]);
    const rate = Number(play.mock.calls[2]?.[3]);
    expect(rate).toBeGreaterThanOrEqual(0.8);
    expect(rate).toBeLessThanOrEqual(1.25);
    expect(rate).not.toBe(1);
    play.mockRestore();
  });

  it('音效关着时只解码内嵌的点击声，打开时才载入清单', () => {
    const load = vi.spyOn(sample, 'load').mockResolvedValue();
    vi.spyOn(music, 'play').mockImplementation(() => {});
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const page = Object.assign(new EventTarget(), { visibilityState: 'visible' });
    const target = Object.assign(new EventTarget(), {
      requestAnimationFrame: (run: () => void) => {
        run();
        return 0;
      },
      cancelAnimationFrame: () => {},
    });

    // oxlint-disable-next-line typescript/no-unsafe-type-assertion, eslint-js/no-restricted-syntax -- Node 里没有页面，只用到监听事件的部分。
    const stop = startAudio(target as unknown as Window, page as unknown as Document, {
      music: () => true,
      soundFx: () => false,
    });
    expect(load.mock.calls).toEqual([[Assets.SND_CLICK]]);
    setSoundEffects(true);
    expect(sample.isEnabled()).toBe(true);
    expect(load).toHaveBeenLastCalledWith(...soundNames());

    stop();
    vi.restoreAllMocks();
  });

  it('开始时放主题曲、接上画面的出口，画出第一帧后载入清单；停止时撤掉', () => {
    const load = vi.spyOn(sample, 'load').mockResolvedValue();
    const play = vi.spyOn(sample, 'play').mockReturnValue(true);
    const reset = vi.spyOn(sample, 'reset');
    const theme = vi.spyOn(music, 'play').mockImplementation(() => {});
    const mute = vi.spyOn(music, 'mute');
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const page = Object.assign(new EventTarget(), { visibilityState: 'visible' });

    const frames: (() => void)[] = [];
    const target = Object.assign(new EventTarget(), {
      requestAnimationFrame: (run: () => void) => frames.push(run),
      cancelAnimationFrame: () => {},
    });

    // oxlint-disable-next-line typescript/no-unsafe-type-assertion, eslint-js/no-restricted-syntax -- Node 里没有页面，只用到监听事件的部分。
    const stop = startAudio(target as unknown as Window, page as unknown as Document, {
      music: () => true,
      soundFx: () => true,
    });
    expect(load.mock.calls).toEqual([[Assets.SND_CLICK]]);
    frames.shift()?.();
    frames.shift()?.();
    expect(load).toHaveBeenCalledWith(...soundNames());
    expect(theme).toHaveBeenCalledWith(Assets.THEME, true);
    playSound('a', 0.1, 0.2, 1.2);
    expect(play).toHaveBeenLastCalledWith('a', 0.1, 0.2, 1.2);

    stop();
    expect(mute).toHaveBeenCalled();
    expect(reset).toHaveBeenCalled();
    playSound('b');
    expect(play).toHaveBeenCalledTimes(1);
    vi.restoreAllMocks();
  });
});
