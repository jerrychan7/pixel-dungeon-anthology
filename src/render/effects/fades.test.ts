// 覆盖：[Ripple.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Ripple.java#update)、[Wound.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Wound.java#hit,update)、[Lightning.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Lightning.java#update)、[DeathRay.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/DeathRay.java#update)、[IceBlock.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/IceBlock.java#update)、[TorchHalo.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/TorchHalo.java#update,putOut)、[FlameParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/FlameParticle.java#reset,update)。

import { Assets } from '@content/Assets';
import { Game } from '@platform/Game';
import { Group } from '@render/noosa/Group';
import { Image } from '@render/noosa/Image';
import { SmartTexture } from '@render/textures/SmartTexture';
import { TextureCache } from '@render/textures/TextureCache';
import { PointF } from '@shared/PointF';
import { beforeEach, expect, test, vi } from 'vitest';
import { DeathRay } from './DeathRay';
import { IceBlock } from './IceBlock';
import { Lightning } from './Lightning';
import { FlameParticle } from './particles/FlameParticle';
import { Ripple } from './Ripple';
import { TorchHalo } from './TorchHalo';
import { Wound } from './Wound';

vi.mock('@render/scenes/GameScene', () => ({ GameScene: {} }));

beforeEach(() => {
  TextureCache.add(
    Assets.EFFECTS,
    new SmartTexture(32, 32, { kind: 'image', name: Assets.EFFECTS }),
  );
  Game.elapsed = 0;
});

function step(g: { update(): void }, seconds: number): void {
  Game.elapsed = seconds;
  g.update();
}

test('水波 0.5 秒里放大并淡出', () => {
  const ripple = new Ripple();
  ripple.reset(33);
  step(ripple, 0.25);
  expect([ripple.x, ripple.scale.x, ripple.alpha()]).toEqual([16, 0.5, 0.5]);
  step(ripple, 0.25);
  expect(ripple.exists).toBe(false);
});

test('伤口提到层的最前，横向从 2 倍缩小', () => {
  const layer = new Group();
  const wound = layer.add(new Wound());
  wound.kill();
  const other = layer.add(new Group());
  Wound.hit(layer, 0, 45);
  expect([layer.indexOf(other), layer.indexOf(wound), wound.angle]).toEqual([0, 1, 45]);
  step(wound, 0.4);
  expect([wound.scale.x, wound.alpha()]).toEqual([1.5, 0.5]);
});

test('闪电 0.3 秒后移除自己并回调', () => {
  const layer = new Group();
  const done = vi.fn();
  const bolt = layer.add(new Lightning([0, 2], 2, done));
  step(bolt, 0.1);
  expect(done).not.toHaveBeenCalled();
  step(bolt, 0.21);
  expect([done.mock.calls.length, layer.indexOf(bolt)]).toEqual([1, -1]);
});

test('光束长度是两点距离，0.5 秒后移除', () => {
  const layer = new Group();
  const ray = layer.add(new DeathRay(new PointF(0, 0), new PointF(32, 0)));
  expect(ray.scale.x).toBe(2);
  step(ray, 0.25);
  step(ray, 0.3);
  expect(layer.indexOf(ray)).toBe(-1);
});

test('冰块 0.5 秒染到最深', () => {
  const target = new Image(Assets.EFFECTS);
  const ice = new IceBlock(target);
  step(ice, 0.25);
  expect(target.rm).toBeCloseTo(0.7, 5);
  step(ice, 1);
  expect(target.rm).toBeCloseTo(0.4, 5);
});

test('照明光晕 1 秒亮起，putOut 后 1 秒移除', () => {
  const layer = new Group();
  const halo = layer.add(new TorchHalo({ x: 0, y: 0, width: 16, height: 16 }));
  step(halo, 0.5);
  expect(halo.am).toBeCloseTo(0.075, 5);
  step(halo, 0.6);
  expect([halo.am, halo.x]).toEqual([0.15, -56]);
  halo.putOut();
  step(halo, 0.5);
  step(halo, 0.6);
  expect(layer.indexOf(halo)).toBe(-1);
});

test('火焰粒子开头淡入，按剩余时间缩小', () => {
  const p = new FlameParticle();
  p.reset(5, 6);
  step(p, 0.06);
  expect(p.am).toBeCloseTo(0.5, 5);
  step(p, 0.24);
  expect([p.am, p.scale.x]).toEqual([1, expect.closeTo(2, 5)]);
});
