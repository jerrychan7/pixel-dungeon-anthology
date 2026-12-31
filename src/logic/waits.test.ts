import { beforeEach, expect, test } from 'vitest';
import { resetAll } from './reset';
import {
  clearWaits,
  finishWait,
  interruptMove,
  isAnimating,
  isMoving,
  waitFor,
  waitForMove,
} from './waits';

let done: string[] = [];
const log = (text: string) => () => {
  done.push(text);
};

beforeEach(() => {
  resetAll();
  done = [];
});

test('交还时执行对应的后续规则，次序由交还的先后决定', () => {
  const a = waitFor(log('a'));
  const b = waitFor(log('b'));
  expect(done).toEqual([]);
  finishWait(b);
  finishWait(a);
  expect(done).toEqual(['b', 'a']);
});

test('交还两次、交还不认识的编号都不做事', () => {
  const a = waitFor(log('a'));
  finishWait(a);
  finishWait(a);
  finishWait(a + 1000);
  expect(done).toEqual(['a']);
});

test('后续规则里可以再等，抛错时编号也已经用掉', () => {
  let second = 0;
  const first = waitFor(() => {
    second = waitFor(log('second'));
  });
  finishWait(first);
  finishWait(second);
  expect(done).toEqual(['second']);

  const broken = waitFor(() => {
    throw new Error('坏了');
  });
  expect(() => {
    finishWait(broken);
  }).toThrow('坏了');
  finishWait(broken);
});

test('清空以后后续规则不执行，新的编号仍然比旧的大', () => {
  const old = waitFor(log('old'));
  waitForMove(1);
  clearWaits();
  expect(isMoving(1)).toBe(false);
  const fresh = waitFor(log('fresh'));
  expect(fresh).toBeGreaterThan(old);
  finishWait(old);
  expect(done).toEqual([]);
});

test('测试的重置清掉等待，编号从头数', () => {
  const first = waitFor(log('a'));
  waitFor(log('b'));
  resetAll();
  finishWait(first);
  expect(waitFor(log('c'))).toBe(first);
  finishWait(first);
  expect(done).toEqual(['c']);
});

test('移动的编号交还以前算在移动，各个角色分开算', () => {
  expect(isMoving(1)).toBe(false);
  const wait = waitForMove(1);
  expect(isMoving(1)).toBe(true);
  expect(isMoving(2)).toBe(false);
  finishWait(wait);
  expect(isMoving(1)).toBe(false);
});

test('被新的移动顶掉的旧编号交还时，仍然算在移动', () => {
  const first = waitForMove(1);
  const second = waitForMove(1);
  finishWait(first);
  expect(isMoving(1)).toBe(true);
  finishWait(second);
  expect(isMoving(1)).toBe(false);
});

test('中断以后不算在移动，以后交还旧编号不影响新的移动', () => {
  const old = waitForMove(1);
  interruptMove(1);
  interruptMove(2);
  expect(isMoving(1)).toBe(false);
  waitForMove(1);
  finishWait(old);
  expect(isMoving(1)).toBe(true);
});

test('还有没交还的编号时算在放动画，清空以后不算', () => {
  expect(isAnimating()).toBe(false);
  const a = waitFor(log('a'));
  expect(isAnimating()).toBe(true);
  finishWait(a);
  expect(isAnimating()).toBe(false);
  waitFor(log('b'));
  clearWaits();
  expect(isAnimating()).toBe(false);
});

test('同一个角色的新移动顶掉旧的：只交还新的就算放完了', () => {
  waitForMove(1);
  const latest = waitForMove(1);
  expect(isAnimating()).toBe(true);
  finishWait(latest);
  expect(isAnimating()).toBe(false);
});
