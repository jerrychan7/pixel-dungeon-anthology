// 覆盖：[ScorpioSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ScorpioSprite.java#attack,onComplete) 等各个精灵。

import { Assets } from '@content/Assets';
import { Hero } from '@logic/actors/hero/Hero';
import { Dungeon } from '@logic/Dungeon';
import { Game } from '@platform/Game';
import { Speck } from '@render/effects/Speck';
import { Camera } from '@render/noosa/Camera';
import { Group } from '@render/noosa/Group';
import { Emitter } from '@render/noosa/particles/Emitter';
import { SmartTexture } from '@render/textures/SmartTexture';
import { TextureCache } from '@render/textures/TextureCache';
import { present } from '@shared/at';
import { beforeEach, expect, test, vi } from 'vitest';
import type { ViewChar } from './CharSprite';
import { createCharSprite } from './create-char-sprite';
import { HeroSprite, type ViewHero } from './HeroSprite';
import { parseFrames, SPRITE_SPECS } from './mob-specs';
import * as mobs from './mob-sprites';
import { MissileSprite } from './MissileSprite';

const scene = vi.hoisted(() => ({
  finish: vi.fn<(wait: number) => void>(),
  emitter: vi.fn(),
  ripple: vi.fn<(cell: number) => void>(),
  effect: vi.fn(),
  addEmoIcon: vi.fn<(icon: object) => void>(),
}));
vi.mock('@render/scenes/GameScene', () => ({ GameScene: scene }));

beforeEach(() => {
  vi.clearAllMocks();
  scene.emitter.mockImplementation(() => new Emitter());
  const names = new Set<string>(Object.values(SPRITE_SPECS).map((spec) => spec.sheet));
  for (const name of [...names, Assets.ITEMS, Assets.ICONS, Assets.EFFECTS]) {
    TextureCache.add(name, new SmartTexture(512, 64, { kind: 'image', name }));
  }
  Game.elapsed = 0;
});

const ch: ViewChar = { pos: 33, HT: 10, flying: false, spriteStates: () => [] };

function place<T extends mobs.TableSprite>(sprite: T): { sprite: T; layer: Group } {
  const layer = new Group();
  layer.add(sprite);
  sprite.link(ch);
  return { sprite, layer };
}

test('帧号里的连写', () => {
  expect(parseFrames('0*3 1 14*2')).toEqual([0, 0, 0, 1, 14, 14]);
});

test('表里的几项和调研文档一致', () => {
  expect(SPRITE_SPECS.RatSprite.idle).toEqual([2, true, '0*3 1']);
  expect(SPRITE_SPECS.BanditSprite.run).toEqual([15, true, '21 21 23 24 24 25']);
  expect(parseFrames(SPRITE_SPECS.DM300Sprite.die[2])).toEqual([
    0, 7, 0, 7, 0, 7, 0, 7, 0, 7, 0, 7, 8,
  ]);
  expect(SPRITE_SPECS.CrabSprite).not.toHaveProperty('height');
});

test('表里的每个名字都能建出来', () => {
  for (const name of Object.keys(SPRITE_SPECS)) {
    expect(createCharSprite(name, Assets.ITEMS)).toBeDefined();
  }
  expect(() => createCharSprite('没有这个', Assets.ITEMS)).toThrow('不认识');
});

test('蝎子隔着距离出手：动画放完才射飞镖，飞到交还一次', () => {
  const { sprite, layer } = place(new mobs.ScorpioSprite());
  const fly = vi.spyOn(MissileSprite.prototype, 'fly').mockImplementation(() => {});
  sprite.attack(36, 7);
  expect(sprite['curAnim']).toBe(sprite['zapAnim']);
  sprite.onAnimComplete(present(sprite['zapAnim'], '动画'));
  sprite.onAnimComplete(present(sprite['zapAnim'], '动画'));
  expect(fly).toHaveBeenCalledTimes(1);
  expect(scene.finish).not.toHaveBeenCalled();
  fly.mock.calls[0]?.[3]?.();
  sprite.kill();
  expect(scene.finish.mock.calls).toEqual([[7]]);
  expect(layer).toBeDefined();
  fly.mockRestore();
});

test('蝎子射出去之前死亡，马上交还且只交还一次', () => {
  const { sprite } = place(new mobs.ScorpioSprite());
  sprite.attack(36, 7);
  sprite.die();
  sprite.kill();
  expect(scene.finish.mock.calls).toEqual([[7]]);
});

test('天狗远程出手换动画不交还，飞到才交还', () => {
  const { sprite } = place(new mobs.TenguSprite());
  const fly = vi.spyOn(MissileSprite.prototype, 'fly').mockImplementation(() => {});
  sprite.attack(36, 9);
  sprite.idle();
  expect(scene.finish).not.toHaveBeenCalled();
  fly.mock.calls[0]?.[3]?.();
  expect(scene.finish.mock.calls).toEqual([[9]]);
  fly.mockRestore();
});

test('天狗移动直接到位并交还', () => {
  const { sprite } = place(new mobs.TenguSprite());
  sprite.move(33, 34, 4);
  expect(sprite.point().x).toBe(sprite.worldToCamera(34).x);
  expect(scene.finish.mock.calls).toEqual([[4]]);
});

test('软泥怪蓄力时喷粒子，换动画就停', () => {
  const emitter = new Emitter();
  scene.emitter.mockReturnValue(emitter);
  const { sprite } = place(new mobs.GooSprite());
  sprite.pumpUp();
  expect(emitter.on).toBe(true);
  sprite.idle();
  expect(emitter.on).toBe(false);
});

test('武僧踢放完当作攻击放完', () => {
  const { sprite } = place(new mobs.MonkSprite());
  sprite.attack(34, 5);
  const kick = sprite['curAnim'];
  if (kick === sprite['attackAnim']) {
    sprite.play(null);
  }
  sprite.onAnimComplete(present(sprite['attackAnim'], '动画'));
  expect(scene.finish.mock.calls).toEqual([[5]]);
});

test('食人鱼攻击放完起水波', () => {
  const { sprite } = place(new mobs.PiranhaSprite());
  sprite.onAnimComplete(present(sprite['attackAnim'], '动画'));
  expect(scene.ripple).toHaveBeenCalledWith(33);
});

test('腐烂之拳攻击时跳起，放完归位震镜头', () => {
  const shake = vi.fn();
  const camera = new Camera(0, 0, 10, 10, 1);
  camera.shake = shake;
  Camera.main = camera;
  const { sprite } = place(new mobs.RottingFistSprite());
  sprite.attack(34, 2);
  expect(sprite.speed.y).toBe(-64);
  sprite.onAnimComplete(present(sprite['attackAnim'], '动画'));
  expect(sprite.speed.y).toBe(0);
  expect(shake).toHaveBeenCalledWith(4, 0.2);
  Camera.main = null;
});

test('骷髅死亡时看得见才喷骨头', () => {
  const burst = vi.spyOn(Emitter.prototype, 'burst').mockImplementation(() => {});
  Dungeon.visible[33] = false;
  place(new mobs.SkeletonSprite()).sprite.die();
  expect(burst).not.toHaveBeenCalled();
  Dungeon.visible[33] = true;
  place(new mobs.SkeletonSprite()).sprite.die();
  expect(burst).toHaveBeenCalledWith(expect.anything(), 6);
  burst.mockRestore();
});

test('英雄精灵连上以后按一帧的尺寸定位，换护甲图以后也是', () => {
  Camera.main = new Camera(0, 0, 10, 10, 1);
  TextureCache.add(Assets.ROGUE, new SmartTexture(256, 128, { kind: 'image', name: Assets.ROGUE }));
  const hero: ViewHero = { ...ch, restoreHealth: false, tier: () => 0 };
  const layer = new Group();
  const sprite = layer.add(new HeroSprite(Assets.ROGUE));
  const at = (): number[] => [sprite.x, sprite.y];
  const expected = (): number[] => {
    const p = sprite.worldToCamera(hero.pos);
    return [p.x, p.y];
  };
  sprite.link(hero);
  expect([sprite.width, sprite.height]).toEqual([12, 15]);
  expect(at()).toEqual(expected());
  sprite.updateArmor(3);
  sprite.idle();
  sprite.place(hero.pos);
  expect(at()).toEqual(expected());
  Camera.main = null;
});

test('绵羊的图总是面朝英雄', () => {
  const hero = new Hero();
  Dungeon.hero = hero;
  // 羊在第 1 列，每行 32 格。
  const { sprite } = place(new mobs.SheepSprite());
  hero.pos = 32;
  sprite.update();
  expect(sprite.flipHorizontal).toBe(true);
  hero.pos = 40;
  sprite.update();
  expect(sprite.flipHorizontal).toBe(false);
});

test('绵羊消失时看得见才冒羊毛，死亡动画是第 4 帧', () => {
  const burst = vi.spyOn(Emitter.prototype, 'burst').mockImplementation(() => {});
  const hidden = place(new mobs.SheepSprite()).sprite;
  hidden.visible = false;
  hidden.die();
  expect(burst).not.toHaveBeenCalled();
  const { sprite } = place(new mobs.SheepSprite());
  sprite.die();
  expect(burst).toHaveBeenCalledExactlyOnceWith(Speck.factory(Speck.WOOL), 4);
  expect(sprite['curAnim']).toBe(sprite['dieAnim']);
  expect(parseFrames(SPRITE_SPECS.SheepSprite.die[2])).toEqual([4]);
  burst.mockRestore();
});
