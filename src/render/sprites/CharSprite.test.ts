// 覆盖：[CharSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/CharSprite.java#link,move,interruptMotion,attack,zap,turnTo,jump,die,update,flash,add,remove,kill,onComplete)、[MobSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MobSprite.java#update,onComplete,fall)。
// 1.9.2a 的改动见 [ScrollOfMirrorImage.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/items/scrolls/ScrollOfMirrorImage.java#Effect,update)。期望值按官方安装包。

import { Assets } from '@content/Assets';
import { writableGrid } from '@logic/levels/LevelGrid';
import { Game } from '@platform/Game';
import { SleepIcon } from '@render/effects/EmoIcon';
import { Group } from '@render/noosa/Group';
import { Animation } from '@render/noosa/MovieClip';
import { Emitter } from '@render/noosa/particles/Emitter';
import { TextureFilm } from '@render/noosa/TextureFilm';
import { SmartTexture } from '@render/textures/SmartTexture';
import { TextureCache } from '@render/textures/TextureCache';
import { beforeEach, expect, test, vi } from 'vitest';
import type { ViewChar } from './CharSprite';
import { MobSprite } from './MobSprite';

const scene = vi.hoisted(() => ({
  finish: vi.fn<(wait: number) => void>(),
  emitter: vi.fn(),
  ripple: vi.fn<(cell: number) => void>(),
  effect: vi.fn(),
  addEmoIcon: vi.fn<(icon: object) => void>(),
}));
vi.mock('@render/scenes/GameScene', () => ({ GameScene: scene }));

const finished = scene.finish;

beforeEach(() => {
  vi.clearAllMocks();
  scene.emitter.mockImplementation(() => new Emitter());
  for (const name of ['mob', Assets.ICONS]) {
    TextureCache.add(name, new SmartTexture(128, 128, { kind: 'image', name }));
  }
  Game.elapsed = 0;
});

class TestSprite extends MobSprite {
  constructor() {
    super();
    this.setTexture('mob');
    const film = new TextureFilm(this.texture, 16, 16);
    this.idleAnim = new Animation(1, true).setFrames(film, 0);
    this.runAnim = new Animation(10, true).setFrames(film, 1);
    this.attackAnim = new Animation(10, false).setFrames(film, 2, 3);
    this.zapAnim = this.attackAnim.clone();
    this.dieAnim = new Animation(10, false).setFrames(film, 4);
    this.idle();
  }

  take(): number | null {
    return this.takeActWait();
  }

  get animation(): Animation | null {
    return this.curAnim;
  }

  get attacking(): boolean {
    return this.curAnim === this.attackAnim;
  }
}

function char(extra: Partial<ViewChar> = {}): ViewChar {
  return { pos: 33, HT: 10, flying: false, spriteStates: () => [], ...extra };
}

function setup(ch = char()): { layer: Group; sprite: TestSprite; run: (seconds: number) => void } {
  const layer = new Group();
  const sprite = layer.add(new TestSprite());
  sprite.link(ch);
  const run = (seconds: number): void => {
    Game.elapsed = seconds;
    layer.update();
  };
  return { layer, sprite, run };
}

test('放在格子水平居中、底边对齐的位置，朝向按列', () => {
  const { sprite } = setup();
  expect([sprite.x, sprite.y]).toEqual([16, 16]);
  sprite.turnTo(33, 32);
  expect(sprite.flipHorizontal).toBe(true);
  sprite.turnTo(33, 65);
  expect(sprite.flipHorizontal).toBe(true);
  sprite.turnTo(33, 34);
  expect(sprite.flipHorizontal).toBe(false);
});

test('移动走完才交还编号', () => {
  const { sprite, run } = setup();
  sprite.move(33, 34, 7);
  run(0.05);
  expect([sprite.x, sprite.isMoving, finished.mock.calls]).toEqual([24, true, []]);
  run(0.06);
  expect([sprite.x, sprite.isMoving, finished.mock.calls]).toEqual([32, false, [[7]]]);
});

test('移动途中 place：交还编号，连同被顶掉的补间一起移除，不会拖回去', () => {
  const { sprite, run } = setup();
  sprite.move(33, 34, 1);
  run(0.02);
  sprite.move(34, 35, 2);
  expect(finished.mock.calls).toEqual([[1]]);
  sprite.place(100);
  expect(finished.mock.calls).toEqual([[1], [2]]);
  const at = [sprite.x, sprite.y];
  run(0.05);
  expect([sprite.x, sprite.y]).toEqual(at);
});

test('攻击放完换待机并交还，被新动作顶掉时马上交还', () => {
  const { sprite, run } = setup();
  sprite.attack(34, 1);
  sprite.attack(34, 2);
  expect(finished.mock.calls).toEqual([[1]]);
  run(0.15);
  expect(sprite.attacking).toBe(true);
  run(0.1);
  expect(sprite.attacking).toBe(false);
  expect(finished.mock.calls).toEqual([[1], [2]]);
});

test('取走的编号换动画、移除时都不再由精灵交还', () => {
  const { sprite } = setup();
  sprite.zap(34, 5);
  expect(sprite.take()).toBe(5);
  sprite.attack(34);
  sprite.die();
  sprite.killAndErase();
  expect(finished).not.toHaveBeenCalled();
});

test('死亡和移除时交还精灵上的全部编号', () => {
  const { sprite } = setup();
  sprite.move(33, 34, 1);
  sprite.attack(34, 2);
  sprite.jump(34, 36, 3);
  sprite.die();
  expect(finished.mock.calls.flat().sort((a, b) => a - b)).toEqual([1, 2, 3]);
});

test('暂停时动作立刻交还', () => {
  const { sprite, run } = setup();
  sprite.add('paralysed');
  sprite.attack(34, 4);
  run(0.001);
  expect(finished.mock.calls).toEqual([[4]]);
});

test('没有对应动画的动作马上交还', () => {
  const { sprite } = setup();
  sprite.operate(34, 8);
  expect(finished.mock.calls).toEqual([[8]]);
});

test('跳跃是抛物线，跳完交还', () => {
  const { sprite, run } = setup();
  sprite.jump(33, 35, 9);
  run(0.1);
  expect([sprite.x, sprite.y]).toEqual([32, 16 - 8]);
  run(0.11);
  expect([sprite.y, finished.mock.calls]).toEqual([16, [[9]]]);
});

test('滑动匀减速到终点后交还', () => {
  const { sprite, run } = setup();
  sprite.slide(33, 34, 0.2, 6);
  run(0.1);
  expect(sprite.x).toBeCloseTo(28, 5);
  run(0.11);
  expect([sprite.x, finished.mock.calls]).toEqual([32, [[6]]]);
});

test('渐显的滑动：透明度按过去的时间走，最后一帧略大于 1', () => {
  const { sprite, run } = setup();
  sprite.am = 0;
  sprite.slide(33, 34, 0.15, 6, true);
  run(0.05);
  expect(sprite.am).toBeCloseTo(1 / 3, 5);
  run(0.05);
  expect(sprite.am).toBeCloseTo(2 / 3, 5);
  run(0.1);
  expect(sprite.am).toBeCloseTo(4 / 3, 5);
});

test('不渐显的滑动不动透明度', () => {
  const { sprite, run } = setup();
  sprite.am = 0.4;
  sprite.slide(33, 34, 0.2, 6);
  run(0.1);
  expect(sprite.am).toBe(0.4);
});

test('滑动被顶掉：旧编号马上交还，只有新的那个写坐标，放完交还新编号', () => {
  const { sprite, run } = setup();
  sprite.slide(33, 34, 0.2, 1);
  run(0.05);
  sprite.slide(34, 33, 0.3, 2);
  expect(finished.mock.calls).toEqual([[1]]);
  run(0.2);
  expect(finished.mock.calls).toEqual([[1]]);
  run(0.11);
  expect([sprite.x, finished.mock.calls]).toEqual([16, [[1], [2]]]);
});

test('起点是水面时放水波，飞行或看不见时不放', () => {
  const cells = writableGrid.water;
  cells[33] = true;
  setup().sprite.move(33, 34, 1);
  setup(char({ flying: true })).sprite.move(33, 34, 1);
  const hidden = setup().sprite;
  hidden.visible = false;
  hidden.move(33, 34, 1);
  expect(scene.ripple.mock.calls).toEqual([[33]]);
  cells[33] = false;
});

test('受击闪白 0.05 秒后还原', () => {
  const { sprite, run } = setup();
  sprite.flash();
  expect(sprite.ra).toBe(1);
  run(0.06);
  expect(sprite.ra).toBe(0);
});

test('睡着的怪物显示睡觉标记，醒了去掉', () => {
  const sleeping = {};
  const ch = { pos: 33, HT: 1, flying: false, spriteStates: () => [], SLEEPEING: sleeping };
  const mob: ViewChar & { state: unknown } = { ...ch, state: sleeping };
  const { run } = setup(mob);
  run(0.01);
  run(0.01);
  expect(scene.addEmoIcon.mock.calls.map(([i]) => i.constructor)).toEqual([SleepIcon]);
});

test('死亡动画放完后淡出 3 秒再移除', () => {
  const { layer, sprite, run } = setup();
  sprite.die();
  run(0.15);
  run(1.5);
  expect(sprite.alpha()).toBeCloseTo(0.45, 5);
  run(1.6);
  expect([sprite.exists, layer.indexOf(sprite)]).toEqual([false, -1]);
});
