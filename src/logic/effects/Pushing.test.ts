// 覆盖：[Pushing.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Pushing.java#Pushing,sprite,from,to,effect,act,DELAY,update)。
// 1.9.2a 的改动见 [Pushing.java](/pd.ignore/pixel-dungeon-gdx/core/src/com/watabou/pixeldungeon/effects/Pushing.java#act)。期望值按官方安装包。

import { Actor } from '@logic/actors/Actor';
import { Char } from '@logic/actors/Char';
import { CharSprite } from '@logic/actors/CharSprite';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';
import { finishWait } from '@logic/waits';
import { beforeEach, expect, test, vi } from 'vitest';
import { Pushing } from './Pushing';

class Dummy extends Char {}

let view: FakeView;
let ch: Dummy;

beforeEach(() => {
  view = new FakeView();
  resetLogic({ seed: 1, output: view });
  ch = new Dummy();
});

test('第一次行动时开始滑动并让世界停住，放完以后移走自己，再调用 next', () => {
  ch.spriteOrNull = new CharSprite(ch);
  const pushing = new Pushing(ch, 7, 9);
  Actor.add(pushing);
  const order: string[] = [];
  vi.spyOn(pushing, 'onRemove').mockImplementation(() => {
    order.push('remove');
  });
  vi.spyOn(pushing, 'next').mockImplementation(() => {
    order.push('next');
  });

  expect(view.events).toEqual([]);
  expect(pushing.act()).toBe(false);
  expect(view.events).toEqual([
    { kind: 'slide', char: ch.sprite.ref, from: 7, to: 9, seconds: 0.15, wait: 1 },
  ]);
  expect(Actor.all().has(pushing)).toBe(true);
  expect(order).toEqual([]);

  finishWait(1);
  expect(Actor.all().has(pushing)).toBe(false);
  expect(order).toEqual(['remove', 'next']);
});

test('再次行动时不重新滑动', () => {
  ch.spriteOrNull = new CharSprite(ch);
  const pushing = new Pushing(ch, 7, 9);
  pushing.act();
  expect(pushing.act()).toBe(false);
  expect(view.events).toHaveLength(1);
});

test('造的时候角色还没有登场，就直接移走自己，不停住世界，以后登场了也一样', () => {
  const pushing = new Pushing(ch, 7, 9);
  Actor.add(pushing);
  ch.spriteOrNull = new CharSprite(ch);
  expect(pushing.act()).toBe(true);
  expect(Actor.all().has(pushing)).toBe(false);
  expect(view.events).toEqual([]);
});

test('精灵已经从层里拿掉时，直接移走自己，不滑动', () => {
  ch.spriteOrNull = new CharSprite(ch);
  const pushing = new Pushing(ch, 7, 9);
  Actor.add(pushing);
  ch.sprite.vanish();
  view.events.length = 0;
  expect(pushing.act()).toBe(true);
  expect(Actor.all().has(pushing)).toBe(false);
  expect(view.events).toEqual([]);
});

test('die 以后逻辑层仍然发 slide（画面层会忽略已移除角色的滑动）', () => {
  ch.spriteOrNull = new CharSprite(ch);
  const pushing = new Pushing(ch, 7, 9);
  ch.sprite.die();
  expect(pushing.act()).toBe(false);
});
