// 覆盖：[Flare.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Flare.java#update,draw,show)、[Enchanting.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Enchanting.java#update,show)、[CheckedCell.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/CheckedCell.java#update)、[BlobEmitter.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/BlobEmitter.java#emit)。
// 1.9.2a 的改动见 [WrathParticle.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/effects/particles/WrathParticle.java#WrathParticle,FACTORY,reset,update)、[SacrificialParticle.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/effects/particles/SacrificialParticle.java#reset)。期望值按官方安装包。

import { Assets } from '@content/Assets';
import { Dungeon } from '@logic/Dungeon';
import { Terrain } from '@logic/levels/Terrain';
import { Game } from '@platform/Game';
import { Group } from '@render/noosa/Group';
import { Emitter, type EmitterFactory } from '@render/noosa/particles/Emitter';
import { Image } from '@render/noosa/Image';
import { renderRandom } from '@render/render-random';
import { ItemSprite } from '@render/sprites/ItemSprite';
import { Bitmap } from '@render/textures/Bitmap';
import { SmartTexture } from '@render/textures/SmartTexture';
import { TextureCache } from '@render/textures/TextureCache';
import { PointF } from '@shared/PointF';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { BlobEmitter } from './BlobEmitter';
import { CellEmitter } from './CellEmitter';
import { CheckedCell } from './CheckedCell';
import { Degradation } from './Degradation';
import { Enchanting, type EnchantingTarget } from './Enchanting';
import { Flare } from './Flare';
import { Identification } from './Identification';
import { addLevelDecorations, Sink, Stream, Torch, Vein } from './level-decorations';
import { BlastParticle } from './particles/BlastParticle';
import { ElmoParticle } from './particles/ElmoParticle';
import { BloodParticle } from './particles/BloodParticle';
import { EarthParticle } from './particles/EarthParticle';
import { EnergyParticle } from './particles/EnergyParticle';
import { PoisonParticle } from './particles/PoisonParticle';
import { PurpleParticle } from './particles/PurpleParticle';
import { SacrificialParticle } from './particles/SacrificialParticle';
import { ShadowParticle } from './particles/ShadowParticle';
import { ShaftParticle } from './particles/ShaftParticle';
import { SmokeParticle } from './particles/SmokeParticle';
import { SnowParticle } from './particles/SnowParticle';
import { SparkParticle } from './particles/SparkParticle';
import { WoolParticle } from './particles/WoolParticle';
import { WrathParticle } from './particles/WrathParticle';

const scene = vi.hoisted(() => ({ emitter: vi.fn(), ripple: vi.fn() }));
vi.mock('@render/scenes/GameScene', () => ({ GameScene: scene }));

beforeEach(() => {
  TextureCache.add(Assets.ITEMS, new SmartTexture(128, 256, { kind: 'image', name: 'items' }));
  Game.elapsed = 0;
});

afterEach(() => {
  vi.restoreAllMocks();
});

function step(g: { update(): void }, seconds: number): void {
  Game.elapsed = seconds;
  g.update();
}

test('光芒放在层的最底，先放大后缩小，时间到了移除', () => {
  const layer = new Group();
  const target = layer.add(new Image(Assets.ITEMS));
  const flare = new Flare(6, 24).tinted(0xff0000, true).show(target, 2);
  expect(layer.indexOf(flare)).toBe(0);
  step(flare, 0.25);
  expect(flare.scale.x).toBeCloseTo(0.5, 5);
  step(flare, 0.75);
  expect(flare.alpha()).toBeCloseTo(0.6665, 3);
  step(flare, 1.1);
  expect(layer.indexOf(flare)).toBe(-1);
});

test('附魔图标淡入、停留、淡出后 kill', () => {
  const layer = new Group();
  const target: EnchantingTarget = {
    visible: false,
    y: 40,
    parent: layer,
    center: () => new PointF(20, 48),
  };
  const item = { image: 1, glowing: { color: 0x00ff00, period: 1 } };
  Enchanting.show(target, item);
  expect(layer.length).toBe(0);

  const icon = layer.add(new Enchanting(target, item));
  step(icon, 0.1);
  step(icon, 0.05);
  expect([icon.x, icon.y, icon.alpha()]).toEqual([12, 24, expect.closeTo(0.3, 5)]);
  for (const seconds of [0.1, 0.5, 0.6, 0.2]) {
    step(icon, seconds);
    expect(icon.exists).toBe(true);
  }
  step(icon, 0.3);
  expect(icon.exists).toBe(false);
});

test('搜索过的格子 0.8 秒里缩小后移除', () => {
  const layer = new Group();
  const mark = layer.add(new CheckedCell(33));
  step(mark, 0.3);
  expect([mark.x, mark.y, mark.scale.x]).toEqual([24, 24, expect.closeTo(8, 5)]);
  step(mark, 0.6);
  expect(layer.indexOf(mark)).toBe(-1);
});

test('损坏和鉴定的点阵：每点两颗，每颗取一次随机数，寿命 2 秒', () => {
  const random = vi.spyOn(renderRandom, 'Float');
  const layer = new Group();
  const clouds = [
    layer.add(Degradation.weapon(new PointF())),
    layer.add(Degradation.armor(new PointF())),
    layer.add(Degradation.ring(new PointF())),
    layer.add(Degradation.wand(new PointF())),
    layer.add(new Identification(new PointF())),
  ];
  expect(clouds.map((c) => c.countLiving())).toEqual([14, 28, 18, 14, 20]);
  expect(random).toHaveBeenCalledTimes(94);
  for (const cloud of clouds) {
    step(cloud, 1.9);
    expect(layer.indexOf(cloud)).not.toBe(-1);
    step(cloud, 0.2);
    expect(layer.indexOf(cloud)).toBe(-1);
  }
});

test('气体只在看得见且有浓度的格子放粒子，浓度总量为 0 时不放', () => {
  const cur = Array.from({ length: 1024 }, () => 0);
  cur[33] = 5;
  cur[34] = 5;
  Dungeon.visible[33] = true;
  Dungeon.visible[34] = false;
  const blob = { volume: 0, cur };
  const gas = new BlobEmitter(blob, 'actors.blobs.Fire');
  step(gas, 0.031);
  expect(gas.countLiving()).toBe(0);
  blob.volume = 10;
  step(gas, 0.03);
  expect(gas.countLiving()).toBe(1);
  Dungeon.visible[33] = false;
});

test('关卡装饰按关卡和地形放置', () => {
  const map = [Terrain.WALL_DECO, Terrain.WATER, Terrain.EMPTY];
  const made = (id: string): unknown[] => {
    const layer = new Group();
    const add = vi.spyOn(layer, 'add');
    addLevelDecorations(id, map, layer);
    return add.mock.calls.map((c) => c[0].constructor);
  };
  expect(made('levels.SewerBossLevel')).toEqual([Sink]);
  expect(made('levels.PrisonLevel')).toEqual([Torch]);
  expect(made('levels.CavesBossLevel')).toEqual([Vein]);
  expect(made('levels.LastLevel')).toEqual([Stream]);
  expect(made('levels.DeadEndLevel')).toEqual([]);
});

test('出水口看得见时才放水波，间隔 0.2 到 0.3 秒', () => {
  const ripple = { y: 100 };
  scene.ripple.mockReturnValue(ripple);
  const sink = new Sink(33);
  Dungeon.visible[33] = false;
  step(sink, 0.1);
  expect(scene.ripple).not.toHaveBeenCalled();
  Dungeon.visible[33] = true;
  step(sink, 0.1);
  step(sink, 0.1);
  expect(scene.ripple.mock.calls).toEqual([[65]]);
  expect(ripple.y).toBe(92);
  Dungeon.visible[33] = false;
});

test('CellEmitter 的三种发射范围', () => {
  const emitter = { pos: vi.fn() };
  scene.emitter.mockReturnValue(emitter);
  CellEmitter.get(33);
  CellEmitter.center(33);
  CellEmitter.bottom(33);
  expect(emitter.pos.mock.calls).toEqual([
    [16, 16, 16, 16],
    [24, 24, 0, 0],
    [16, 32, 16, 0],
  ]);
});

test('爆炸粒子依次取寿命、角度、速度；绿火寿命 0.6、加法混合', () => {
  const random = vi.spyOn(renderRandom, 'Float');
  new BlastParticle().reset(0, 0);
  expect(random.mock.calls.map((c) => [...(c as number[])])).toEqual([[], [3.1415926], [32, 64]]);
  expect(BlastParticle.FACTORY.lightMode()).toBe(true);

  const green = new ElmoParticle();
  green.reset(0, 0);
  expect([green.ra, green.ga, ElmoParticle.FACTORY.lightMode()]).toEqual([
    0x22 / 255,
    0xee / 255,
    true,
  ]);
  step(green, 0.5);
  expect(green.exists).toBe(true);
  step(green, 0.11);
  expect(green.exists).toBe(false);
});

test('pick 按物品图序号取像素', () => {
  const data = new Uint8ClampedArray(128 * 32 * 4);
  data.set([1, 2, 3, 255], ((16 + 10) * 128 + 16 + 8) * 4);
  const items = new Bitmap({ width: 128, height: 32, data });
  expect(ItemSprite.pick(items, 9, 8, 10)).toBe(0xff010203);
});

test('各种粒子的加法混合和最长寿命', () => {
  const cases: [EmitterFactory, boolean, number][] = [
    [BloodParticle.FACTORY, false, 0.8],
    [EarthParticle.FACTORY, false, 0.5],
    [EnergyParticle.FACTORY, true, 1],
    [PoisonParticle.MISSILE, true, 0.6],
    [PoisonParticle.SPLASH, true, 0.6],
    [PurpleParticle.MISSILE, false, 0.5],
    [PurpleParticle.BURST, true, 0.5],
    [SacrificialParticle.FACTORY, true, 0.6],
    [ShadowParticle.MISSILE, false, 0.5],
    [ShadowParticle.CURSE, false, 0.5],
    [ShadowParticle.UP, false, 1],
    [ShaftParticle.FACTORY, true, 2.4],
    [SmokeParticle.FACTORY, false, 1],
    [SnowParticle.FACTORY, false, 1.2],
    [SparkParticle.FACTORY, true, 1],
    [WoolParticle.FACTORY, false, 1],
    [WrathParticle.FACTORY, true, 0.5],
  ];
  for (const [factory, light, longest] of cases) {
    const emitter = new Emitter();
    factory.emit(emitter, 0, 0, 0);
    expect([factory.lightMode(), emitter.countLiving()]).toEqual([light, 1]);
    step(emitter, longest + 0.01);
    expect(emitter.countLiving()).toBe(0);
  }
});

test('灭绝卷轴的粒子：朝随机方向加速飞出，先细长后粗短，逐渐变淡', () => {
  // 四分之一圈，朝下。
  vi.spyOn(renderRandom, 'Float').mockReturnValue(Math.PI / 2);
  const p = new WrathParticle();
  p.reset(10, 20);
  expect([p.x, p.y]).toEqual([10, 20]);
  expect([p.rm, p.gm, p.bm, p.ra, p.ga, p.ba]).toEqual([
    0,
    0,
    0,
    0x44 / 255,
    0x88 / 255,
    0xee / 255,
  ]);
  expect(p.angle).toBeCloseTo(90, 4);
  expect([p.speed.x, p.speed.y, p.acc.x, p.acc.y]).toEqual([
    expect.closeTo(0, 4),
    expect.closeTo(64, 4),
    expect.closeTo(0, 4),
    expect.closeTo(64, 4),
  ]);
  expect([p.scale.x, p.scale.y]).toEqual([16, 1]);
  step(p, 0.1);
  expect(p.am).toBeCloseTo(0.8, 5);
  expect(p.scale.x).toBeCloseTo(16 / 0.9, 5);
  expect(p.scale.y).toBeCloseTo(1.4, 5);
});

test('祭坛火的粒子带 -8 到 8 的水平速度', () => {
  const float = vi.spyOn(renderRandom, 'Float').mockReturnValue(-3);
  const p = new SacrificialParticle();
  p.reset(0, 0);
  expect(float.mock.calls).toEqual([[-8, 8]]);
  expect([p.speed.x, p.speed.y]).toEqual([-3, 0]);
});
