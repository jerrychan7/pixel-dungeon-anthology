// 覆盖：[GLog.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/GLog.java#GLog,POSITIVE,NEGATIVE,WARNING,HIGHLIGHT,update,i,p,n,w,h)。

import { afterEach, beforeEach, expect, test } from 'vitest';
import { GLog, type LogMessage } from './GLog';

let messages: LogMessage[] = [];

beforeEach(() => {
  messages = [];
  GLog.update.add({
    onSignal: ({ kind, text }) => {
      messages.push({ kind, text });
    },
  });
});

afterEach(() => {
  GLog.update.removeAll();
});

test('五个方法各自发出对应的种类，文本不带前缀', () => {
  GLog.i(() => 'a');
  GLog.p(() => 'b');
  GLog.n(() => 'c');
  GLog.w(() => 'd');
  GLog.h(() => 'e');
  expect(messages).toEqual([
    { kind: 'info', text: 'a' },
    { kind: 'positive', text: 'b' },
    { kind: 'negative', text: 'c' },
    { kind: 'warning', text: 'd' },
    { kind: 'highlight', text: 'e' },
  ]);
});

test('五个方法都会把参数填进文本', () => {
  GLog.i(() => '%s %d', 'a', 1);
  GLog.p(() => '%s %d', 'b', 2);
  GLog.n(() => '%s %d', 'c', 3);
  GLog.w(() => '%s %d', 'd', 4);
  GLog.h(() => '%s %d', 'e', 5);
  expect(messages.map((message) => message.text)).toEqual(['a 1', 'b 2', 'c 3', 'd 4', 'e 5']);
});

test('没有参数时不格式化，百分号原样保留', () => {
  GLog.i(() => '100% %s');
  GLog.w(() => '50%');
  expect(messages.map((message) => message.text)).toEqual(['100% %s', '50%']);
});

test('没有监听者时发消息不报错，之后登记的监听者也收不到', () => {
  GLog.update.removeAll();
  GLog.i(() => 'lost');
  GLog.update.add({
    onSignal: ({ kind, text }) => {
      messages.push({ kind, text });
    },
  });
  expect(messages).toEqual([]);
});

test('写日志的函数里再发日志会抛错，之后照常能发', () => {
  expect(() => {
    GLog.i(() => {
      GLog.i(() => 'inner');
      return 'outer';
    });
  }).toThrow('不能再调用 GLog');
  GLog.i(() => 'after');
  expect(messages.map((message) => message.text)).toEqual(['after']);
});
