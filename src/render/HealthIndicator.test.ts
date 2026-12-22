// 覆盖：[HealthIndicator.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/ui/HealthIndicator.java#HealthIndicator,HEIGHT,target,bg,level,createChildren,update)。

import { afterEach, beforeEach, expect, test } from 'vitest';
import { HealthIndicator, type HealthTarget } from './HealthIndicator';
import { Camera } from './noosa/Camera';
import { Visual } from './noosa/Visual';
import { type RecordedDraw, RecordingRenderer } from './recording-renderer';

beforeEach(() => {
  Camera.main = new Camera(0, 0, 100, 100, 1);
});

afterEach(() => {
  Camera.main = null;
});

interface Char {
  HP: number;
  HT: number;
  alive: boolean;
  isAlive(): boolean;
}

function target(HP: number, HT: number): HealthTarget & { char: Char } {
  const char: Char = {
    HP,
    HT,
    alive: true,
    isAlive() {
      return this.alive;
    },
  };
  return { char, sprite: new Visual(30, 40, 12, 15) };
}

function draws(bar: HealthIndicator): readonly RecordedDraw[] {
  const renderer = new RecordingRenderer();
  renderer.beginFrame(100, 100);
  if (bar.visible) {
    bar.draw(renderer);
  }
  renderer.endFrame();
  return renderer.draws;
}

test('画在精灵上方：红底和精灵一样宽，绿色按生命的比例，不取整', () => {
  const bar = new HealthIndicator();
  bar.target(target(3, 8));
  bar.update();
  expect(draws(bar)).toMatchObject([
    { texture: { source: { color: 0xffcc0000 } }, matrix: [12, 0, 0, 2, 30, 37] },
    { texture: { source: { color: 0xff00cc00 } }, matrix: [4.5, 0, 0, 2, 30, 37] },
  ]);
});

test('没有目标时藏起来', () => {
  const bar = new HealthIndicator();
  expect(bar.target()).toBeNull();
  bar.update();
  expect(bar.visible).toBe(false);
});

test('精灵看不见时藏起来，看得见了再出来', () => {
  const bar = new HealthIndicator();
  const t = target(1, 2);
  bar.target(t);
  t.sprite.visible = false;
  bar.update();
  expect(bar.visible).toBe(false);
  t.sprite.visible = true;
  bar.update();
  expect(bar.visible).toBe(true);
});

test('目标死了只是藏起来，不清掉', () => {
  const bar = new HealthIndicator();
  const t = target(1, 2);
  bar.target(t);
  t.char.alive = false;
  bar.update();
  expect(bar.visible).toBe(false);
  expect(bar.target()).toBe(t);
});

test('设目标时，死的和空的都当成没有目标', () => {
  const bar = new HealthIndicator();
  const dead = target(0, 2);
  dead.char.alive = false;
  bar.target(target(1, 2));
  bar.target(dead);
  expect(bar.target()).toBeNull();
  bar.target(target(1, 2));
  bar.target(null);
  expect(bar.target()).toBeNull();
});
