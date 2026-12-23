// 覆盖：[Fireball.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Fireball.java#Fireball,BLIGHT,FLIGHT,FLAME1,FLAME2,COLOR,bLight,fLight,emitter,sparks,createChildren,layout,update,draw,Flame,LIFESPAN,SPEED,ACC,timeLeft,reset)、[TitleScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/TitleScene.java#placeTorch)。

import { Assets } from '@content/Assets';
import { Game } from '@platform/Game';
import { Camera } from '@render/noosa/Camera';
import { RecordingRenderer, type RecordedDraw } from '@render/recording-renderer';
import { renderRandom } from '@render/render-random';
import { SmartTexture } from '@render/textures/SmartTexture';
import { TextureCache } from '@render/textures/TextureCache';
import { TitleTorches, TORCH_AREA, TORCHES } from '@render/scenes/TitleTorches';
import { present } from '@shared/at';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { Fireball, Flame } from './Fireball';

let texture: SmartTexture;

beforeEach(() => {
  texture = new SmartTexture(128, 32, { kind: 'image', name: Assets.FIREBALL });
  TextureCache.add(Assets.FIREBALL, texture);
  Game.width = 1760;
  Game.height = 1100;
  Game.elapsed = 0;
  Camera.reset(new Camera(0, 0, 100, 100, 1));
});

afterEach(() => {
  vi.restoreAllMocks();
});

function step(g: { update(): void }, seconds: number): void {
  Game.elapsed = seconds;
  g.update();
}

type Quad = Extract<RecordedDraw, { kind: 'quad' }>;

function draw(g: Fireball): Quad[] {
  const renderer = new RecordingRenderer();
  renderer.beginFrame(100, 100);
  g.draw(renderer);
  renderer.endFrame();
  return renderer.draws.filter((d): d is Quad => d.kind === 'quad');
}

// 取贴图哪一块：第几个 32×32 的格子。
const frameOf = (quad: Quad) => quad.uv.left * 4;
// 物体中心画在哪里。图片的中心是旋转中心。
const centerOf = ({ matrix: [a, b, c, d, e, f], width, height }: Quad) => [
  a * (width / 2) + c * (height / 2) + e,
  b * (width / 2) + d * (height / 2) + f,
];

test('火焰是第三、四块图，活一秒，往上越升越快，变小，先淡入后淡出', () => {
  const int = vi.spyOn(renderRandom, 'Int').mockReturnValue(0);
  const flame = new Flame();
  expect(int).toHaveBeenCalledWith(2);
  expect(flame.getFrame().left).toBe(0.5);
  int.mockReturnValue(1);
  expect(new Flame().getFrame().left).toBe(0.75);

  expect([flame.origin.x, flame.origin.y, flame.acc.y]).toEqual([16, 16, -20]);
  flame.kill();
  flame.reset();
  expect([flame.alive, flame.speed.x, flame.speed.y]).toEqual([true, 0, -40]);

  step(flame, 0.1);
  expect(flame.speed.y).toBeCloseTo(-42);
  expect(flame.scale.x).toBeCloseTo(0.9);
  // 剩下多于 0.8 时是淡入。
  expect(flame.alpha()).toBeCloseTo(0.5);
  step(flame, 0.4);
  expect(flame.scale.y).toBeCloseTo(0.5);
  expect(flame.alpha()).toBeCloseTo(0.625);
  step(flame, 0.5);
  expect(flame.alive).toBe(false);
});

test('两层光晕居中反向旋转，火焰每 0.1 秒一团，从中间 16×16 里冒出来', () => {
  // 火焰的随机数固定取下限（位置取范围的起点），不出火星。
  vi.spyOn(renderRandom, 'Float').mockImplementation((a?: number, b?: number) =>
    b === undefined ? (a === undefined ? 0.99 : 0) : (a ?? 0),
  );
  vi.spyOn(renderRandom, 'Int').mockReturnValue(0);
  const fire = new Fireball(50, 60);
  expect(texture.filter).toBe('linear');

  const first = draw(fire);
  expect(first.map(frameOf)).toEqual([0, 1]);
  expect(first.map((q) => q.blend)).toEqual(['add', 'add']);
  for (const quad of first) {
    expect(centerOf(quad)).toEqual([50, 60]);
  }

  step(fire, 0.05);
  expect(draw(fire)).toHaveLength(2);
  step(fire, 0.06);
  // 火焰画在两层光晕之间。
  const quads = draw(fire);
  expect(quads.map(frameOf)).toEqual([0, 2, 1]);
  expect(quads.map((q) => q.blend)).toEqual(['add', 'add', 'add']);
  // 刚出来的火焰当帧就动了一步，x 在范围左边 50 - 8。
  expect(centerOf(present(quads[1], '一块图'))[0]).toBeCloseTo(42);
  expect(centerOf(present(quads[1], '一块图'))[1]).toBeCloseTo(52 - (40 + 0.6) * 0.06);

  // 背后的光晕每秒 -90 度，前面的每秒 360 度。
  const [back, , front] = quads;
  expect(
    Math.atan2(present(back, '一块图').matrix[1], present(back, '一块图').matrix[0]),
  ).toBeCloseTo((-90 * 0.11 * Math.PI) / 180);
  expect(
    Math.atan2(present(front, '一块图').matrix[1], present(front, '一块图').matrix[0]),
  ).toBeCloseTo((360 * 0.11 * Math.PI) / 180);
});

test('这一帧的随机数小于经过的秒数时出一颗火星，画在最下面', () => {
  const float = vi
    .spyOn(renderRandom, 'Float')
    .mockImplementation((a?: number, b?: number) =>
      b === undefined ? (a === undefined ? 0.5 : 0) : ((a ?? 0) + b) / 2,
    );
  const fire = new Fireball(50, 60);
  float.mockClear();
  step(fire, 0.5);
  // 随机数等于经过的秒数时不出。
  expect(draw(fire).filter((q) => q.texture !== texture)).toHaveLength(0);
  float.mockClear();
  step(fire, 0.51);
  const calls = float.mock.calls.map((c) => [...(c as number[])]);
  expect(calls.slice(-5)).toEqual([[], [], [0.5, 1], [-40, 40], [-60, 20]]);

  const spark = present(draw(fire)[0], '一块图');
  expect(spark.texture).not.toBe(texture);
  expect(spark.blend).toBe('add');
  // 颜色是 0xFF66FF 和 0x66FF66 的正中间。
  expect([spark.color.ra, spark.color.ga, spark.color.ba]).toEqual([
    178 / 255,
    178 / 255,
    178 / 255,
  ]);
  // 边长 2。
  expect([spark.matrix[0], spark.matrix[3]]).toEqual([2, 2]);
  // 起始速度 (0, -20)，向下的加速度 80：0.1 秒里平均速度是 -16。像素的中心在坐标加 0.5 处。
  step(fire, 0.1);
  const [x, y] = centerOf(present(draw(fire)[0], '火星'));
  expect(x).toBeCloseTo(50.5);
  expect(y).toBeCloseTo(58.9);
});

test('火星的颜色从 0xFF66FF 起', () => {
  // 出火星要随机数小于经过的秒数；颜色的插值用的也是它，接近 0 时几乎就是起点的颜色。
  vi.spyOn(renderRandom, 'Float').mockImplementation((a?: number, b?: number) =>
    b === undefined ? (a === undefined ? 0.001 : 0) : (a ?? 0),
  );
  const fire = new Fireball(50, 60);
  step(fire, 0.01);
  const spark = present(draw(fire)[0], '火星');
  expect([spark.color.ra, spark.color.ga, spark.color.ba]).toEqual([
    254 / 255,
    102 / 255,
    254 / 255,
  ]);
});

test('标题页在标题图左右往里 18、往下 20 处各放一个火把', () => {
  expect(TORCHES).toEqual([
    { x: 18, y: 20 },
    { x: 110, y: 20 },
  ]);
  const scene = new TitleTorches();
  scene.create();
  const camera = Camera.orMain(null);
  expect([camera.scroll.x, camera.scroll.y]).toEqual([TORCH_AREA.left, TORCH_AREA.top]);
  expect(camera.zoom).toBe(1760 / TORCH_AREA.width);
  camera.update();
  const renderer = new RecordingRenderer();
  renderer.beginFrame(1760, 1100);
  scene.draw(renderer);
  renderer.endFrame();
  expect(renderer.draws).toHaveLength(4);
});
