import type { EnemyView } from '@logic/queries/hud';
import { describe, expect, it, vi } from 'vitest';
import { setLanguage } from '@shared/i18n';
import {
  avatarFrame,
  compassAngle,
  fadedBuffs,
  pickTarget,
  portrait,
  longPressUnlessDisabled,
  ratio,
  toolsEnabled,
} from './hud-data';
import { appendMessage, breakLine, EMPTY_LOG, sentence, type LogState } from './log-lines';

const enemy = (char: number): EnemyView => ({ char, look: { kind: 'rat' }, cell: char });

describe('排版数据', () => {
  it('头像的样子按生命比例分三种', () => {
    expect([portrait(0, 20), portrait(4, 20), portrait(5, 20)]).toEqual([
      'dead',
      'bleeding',
      'normal',
    ]);
    expect(ratio(30, 20)).toBe(1);
    expect(ratio(5, 0)).toBe(0);
    expect(avatarFrame(2)).toEqual({ x: 12, y: 30, width: 12, height: 15 });
  });

  it('工具栏：没准备好都不能点，死了只有背包能点', () => {
    expect(toolsEnabled(true, true)).toEqual({ actions: true, inventory: true });
    expect(toolsEnabled(false, true)).toEqual({ actions: false, inventory: false });
    expect(toolsEnabled(false, false)).toEqual({ actions: false, inventory: true });
  });

  it('指南针正上方是 0 度，顺时针增大', () => {
    expect(compassAngle({ x: 0, y: 0 }, { x: 0, y: -5 })).toBe(0);
    expect(compassAngle({ x: 0, y: 0 }, { x: 5, y: 0 })).toBe(90);
  });

  it('消失的状态图标带着原来的位置；同图标还在一个时不算消失', () => {
    const fire = { icon: 2, name: 'Burning' };
    const poison = { icon: 3, name: 'Poisoned' };
    expect(fadedBuffs([fire, poison], [fire])).toEqual([{ index: 1, buff: poison }]);
    expect(fadedBuffs([fire, fire], [fire])).toEqual([]);
  });
});

describe('挑攻击目标', () => {
  it('原目标还在就不变，不取随机数', () => {
    const random = (): number => {
      throw new Error('不该取随机数');
    };
    expect(pickTarget(2, [enemy(1), enemy(2)], random)?.char).toBe(2);
  });

  it('原目标不在就随机挑，没有敌人是 null', () => {
    expect(pickTarget(9, [enemy(1), enemy(2)], () => 0.9)?.char).toBe(2);
    expect(pickTarget(1, [], () => 0)).toBeNull();
  });
});

describe('日志合并', () => {
  // 每 10 个字符算一行。
  const linesOf = (text: string) => Math.ceil(text.length / 10);
  const add = (state: LogState, text: string, kind: 'info' | 'negative' = 'info') =>
    appendMessage(state, { kind, text }, linesOf);

  it('首字母大写，没有标点就补句点', () => {
    expect(sentence('hello')).toBe('Hello.');
    expect(sentence('hello!')).toBe('Hello!');
  });

  it('中文喊话以引号结尾时不补句号，后面的句子直接接上', () => {
    setLanguage('zh-Hans');
    for (const quote of ['“我可不是在睡觉！”', '「走开。」', '『走开』']) {
      expect(sentence(`鼠王：${quote}`)).toBe(`鼠王：${quote}`);
    }
    const one = add(EMPTY_LOG, '鼠王：“走开！”');
    expect(add(one, '你走开了').entries.map((e) => e.text)).toEqual(['鼠王：“走开！”你走开了。']);
    setLanguage('en');
  });

  it('中文和日文以一个省略号结尾时直接接下一句，别的语言隔一个空格', () => {
    const joined = (before: string): string | undefined =>
      add(add(EMPTY_LOG, before), 'go').entries[0]?.text;
    expect(joined('毒で死んだ…')).toBe('毒で死んだ…Go.');
    expect(joined('You died…')).toBe('You died… Go.');
  });

  it('别的语言以引号结尾时不补句号，后面的句子照样隔一个空格', () => {
    for (const quote of ['„Halt“', '«Halt»', '”Halt”']) {
      expect(sentence(quote)).toBe(quote);
      expect(add(add(EMPTY_LOG, quote), 'go').entries.map((e) => e.text)).toEqual([`${quote} Go.`]);
    }
  });

  it('颜色相同接在后面，颜色不同或断开后另起一段', () => {
    const one = add(EMPTY_LOG, 'a');
    expect(add(one, 'b').entries.map((e) => e.text)).toEqual(['A. B.']);
    expect(add(one, 'b', 'negative').entries).toHaveLength(2);
    expect(add(breakLine(one), 'b').entries).toHaveLength(2);
  });

  it('超过三行从最旧的整段去掉', () => {
    let state = add(EMPTY_LOG, 'first one', 'info');
    state = add(state, 'second message here', 'negative');
    state = add(state, 'third', 'info');
    expect(state.entries.map((e) => e.text)).toEqual(['Second message here.', 'Third.']);
  });

  it('一段超过三行时整段去掉，之后能重新开始', () => {
    const state = add(EMPTY_LOG, 'x'.repeat(40));
    expect(state).toEqual(EMPTY_LOG);
  });
});

it('不能点的工具按钮和快捷栏格子，长按不做事也不算处理过', () => {
  const run = vi.fn();
  expect(longPressUnlessDisabled(true, run)).toBe(false);
  expect(run).not.toHaveBeenCalled();
  expect(longPressUnlessDisabled(false, run)).toBe(true);
  expect(run).toHaveBeenCalledTimes(1);
});

it('换语言以后写的句子不接在另一种语言的段落后面', () => {
  const one = () => 1;
  const english = appendMessage(EMPTY_LOG, { kind: 'info', text: 'first' }, one);
  setLanguage('ar');
  const both = appendMessage(english, { kind: 'info', text: 'ثانيا' }, one);
  setLanguage('en');
  expect(both.entries.map(({ lang, dir, text }) => [lang, dir, text])).toEqual([
    ['en', 'ltr', 'First.'],
    ['ar', 'rtl', 'ثانيا.'],
  ]);
});
