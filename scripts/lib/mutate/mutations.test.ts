import { describe, expect, it } from 'vitest';
import { applyMutation, mutationProblem, parseMutations } from './mutations.ts';

describe('parseMutations', () => {
  it('读出每条改法', () => {
    expect(parseMutations('[{"from":"a","to":"b"}]')).toEqual([{ from: 'a', to: 'b' }]);
  });

  it('不是数组、是空数组、形状不对时抛错', () => {
    expect(() => parseMutations('{}')).toThrow('不为空的 JSON 数组');
    expect(() => parseMutations('[]')).toThrow('不为空的 JSON 数组');
    expect(() => parseMutations('[{"from":"a","to":"b"},{"from":"a"}]')).toThrow('第 2 条');
    expect(() => parseMutations('[["a","b"]]')).toThrow('第 1 条');
    expect(() => parseMutations('不是 JSON')).toThrow(SyntaxError);
  });
});

describe('mutationProblem', () => {
  it('原文恰好出现一次时能用', () => {
    expect(mutationProblem('a + b', { from: '+', to: '-' })).toBeNull();
  });

  it('原文为空、没变化、找不到、出现多次时说明原因', () => {
    expect(mutationProblem('a', { from: '', to: 'b' })).toContain('空');
    expect(mutationProblem('a', { from: 'a', to: 'a' })).toContain('一样');
    expect(mutationProblem('a', { from: 'b', to: 'c' })).toContain('找不到');
    expect(mutationProblem('a a', { from: 'a', to: 'c' })).toContain('2 次');
    expect(mutationProblem('f(((a)))', { from: '((', to: '(' })).toContain('2 次');
  });
});

describe('applyMutation', () => {
  it('改成的内容里有 $& 时原样放进去', () => {
    expect(applyMutation('x = a;', { from: 'a', to: '$&$1' })).toBe('x = $&$1;');
  });
});
