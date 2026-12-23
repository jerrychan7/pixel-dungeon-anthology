import { expect, it, vi } from 'vitest';
import { Assets } from '@content/Assets';
import { setSoundPlayer } from '@render/sound';
import { music, playSceneMusic, sample, startAudio } from '../audio';
import { playClick } from '../widgets/click';
import { steppedZoom, zoomButtons, zoomOffset } from './settings-state';

it('到上下限时对应的缩放按钮不能点', () => {
  expect(zoomButtons(1, 1, 8)).toEqual({ out: false, in: true });
  expect(zoomButtons(4, 1, 8)).toEqual({ out: true, in: true });
  expect(zoomButtons(8, 1, 8)).toEqual({ out: true, in: false });
});

it('缩放按传入的当前倍数加减，再夹到上下限', () => {
  expect(steppedZoom(4, 1, 1, 8)).toBe(5);
  expect(steppedZoom(8, -1, 1, 6)).toBe(6);
  expect(steppedZoom(1, 1, 3, 8)).toBe(3);
  expect(steppedZoom(2.5, -1, 2, 8)).toBe(2);
});

it('存的缩放是和默认倍数的差，向零截断', () => {
  expect(zoomOffset(6, 4)).toBe(2);
  expect(zoomOffset(2.5, 4)).toBe(-1);
});

it('点击声的音量和速度按部件分', () => {
  const calls: unknown[][] = [];
  setSoundPlayer((...args) => {
    calls.push(args);
  });
  playClick();
  playClick('tab');
  setSoundPlayer(() => {});
  expect(calls).toEqual([
    [Assets.SND_CLICK, 1, 1, 1],
    [Assets.SND_CLICK, 0.7, 0.7, 1.2],
  ]);
});

it('各场景放哪首', () => {
  const play = vi.spyOn(music, 'play').mockImplementation(() => {});
  playSceneMusic('title');
  playSceneMusic('game');
  playSceneMusic('surface');
  expect(play.mock.calls).toEqual([
    ['theme.mp3', true],
    ['game.mp3', true],
    ['surface.mp3', true],
  ]);
  play.mockRestore();
});

it('启动时按设置关掉的声音不放', () => {
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  const page = Object.assign(new EventTarget(), { visibilityState: 'visible' });
  const target = Object.assign(new EventTarget(), {
    requestAnimationFrame: () => 0,
    cancelAnimationFrame: () => {},
  });
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion, eslint-js/no-restricted-syntax -- Node 里没有页面，只用到监听事件的部分。
  const stop = startAudio(target as unknown as Window, page as unknown as Document, {
    music: () => false,
    soundFx: () => false,
  });
  expect([music.isEnabled(), sample.isEnabled()]).toEqual([false, false]);
  stop();
  vi.restoreAllMocks();
});
