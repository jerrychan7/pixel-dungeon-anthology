import { describe, expect, test } from 'vitest';
import { initialClass, newGameStep, startButtons } from './start-state';

const saved = { depth: 3, level: 4, challenges: true };

describe('选职业页的判断', () => {
  test('没解锁的女猎手没有按钮，即使有存档', () => {
    expect(startButtons('HUNTRESS', false, saved)).toEqual({ kind: 'locked' });
    expect(startButtons('HUNTRESS', true, null)).toEqual({ kind: 'new' });
    expect(startButtons('WARRIOR', false, null)).toEqual({ kind: 'new' });
  });

  test('有存档时写层数和等级', () => {
    expect(startButtons('MAGE', false, saved)).toEqual({
      kind: 'saved',
      summary: 'Depth: 3, level: 4',
      challenges: true,
    });
  });

  test('一开始选上次的职业', () => {
    expect(initialClass('ROGUE')).toBe('ROGUE');
    expect(initialClass(null)).toBe('WARRIOR');
    expect(initialClass('x')).toBe('WARRIOR');
  });

  test('开新局：有存档先确认，第一次玩看介绍', () => {
    expect(newGameStep(true, false, true)).toBe('confirm');
    expect(newGameStep(true, true, true)).toBe('intro');
    expect(newGameStep(false, false, false)).toBe('start');
  });
});
