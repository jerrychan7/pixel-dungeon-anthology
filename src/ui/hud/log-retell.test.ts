// 换语言以后日志面板重写已有的段落。新写的。

import { GLog } from '@logic/GLog';
import { t } from '@logic/actors/i18n';
import { Rat } from '@logic/actors/mobs/Rat';
import { useTestLanguage } from '@logic/testing/use-language';
import { setLanguage } from '@shared/i18n';
import type { LanguageCode } from '@shared/languages';
import { flush } from 'solid-js';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { MAX_LINES, type LogEntry } from './log-lines';
import {
  listenToLog,
  logEntries,
  MAX_RECEIVED,
  measureLogOnScreen,
  newLogLine,
  retellLog,
  wipeLog,
} from './log-store';

// 一行放 60 个字符。
const linesOf = (text: string): number => Math.max(1, Math.ceil(text.length / 60));

let stop = () => {};
let unmeasure = () => {};

beforeEach(() => {
  GLog.update.removeAll();
  wipeLog();
  unmeasure = measureLogOnScreen(linesOf);
  stop = listenToLog();
});

afterEach(() => {
  stop();
  wipeLog();
  unmeasure();
  setLanguage('en');
});

function shown(): readonly LogEntry[] {
  flush();
  return logEntries();
}

// 几句同色的接成一段，中间换段、换颜色。
function play(): void {
  const rat = new Rat();
  GLog.i(() => t('Char.hit', { attacker: rat.name, defender: rat.name }));
  GLog.i(() => t('Char.defeat', { attacker: rat.name, defender: rat.name }));
  newLogLine();
  GLog.n(() => t('Char.kill', { name: rat.name }));
  GLog.i(() => t('Char.outOfParalysis', { name: rat.name }));
  GLog.i(() => t('Char.youMissed', { enemy: rat.name, verb: rat.defenseVerb() }));
}

function switchTo(code: LanguageCode): void {
  useTestLanguage(code);
  retellLog();
}

function writtenIn(code: LanguageCode): readonly LogEntry[] {
  wipeLog();
  useTestLanguage(code);
  play();
  return shown();
}

const CHECKED = ['en', 'zh-Hans', 'ar', 'de'] as const;

test.each(CHECKED.flatMap((from) => CHECKED.map((to) => [from, to] as const)))(
  '%s 里写下的日志换到 %s，和直接用它写的一样，不超过三行',
  (from, to) => {
    const direct = writtenIn(to);
    writtenIn(from);
    switchTo(to);
    expect(shown()).toEqual(direct);
    expect(direct.length).toBeGreaterThan(0);
    expect(direct.reduce((sum, entry) => sum + linesOf(entry.text), 0)).toBeLessThanOrEqual(
      MAX_LINES,
    );
  },
);

test('英文换到中文再换回来是原文', () => {
  const before = writtenIn('en');
  switchTo('zh-Hans');
  expect(shown()).not.toEqual(before);
  switchTo('en');
  expect(shown()).toEqual(before);
});

test('换语言以后接着写，和一直用这种语言写的一样', () => {
  wipeLog();
  useTestLanguage('zh-Hans');
  play();
  GLog.i(() => t('Char.outOfParalysis', { name: 'x' }));
  const direct = shown();
  writtenIn('en');
  switchTo('zh-Hans');
  GLog.i(() => t('Char.outOfParalysis', { name: 'x' }));
  expect(shown()).toEqual(direct);
});

test('画面还没重建好时换语言，日志元素建好后按它量的行数再写一遍', () => {
  const direct = writtenIn('zh-Hans');
  writtenIn('en');
  unmeasure();
  switchTo('zh-Hans');
  unmeasure = measureLogOnScreen(linesOf);
  expect(shown()).toEqual(direct);
});

test('没换过语言时，日志元素重建不改已有的段落', () => {
  const before = writtenIn('en');
  unmeasure = measureLogOnScreen(() => 3);
  expect(shown()).toEqual(before);
});

test('清空以后换语言，旧句子不会回来', () => {
  writtenIn('en');
  wipeLog();
  switchTo('zh-Hans');
  expect(shown()).toEqual([]);
});

test('记下的消息条数有上限', () => {
  useTestLanguage('en');
  let rewritten = 0;
  for (let index = 0; index < MAX_RECEIVED * 3; index += 1) {
    newLogLine();
    GLog.i(() => `line ${index}`);
  }
  GLog.update.add({
    onSignal: () => {
      rewritten += 1;
    },
  });
  unmeasure = measureLogOnScreen((text) => {
    rewritten += 1;
    return linesOf(text);
  });
  retellLog();
  // 每重写一条量几次行数，总次数不随写过的条数增长。
  expect(rewritten).toBeLessThan(MAX_RECEIVED * 6);
  expect(shown()).toHaveLength(MAX_LINES);
});

test('换到折行更多的宽度和字体时立刻裁到三行', () => {
  const before = writtenIn('en');
  unmeasure();
  unmeasure = measureLogOnScreen((text) => linesOf(text) * 2);
  switchTo('en');
  expect(shown().length).toBeLessThan(before.length);
});

test('记不下拼法的句子换语言以后保留原来的字、语言和方向，不和新语言的句子接在一段', () => {
  useTestLanguage('en');
  GLog.update.dispatch({ kind: 'info', text: 'kept as written' });
  switchTo('ar');
  GLog.i(() => t('Char.outOfParalysis', { name: 'x' }));
  expect(shown().map(({ lang, dir, text }) => [lang, dir, text])).toEqual([
    ['en', 'ltr', 'Kept as written.'],
    ['ar', 'rtl', expect.stringContaining('X')],
  ]);
});
