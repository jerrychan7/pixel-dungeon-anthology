// 覆盖：[Emitter.java](/pd.ignore/original/PD-classes/com/watabou/noosa/particles/Emitter.java#Emitter,lightMode:32-32,x,y,width,height,target,interval,quantity,on,autoKill,count,time,factory,pos,burst,pour,start,update,emit:116-130,draw,emit:145-145,lightMode:147-149)。

import { Game } from '@platform/Game';
import { PointF } from '@shared/PointF';
import { afterEach, expect, test, vi } from 'vitest';
import { RecordingRenderer } from '../../recording-renderer';
import type { BlendMode } from '../../Renderer';
import { Gizmo } from '../Gizmo';
import { Visual } from '../Visual';
import { Emitter, EmitterFactory } from './Emitter';

afterEach(() => {
  Game.elapsed = 0;
  vi.restoreAllMocks();
});

class Particle extends Gizmo {
  updates = 0;

  override update(): void {
    this.updates += 1;
  }
}

class Factory extends EmitterFactory {
  readonly calls: { emitter: Emitter; index: number; x: number; y: number }[] = [];
  readonly particles: Particle[] = [];

  override emit(emitter: Emitter, index: number, x: number, y: number): void {
    this.calls.push({ emitter, index, x, y });
    this.particles.push(emitter.add(new Particle()));
  }

  get indexes(): number[] {
    return this.calls.map((call) => call.index);
  }

  get points(): [number, number][] {
    return this.calls.map((call) => [call.x, call.y]);
  }
}

function mockRandom(...values: number[]): void {
  const random = vi.spyOn(Math, 'random').mockReturnValue(0);
  for (const value of values) {
    random.mockReturnValueOnce(value);
  }
}

function step(emitter: Emitter, elapsed: number): void {
  Game.elapsed = elapsed;
  emitter.update();
}

test('新建时没有打开，范围是原点，autoKill 是真', () => {
  const e = new Emitter();
  expect([e.on, e.autoKill]).toEqual([false, true]);
  expect([e.x, e.y, e.width, e.height]).toEqual([0, 0, 0, 0]);
});

test('还没有 start 就打开，发射时抛错', () => {
  const e = new Emitter();
  e.on = true;
  expect(() => {
    step(e, 1);
  }).toThrow(TypeError);
});

test('pos 给坐标或点时宽高是 0，给四个数时设宽高', () => {
  const e = new Emitter();
  e.pos(1, 2, 3, 4);
  expect([e.x, e.y, e.width, e.height]).toEqual([1, 2, 3, 4]);
  e.pos(5, 6);
  expect([e.x, e.y, e.width, e.height]).toEqual([5, 6, 0, 0]);
  e.pos(1, 2, 3, 4);
  e.pos(new PointF(7, 8));
  expect([e.x, e.y, e.width, e.height]).toEqual([7, 8, 0, 0]);
});

test('在矩形里取点，横纵各取一个随机数，先横后纵', () => {
  mockRandom(0, 0.5, 0.25);
  const e = new Emitter();
  const f = new Factory();
  e.pos(100, 200, 10, 20);
  e.burst(f, 1);
  step(e, 1);
  expect(f.points).toEqual([[105, 205]]);
  expect(f.calls[0]?.emitter).toBe(e);
});

test('以物体为范围时，每次读它当时的位置和没有乘缩放的宽高，不动自己的坐标', () => {
  mockRandom(0, 0.5, 0.25, 0.5, 0.25);
  const v = new Visual(10, 20, 4, 8);
  v.scale.set(100);
  const e = new Emitter();
  const f = new Factory();
  e.pos(1, 2, 3, 4);
  e.pos(v);
  expect([e.x, e.y, e.width, e.height]).toEqual([1, 2, 3, 4]);
  e.start(f, 1, 0);
  step(e, 1.5);
  v.x = 50;
  v.height = 16;
  step(e, 1);
  expect(f.points).toEqual([
    [12, 22],
    [52, 24],
  ]);
});

test.each([
  [
    '两个数',
    (e: Emitter) => {
      e.pos(1, 2);
    },
  ],
  [
    '四个数',
    (e: Emitter) => {
      e.pos(1, 2, 0, 0);
    },
  ],
  [
    '点',
    (e: Emitter) => {
      e.pos(new PointF(1, 2));
    },
  ],
])('pos 给坐标时清掉物体：%s', (_name, setPos) => {
  const e = new Emitter();
  const f = new Factory();
  e.pos(new Visual(10, 20, 4, 8));
  setPos(e);
  e.burst(f, 1);
  step(e, 1);
  expect(f.points).toEqual([[1, 2]]);
});

test('burst 在时间走动的第一帧全部发完，编号从 0 开始，然后关掉', () => {
  const e = new Emitter();
  const f = new Factory();
  e.burst(f, 3);
  expect(e.on).toBe(true);
  step(e, 0);
  expect(f.indexes).toEqual([]);
  step(e, 0.001);
  expect(f.indexes).toEqual([0, 1, 2]);
  expect(e.on).toBe(false);
  step(e, 1);
  expect(f.indexes).toEqual([0, 1, 2]);
});

test('pour 一直发，每超过一个间隔发一个，正好相等时不发', () => {
  mockRandom(0);
  const e = new Emitter();
  const f = new Factory();
  e.pour(f, 0.5);
  step(e, 0.5);
  expect(f.indexes).toEqual([]);
  step(e, 0.25);
  expect(f.indexes).toEqual([0]);
  step(e, 2);
  expect(f.indexes).toEqual([0, 1, 2, 3, 4]);
  expect(e.on).toBe(true);
});

test('关着的时间不算进计时器，再打开时接着原来的走', () => {
  mockRandom(0);
  const e = new Emitter();
  const f = new Factory();
  e.autoKill = false;
  e.pour(f, 1);
  step(e, 0.5);
  e.on = false;
  step(e, 10);
  e.on = true;
  step(e, 0.25);
  expect(f.indexes).toEqual([]);
  step(e, 0.5);
  expect(f.indexes).toEqual([0]);
});

test('数量不是整数时 start 和 burst 都抛错，不打开', () => {
  const e = new Emitter();
  const f = new Factory();
  expect(() => {
    e.start(f, 1, 2.5);
  }).toThrow(TypeError);
  expect(() => {
    e.burst(f, Number.NaN);
  }).toThrow(TypeError);
  expect(e.on).toBe(false);
});

test('start 按间隔取一个随机数作为计时器的起点', () => {
  mockRandom(0.75);
  const e = new Emitter();
  const f = new Factory();
  e.start(f, 4, 0);
  expect(Math.random).toHaveBeenCalledTimes(1);
  step(e, 1);
  expect(f.indexes).toEqual([]);
  step(e, 0.5);
  expect(f.indexes).toEqual([0]);
});

test('发满数量就停，多出来的时间不再发；重新 start 从头数', () => {
  mockRandom();
  const e = new Emitter();
  const f = new Factory();
  e.start(f, 1, 2);
  step(e, 1.5);
  expect([f.indexes, e.on]).toEqual([[0], true]);
  step(e, 10);
  expect([f.indexes, e.on]).toEqual([[0, 1], false]);

  const again = new Factory();
  e.start(again, 1, 1);
  step(e, 1);
  expect(again.indexes).toEqual([]);
  step(e, 0.5);
  expect([again.indexes, e.on]).toEqual([[0], false]);
});

test('新粒子当帧就更新一次，以后每帧一次', () => {
  const e = new Emitter();
  const f = new Factory();
  e.burst(f, 1);
  step(e, 1);
  expect(f.particles[0]?.updates).toBe(1);
  step(e, 1);
  expect(f.particles[0]?.updates).toBe(2);
});

test('停了以后，没有活着的粒子时才 kill 自己', () => {
  const e = new Emitter();
  const f = new Factory();
  e.burst(f, 1);
  step(e, 1);
  step(e, 1);
  expect(e.exists).toBe(true);
  f.particles[0]?.kill();
  step(e, 1);
  expect([e.exists, e.alive]).toEqual([false, false]);
});

test('kill 自己的那一帧仍然接着更新子节点', () => {
  // 组的 kill 会连子节点一起，所以在 kill 以后再加一个，看它有没有更新。
  const late = new Particle();
  class Refilled extends Emitter {
    override kill(): void {
      super.kill();
      this.add(late);
    }
  }
  const e = new Refilled();
  step(e, 1);
  expect(e.exists).toBe(false);
  expect(late.updates).toBe(1);
});

test('还开着的时候，没有粒子也不 kill', () => {
  const e = new Emitter();
  e.pour(new Factory(), 100);
  step(e, 0);
  expect(e.exists).toBe(true);
});

test('autoKill 是假时停了也不 kill', () => {
  const e = new Emitter();
  e.autoKill = false;
  step(e, 1);
  expect(e.exists).toBe(true);
});

class LightFactory extends Factory {
  light = true;

  override lightMode(): boolean {
    return this.light;
  }
}

function blendsWhileDrawing(e: Emitter): BlendMode[] {
  const renderer = new RecordingRenderer();
  const blends: BlendMode[] = [];
  const setBlend = vi.spyOn(renderer, 'setBlend');
  const child = e.add(new Gizmo());
  child.draw = (r) => {
    expect(r).toBe(renderer);
    blends.push(setBlend.mock.lastCall?.[0] ?? 'normal');
  };
  renderer.beginFrame(1, 1);
  e.draw(renderer);
  // 没有改回普通混合时，这里抛错。
  renderer.endFrame();
  e.remove(child);
  return blends;
}

test('工厂要加法混合时，子节点都在加法混合里画，画完改回普通混合', () => {
  const e = new Emitter();
  expect(blendsWhileDrawing(e)).toEqual(['normal']);
  const light = new LightFactory();
  e.burst(light, 1);
  // lightMode 只在 start 时读一次。
  light.light = false;
  expect(blendsWhileDrawing(e)).toEqual(['add']);
  // 工厂默认不要加法混合。
  e.burst(new Factory(), 1);
  expect(blendsWhileDrawing(e)).toEqual(['normal']);
});
