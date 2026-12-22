// 覆盖：[ItemSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/ItemSprite.java#worldToCamera,view,drop,update)、[MissileSprite.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/sprites/MissileSprite.java#reset,onComplete)。

import { Assets } from '@content/Assets';
import { Dungeon } from '@logic/Dungeon';
import { Game } from '@platform/Game';
import { Group } from '@render/noosa/Group';
import { SmartTexture } from '@render/textures/SmartTexture';
import { TextureCache } from '@render/textures/TextureCache';
import { beforeEach, expect, test, vi } from 'vitest';
import { ItemSprite, type ViewHeap } from './ItemSprite';
import { MissileSprite } from './MissileSprite';

vi.mock('@render/scenes/GameScene', () => ({ GameScene: {} }));

beforeEach(() => {
  TextureCache.add(Assets.ITEMS, new SmartTexture(128, 256, { kind: 'image', name: 'items' }));
  Game.elapsed = 0;
});

test('发光在 0 和周期之间来回，强度最大 0.6', () => {
  const sprite = new ItemSprite(1, { color: 0xff0000, period: 1 });
  const step = (seconds: number): number => {
    Game.elapsed = seconds;
    sprite.update();
    return sprite.ra;
  };
  step(0);
  expect(step(0.1)).toBe(0);
  expect(step(0.5)).toBeCloseTo(0.3, 5);
  expect(step(1)).toBeCloseTo(0.6, 5);
  expect(sprite.rm).toBeCloseTo(0.4, 5);
  sprite.view(1, null);
  expect([sprite.ra, sprite.rm]).toEqual([0, 1]);
});

test('掉落向上抛起，0.4 秒后落回格子', () => {
  Dungeon.visible[33] = false;
  const heap: ViewHeap = {
    pos: 33,
    image: () => 1,
    glowing: () => null,
    isEmpty: () => false,
    peek: () => null,
  };
  const sprite = new ItemSprite();
  sprite.link(heap);
  sprite.drop();
  Game.elapsed = 0.2;
  sprite.update();
  expect(sprite.y).toBeLessThan(16);
  Game.elapsed = 0.25;
  sprite.update();
  expect([sprite.x, sprite.y]).toEqual([16, 16]);
});

test('飞行物按 240 的速度飞到终点后执行回调', () => {
  const layer = new Group();
  const sprite = layer.add(new MissileSprite());
  const done = vi.fn();
  sprite.fly(0, 15, null, done);
  expect(sprite.angularSpeed).toBe(720);
  Game.elapsed = 0.5;
  layer.update();
  expect(done).not.toHaveBeenCalled();
  Game.elapsed = 0.6;
  layer.update();
  expect([sprite.x, sprite.exists, done.mock.calls.length]).toEqual([240, false, 1]);
});

test('飞镖类不转，角度朝飞行方向', () => {
  const sprite = new Group().add(new MissileSprite());
  sprite.fly(0, 1, { image: 31, glowing: null }, null);
  expect([sprite.angularSpeed, sprite.angle]).toEqual([0, expect.closeTo(45, 3)]);
});
