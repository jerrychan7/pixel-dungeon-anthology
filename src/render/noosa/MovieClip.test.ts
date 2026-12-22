// 覆盖：[MovieClip.java](/pd.ignore/original/PD-classes/com/watabou/noosa/MovieClip.java#MovieClip,curAnim,curFrame,frameTimer,finished,paused,listener,update,updateAnimation,play,Animation,delay,frames,looped,clone,onComplete)。

import { Game } from '@platform/Game';
import { RectF } from '@shared/RectF';
import { afterEach, expect, test } from 'vitest';
import { SmartTexture } from '../textures/SmartTexture';
import { Animation, MovieClip } from './MovieClip';
import { TextureFilm } from './TextureFilm';

// 8 格，每格 8×8，第 n 格的左边是 n ÷ 8。
const sheet = new SmartTexture(64, 8, { kind: 'image', name: 'sprite.png' });
const film = new TextureFilm(sheet, 8);

afterEach(() => {
  Game.elapsed = 0;
});

class Clip extends MovieClip {
  /** 每次换图记下是第几格。 */
  public readonly shown: number[] = [];

  override frame(rect: RectF): void {
    super.frame(rect);
    // 父类构造时也会调用，那时 shown 还没有建好。
    (this.shown as number[] | undefined)?.push(rect.left * 8);
  }

  get current(): Animation | null {
    return this.curAnim;
  }
}

// 每帧 0.25 秒。
function animation(looped: boolean, ...keys: number[]): Animation {
  return new Animation(4, looped).setFrames(film, ...keys);
}

function step(clip: MovieClip, seconds: number): void {
  Game.elapsed = seconds;
  clip.update();
}

// 记下每次通知，再做 action。
function listen(clip: MovieClip, action: (count: number) => void = () => {}): Animation[] {
  const calls: Animation[] = [];
  clip.listener = {
    onAnimComplete(anim) {
      calls.push(anim);
      action(calls.length);
    },
  };
  return calls;
}

test('Animation 的字段', () => {
  const anim = new Animation(4, true);
  expect([anim.delay, anim.looped]).toEqual([0.25, true]);
  expect(anim.setFrames(film, 2, 0, 99)).toBe(anim);
  expect(anim.frames[0]).toBe(film.get(2));
  expect(anim.frames).toEqual([film.get(2), film.get(0), null]);
});

test('clone 是另一个对象，共用 frames；帧率取整后重新算', () => {
  const anim = animation(true, 1, 2);
  const copy = anim.clone();
  expect(copy).not.toBe(anim);
  expect(copy.frames).toBe(anim.frames);
  expect([copy.delay, copy.looped]).toEqual([0.25, true]);
  expect(animation(false, 1).clone().looped).toBe(false);
  anim.delay = 0.3;
  expect(anim.clone().delay).toBe(1 / 3);
});

test('新建：可以没有贴图；没有动画时更新什么也不做', () => {
  const empty = new Clip();
  expect(() => empty.texture).toThrow('还没有设贴图');
  expect([empty.current, empty.paused, empty.listener]).toEqual([null, false, null]);
  const clip = new Clip(sheet);
  expect(clip.texture).toBe(sheet);
  step(clip, 10);
  expect(clip.shown).toEqual([]);
});

test('play 立刻换成第 0 帧', () => {
  const clip = new Clip(sheet);
  clip.play(animation(true, 3, 4));
  expect(clip.shown).toEqual([3]);
  expect([clip.width, clip.height]).toEqual([8, 8]);
});

test('攒的时间超过一帧才前进，正好相等不前进；剩下的时间留着', () => {
  const clip = new Clip(sheet);
  clip.play(animation(true, 3, 4, 5));
  step(clip, 0.25);
  expect(clip.shown).toEqual([3]);
  step(clip, 0.125);
  expect(clip.shown).toEqual([3, 4]);
  step(clip, 0.125);
  expect(clip.shown).toEqual([3, 4]);
  step(clip, 0.0625);
  expect(clip.shown).toEqual([3, 4, 5]);
});

test('一次更新可以前进好几帧，只换一次图', () => {
  const clip = new Clip(sheet);
  clip.play(animation(true, 3, 4, 5, 6));
  step(clip, 0.625);
  expect(clip.shown).toEqual([3, 5]);
});

test('更新时也照常移动；暂停时只移动，不播动画', () => {
  const clip = new Clip(sheet);
  clip.play(animation(true, 3, 4));
  clip.speed.set(10, 0);
  clip.paused = true;
  step(clip, 0.375);
  expect([clip.x, clip.shown]).toEqual([3.75, [3]]);
  clip.paused = false;
  step(clip, 0.25);
  expect(clip.shown).toEqual([3]);
  step(clip, 0.125);
  expect(clip.shown).toEqual([3, 4]);
});

test('循环的动画回到第 0 帧，每播完一轮通知一次', () => {
  const clip = new Clip(sheet);
  const anim = animation(true, 3, 4);
  const calls = listen(clip);
  clip.play(anim);
  step(clip, 0.375);
  expect(calls).toEqual([]);
  step(clip, 0.25);
  expect(clip.shown).toEqual([3, 4, 3]);
  expect(calls).toHaveLength(1);
  expect(calls[0]).toBe(anim);
  // 再走 4 帧，正好两轮。
  step(clip, 1);
  expect(calls).toHaveLength(3);
  expect(clip.shown).toEqual([3, 4, 3]);
});

test('不循环的动画停在最后一帧，播完以后的更新不再通知', () => {
  const clip = new Clip(sheet);
  const calls = listen(clip);
  clip.play(animation(false, 3, 4));
  step(clip, 0.375);
  step(clip, 0.25);
  expect(clip.shown).toEqual([3, 4]);
  expect(calls).toHaveLength(1);
  step(clip, 10);
  expect(clip.shown).toEqual([3, 4]);
  expect(calls).toHaveLength(1);
});

test('不循环的动画，一次更新里剩下的时间每超过一帧就再通知一次', () => {
  const clip = new Clip(sheet);
  const calls = listen(clip);
  clip.play(animation(false, 3, 4));
  step(clip, 1.125);
  expect(calls).toHaveLength(3);
  expect(clip.shown).toEqual([3, 4]);
});

test('没有监听时也能播完', () => {
  const clip = new Clip(sheet);
  const anim = animation(false, 3, 4);
  clip.play(anim);
  step(clip, 1);
  expect(clip.shown).toEqual([3, 4]);
  // 已经播完，所以再 play 会从头开始。
  clip.play(anim);
  expect(clip.shown).toEqual([3, 4, 3]);
});

test('通知里换了动画：剩下的时间丢掉，停在新动画的第 0 帧', () => {
  const clip = new Clip(sheet);
  const next = animation(true, 6, 7);
  const calls = listen(clip, () => {
    clip.play(next);
  });
  clip.play(animation(false, 3, 4));
  step(clip, 5.125);
  expect(calls).toHaveLength(1);
  expect(clip.current).toBe(next);
  // 帧号从 0 变过又回到 0，不再换图。
  expect(clip.shown).toEqual([3, 6]);
  step(clip, 0.25);
  expect(clip.shown).toEqual([3, 6]);
  step(clip, 0.125);
  expect(clip.shown).toEqual([3, 6, 7]);
});

test('通知里换了动画，更新开始时又不在第 0 帧：换的图是新动画的', () => {
  const clip = new Clip(sheet);
  listen(clip, () => {
    clip.play(animation(true, 6, 7));
  });
  clip.play(animation(false, 3, 4));
  step(clip, 0.375);
  step(clip, 0.25);
  expect(clip.shown).toEqual([3, 4, 6, 6]);
});

test('通知里重放播完的同一个动画：从头开始', () => {
  const clip = new Clip(sheet);
  const anim = animation(false, 3, 4);
  const calls = listen(clip, () => {
    clip.play(anim);
  });
  clip.play(anim);
  step(clip, 5.125);
  expect(calls).toHaveLength(1);
  expect(clip.shown).toEqual([3, 3]);
  step(clip, 0.375);
  expect(clip.shown).toEqual([3, 3, 4]);
});

test('通知里停掉动画：不再换图', () => {
  const clip = new Clip(sheet);
  const calls = listen(clip, () => {
    clip.play(null);
  });
  clip.play(animation(true, 3, 4));
  step(clip, 0.375);
  step(clip, 5);
  expect(calls).toHaveLength(1);
  expect(clip.current).toBe(null);
  expect(clip.shown).toEqual([3, 4]);
  step(clip, 5);
  expect(clip.shown).toEqual([3, 4]);
});

test('通知里拿掉监听：剩下的时间照样走，不再通知', () => {
  const clip = new Clip(sheet);
  const calls = listen(clip, () => {
    clip.listener = null;
  });
  clip.play(animation(true, 3, 4));
  step(clip, 1.375);
  expect(calls).toHaveLength(1);
  expect(clip.shown).toEqual([3, 4]);
});

test('正在播的动画再 play 什么也不做，force 时从头播', () => {
  const clip = new Clip(sheet);
  const anim = animation(false, 3, 4, 5);
  clip.play(anim);
  step(clip, 0.375);
  clip.play(anim);
  expect(clip.shown).toEqual([3, 4]);
  // 攒的 0.125 秒还在。
  step(clip, 0.1875);
  expect(clip.shown).toEqual([3, 4, 5]);
  clip.play(anim, true);
  expect(clip.shown).toEqual([3, 4, 5, 3]);
  // 重新开始以后，之前攒的时间清零了。
  step(clip, 0.25);
  expect(clip.shown).toEqual([3, 4, 5, 3]);
});

test('循环的动画播过一轮以后，再 play 还是什么也不做', () => {
  const clip = new Clip(sheet);
  const anim = animation(true, 3, 4);
  clip.play(anim);
  step(clip, 0.875);
  expect(clip.shown).toEqual([3, 4]);
  clip.play(anim);
  expect(clip.shown).toEqual([3, 4]);
});

test('循环的动画播完一轮也算播完：之后改成不循环，就不再播', () => {
  const clip = new Clip(sheet);
  const anim = animation(true, 3, 4);
  clip.play(anim);
  step(clip, 0.625);
  anim.looped = false;
  step(clip, 0.25);
  expect(clip.shown).toEqual([3]);
  clip.play(anim);
  expect(clip.shown).toEqual([3, 3]);
});

test('内容一样的另一个动画不算同一个', () => {
  const clip = new Clip(sheet);
  const anim = animation(true, 3, 4);
  clip.play(anim);
  clip.play(anim.clone());
  expect(clip.shown).toEqual([3, 3]);
});

test('play(null) 停在当前的图；再放原来的动画从头开始', () => {
  const clip = new Clip(sheet);
  const anim = animation(true, 3, 4);
  clip.play(anim);
  step(clip, 0.375);
  clip.play(null);
  step(clip, 1);
  expect(clip.shown).toEqual([3, 4]);
  clip.play(anim);
  expect(clip.shown).toEqual([3, 4, 3]);
});

test('播放途中改 delay 立刻生效；delay 是 0 时不播', () => {
  const clip = new Clip(sheet);
  const anim = animation(true, 3, 4);
  clip.play(anim);
  anim.delay = 0;
  step(clip, 1);
  expect(clip.shown).toEqual([3]);
  anim.delay = 0.5;
  step(clip, 0.375);
  expect(clip.shown).toEqual([3]);
  step(clip, 0.25);
  expect(clip.shown).toEqual([3, 4]);
});

test('播到切图表里没有的格子时抛错', () => {
  const clip = new Clip(sheet);
  clip.play(animation(true, 3, 99));
  expect(() => {
    step(clip, 0.375);
  }).toThrow('第 1 帧');
  expect(() => {
    clip.play(new Animation(4, true));
  }).toThrow('第 0 帧');
});
