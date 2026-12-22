// 覆盖：[Splash.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Splash.java#at)、[Speck.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Speck.java#reset,update,factory)、[FloatingText.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/FloatingText.java#reset,update,kill,push)、[MagicMissile.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/MagicMissile.java#reset,size,update,earth)、[EmoIcon.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/EmoIcon.java#update)、[SpellSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/SpellSprite.java#update,show)、[LeafParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/LeafParticle.java#reset)、[WebParticle.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/particles/WebParticle.java#FACTORY)。

import { Assets } from '@content/Assets';
import { Game } from '@platform/Game';
import { Camera } from '@render/noosa/Camera';
import { Group } from '@render/noosa/Group';
import { Emitter } from '@render/noosa/particles/Emitter';
import { ShrinkingParticle } from '@render/noosa/particles/PixelParticle';
import { renderRandom } from '@render/render-random';
import { SmartTexture } from '@render/textures/SmartTexture';
import { TextureCache } from '@render/textures/TextureCache';
import { present } from '@shared/at';
import { PointF } from '@shared/PointF';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { AlertIcon } from './EmoIcon';
import { FloatingText } from './FloatingText';
import { MagicMissile, MissileEarthParticle } from './MagicMissile';
import { WebParticle } from './particles/WebParticle';
import { Speck } from './Speck';
import { Splash } from './Splash';
import { SpellSprite } from './SpellSprite';

const scene = vi.hoisted(() => ({
  emitter: vi.fn(),
  status: vi.fn(),
  spellSprite: vi.fn(),
  addEmoIcon: vi.fn(),
}));
vi.mock('@render/scenes/GameScene', () => ({ GameScene: scene }));
vi.mock('@render/scenes/fonts', () => ({ chooseFont: () => ({ font: null, scale: 1 }) }));

beforeEach(() => {
  vi.clearAllMocks();
  for (const name of [Assets.ICONS, Assets.SPECKS, Assets.SPELL_ICONS]) {
    TextureCache.add(name, new SmartTexture(128, 128, { kind: 'image', name }));
  }
  Game.elapsed = 0;
});

afterEach(() => {
  vi.restoreAllMocks();
});

function step(g: { update(): void }, seconds: number): void {
  Game.elapsed = seconds;
  g.update();
}

test('Splash：n 不大于 0 时不取发射器；每粒依次取寿命、角度、速度', () => {
  const emitter = new Emitter();
  scene.emitter.mockReturnValue(emitter);
  Splash.at(new PointF(1, 2), 0xff0000, 0);
  expect(scene.emitter).not.toHaveBeenCalled();

  Splash.at(new PointF(1, 2), 0xff0000, 3);
  const random = vi.spyOn(renderRandom, 'Float');
  step(emitter, 0.01);
  expect(emitter.countLiving()).toBe(3);
  const calls = random.mock.calls.slice(0, 5).map((c) => [...(c as number[])]);
  expect(calls).toEqual([[0], [0], [0.5, 1], [-3.1415926, 0], [40, 80]]);
});

test('Speck 各类型能建出来，寿命到了就 kill', () => {
  const types = [...Array.from({ length: 15 }, (_, i) => i), 101, 102, 103, 104, 105];
  for (const type of [...types, 106, 107, 108, 109, 110, 111]) {
    const speck = new Speck();
    speck.reset(1, 10, 10, type);
    step(speck, 0.01);
    expect(speck.exists).toBe(true);
    step(speck, 4);
    expect(speck.exists).toBe(false);
  }
});

test('Speck 的工厂按类型缓存，混合方式以第一次为准', () => {
  const first = Speck.factory(Speck.CONFUSION, true);
  expect(Speck.factory(Speck.CONFUSION)).toBe(first);
  expect(first.lightMode()).toBe(true);
});

test('WebParticle 的工厂一次放三颗', () => {
  const emitter = new Emitter();
  WebParticle.FACTORY.emit(emitter, 0, 0, 0);
  expect(emitter.countLiving()).toBe(3);
});

test('飘字上飘淡出；同一个格子的旧字被往上顶开', () => {
  const camera = new Camera(0, 0, 100, 100, 2);
  vi.spyOn(Camera, 'orMain').mockReturnValue(camera);
  const first = new FloatingText();
  const second = new FloatingText();
  for (const t of [first, second]) {
    vi.spyOn(t, 'text').mockImplementation(() => null);
    vi.spyOn(t, 'measure').mockImplementation(() => {
      t.width = 10;
      t.height = 8;
    });
    scene.status.mockReturnValueOnce(t);
    FloatingText.show(50, 50, 'x', 0xffffff, 3);
  }
  expect([first.y, second.y]).toEqual([34, 42]);
  step(second, 0.75);
  expect([second.y, second.alpha()]).toEqual([30, 0.5]);
  step(second, 0.3);
  expect(second.exists).toBe(false);
});

test('飞弹匀速飞到终点时停止发射并回调一次', () => {
  const layer = new Group();
  const done = vi.fn();
  MagicMissile.earth(layer, 0, 5, done);
  step(layer, 0.2);
  expect(done).not.toHaveBeenCalled();
  step(layer, 0.21);
  step(layer, 0.1);
  expect(done).toHaveBeenCalledTimes(1);
});

test('土系飞弹用文件里自带的粒子，向下落', () => {
  const particle = new MissileEarthParticle();
  expect(particle).toBeInstanceOf(ShrinkingParticle);
  expect(particle.acc.y).toBe(40);
});

test('警觉标记在 1 和 1.3 之间缩放，摆在精灵右上方', () => {
  const icon = new AlertIcon({ x: 10, y: 20, width: 16 });
  expect([icon.width, icon.height]).toEqual([8, 8]);
  for (let i = 0; i < 40; i += 1) {
    step(icon, 0.05);
    expect(icon.scale.x).toBeGreaterThan(0.89);
    expect(icon.scale.x).toBeLessThan(1.41);
  }
  expect([icon.x, icon.y]).toEqual([22, 12]);
});

test('法术图标：看不见不放；同一目标只留一个', () => {
  const layer = new Group();
  const sprites = [layer.add(new SpellSprite()), layer.add(new SpellSprite())];
  const target = { visible: false, y: 20, center: () => new PointF(10, 30) };
  SpellSprite.show(target, SpellSprite.MAP);
  expect(scene.spellSprite).not.toHaveBeenCalled();
  target.visible = true;
  for (const s of sprites) {
    scene.spellSprite.mockReturnValueOnce(s);
    SpellSprite.show(target, SpellSprite.MAP);
  }
  expect(sprites.map((s) => s.exists)).toEqual([false, true]);
  const shown = present(sprites[1], '第二个图标');
  for (const seconds of [0.1, 0.2, 0.9, 0.5]) {
    step(shown, seconds);
  }
  expect(shown.exists).toBe(false);
});

test('法术图标：销毁以后同一目标再放，不会碰旧的那个', () => {
  const layer = new Group();
  const old = layer.add(new SpellSprite());
  const next = new SpellSprite();
  const target = { visible: true, y: 20, center: () => new PointF(10, 30) };
  scene.spellSprite.mockReturnValueOnce(old).mockReturnValueOnce(next);
  SpellSprite.show(target, SpellSprite.MAP);
  layer.destroy();
  const kill = vi.spyOn(old, 'kill');
  SpellSprite.show(target, SpellSprite.MAP);
  expect(kill).not.toHaveBeenCalled();
});
