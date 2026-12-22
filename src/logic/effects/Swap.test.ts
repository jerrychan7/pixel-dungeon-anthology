// 覆盖：[Swap.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/effects/Swap.java#Swap,ch1,ch2,eff1,eff2,delay,act,finish)。

import { Actor } from '@logic/actors/Actor';
import { Char } from '@logic/actors/Char';
import { CharSprite } from '@logic/actors/CharSprite';
import { Dungeon } from '@logic/Dungeon';
import { FakeView } from '@logic/testing/FakeView';
import { resetLogic } from '@logic/testing/reset-logic';
import { finishWait } from '@logic/waits';
import { beforeEach, expect, test, vi } from 'vitest';
import { Swap } from './Swap';

class Dummy extends Char {}

let view: FakeView;
let order: string[] = [];

function dummy(name: string, pos: number, isMob: boolean): Dummy {
  const ch = new Dummy();
  ch.name = name;
  ch.pos = pos;
  ch.spriteOrNull = new CharSprite(ch);
  vi.spyOn(ch, 'isMob').mockReturnValue(isMob);
  return ch;
}

beforeEach(() => {
  view = new FakeView();
  resetLogic({ seed: 1, output: view });
  order = [];
  // 只看踩了哪一格、按什么身份踩，不测 Level 自己。
  Reflect.set(Dungeon, 'levelOrNull', {
    press: (cell: number, ch: Char) => {
      order.push(`press ${ch.name} ${cell}`);
    },
    mobPress: (ch: Char) => {
      order.push(`mobPress ${ch.name} ${ch.pos}`);
    },
  });
  vi.spyOn(Dungeon, 'observe').mockImplementation(() => {
    order.push('observe');
  });
});

function swap(ch1: Char, ch2: Char): Swap {
  const result = new Swap(ch1, ch2);
  Actor.add(result);
  vi.spyOn(result, 'onRemove').mockImplementation(() => {
    order.push('remove');
  });
  vi.spyOn(result, 'next').mockImplementation(() => {
    order.push(`next ${ch1.pos} ${ch2.pos}`);
  });
  return result;
}

test('造的时候两个角色就开始滑动，时长按距离算，再放声音；轮到自己时只停住世界', () => {
  const hero = dummy('hero', 100, false);
  const rat = dummy('rat', 103, true);
  const swapping = swap(hero, rat);
  const seconds = 3 * 0.1;
  expect(view.events).toEqual([
    { kind: 'slide', char: hero.sprite.ref, from: 100, to: 103, seconds, wait: 1 },
    { kind: 'slide', char: rat.sprite.ref, from: 103, to: 100, seconds, wait: 2 },
    { kind: 'sound', name: 'snd_teleport.mp3' },
  ]);
  expect(swapping.act()).toBe(false);
  expect(view.events).toHaveLength(3);
});

test('两个都滑到以后：移走自己、next、换位、依次踩格子、更新视野', () => {
  const hero = dummy('hero', 100, false);
  const rat = dummy('rat', 103, true);
  Reflect.set(Dungeon, 'heroOrNull', hero);
  const swapping = swap(hero, rat);

  finishWait(2);
  expect(order).toEqual([]);
  expect([hero.pos, rat.pos]).toEqual([100, 103]);
  expect(Actor.all().has(swapping)).toBe(true);

  finishWait(1);
  expect(order).toEqual([
    'remove',
    'next 100 103',
    'press hero 103',
    'mobPress rat 100',
    'observe',
  ]);
  expect(Actor.all().has(swapping)).toBe(false);
});

test('飞着的不踩格子；英雄是第二个时也更新视野', () => {
  const rat = dummy('rat', 100, true);
  const hero = dummy('hero', 103, false);
  rat.flying = true;
  Reflect.set(Dungeon, 'heroOrNull', hero);
  swap(rat, hero);
  finishWait(1);
  finishWait(2);
  expect(order).toEqual(['remove', 'next 100 103', 'press hero 100', 'observe']);
});

test('两个都不是英雄时不更新视野', () => {
  Reflect.set(Dungeon, 'heroOrNull', dummy('hero', 5, false));
  swap(dummy('a', 100, true), dummy('b', 103, true));
  finishWait(1);
  finishWait(2);
  expect(order).toEqual(['remove', 'next 100 103', 'mobPress a 103', 'mobPress b 100']);
});
