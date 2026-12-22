// 覆盖：[Utils.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/utils/Utils.java#Utils,capitalize,format,VOWELS,indefinite)。

import { expect, test } from 'vitest';
import { Utils } from './Utils';

test('capitalize 只把第一个字符变成大写', () => {
  expect(Utils.capitalize('short sword')).toBe('Short sword');
  expect(Utils.capitalize('a')).toBe('A');
  expect(Utils.capitalize('ABC')).toBe('ABC');
  expect(Utils.capitalize('3 darts')).toBe('3 darts');
});

test('capitalize 遇到空字符串抛错', () => {
  expect(() => Utils.capitalize('')).toThrow(RangeError);
});

test('capitalize 在大写会变成多个字符时保留原字符', () => {
  expect(Utils.capitalize('ßa')).toBe('ßa');
});

test('format 按顺序填入 %s 和 %d', () => {
  expect(Utils.format('%s hit %s for %d', 'you', 'rat', 7)).toBe('you hit rat for 7');
  expect(Utils.format('depth%d.dat', -3)).toBe('depth-3.dat');
  expect(Utils.format('%s', 5)).toBe('5');
  // 排行榜用毫秒时间戳给存档文件起名，不能截断，也不能加千位分隔
  expect(Utils.format('game_%d.dat', 1700000000000)).toBe('game_1700000000000.dat');
});

test('format 的 %+d 对正数和零写加号，负数写减号', () => {
  expect(Utils.format('%+d %+d %+d', 2, 0, -2)).toBe('+2 +0 -2');
});

test('format 不会再次处理填进去的文本', () => {
  expect(Utils.format('%s %s', '%d', '$&')).toBe('%d $&');
});

test('format 的 null 写成 null', () => {
  expect(Utils.format('%s %d %+d', null, null, null)).toBe('null null null');
});

test('format 的参数不够时抛错，多出来时忽略', () => {
  expect(() => Utils.format('%s %s', 'a')).toThrow(RangeError);
  expect(Utils.format('%s', 'a', 'b')).toBe('a');
});

test('format 的 %d 收到小数或字符串时抛错', () => {
  expect(() => Utils.format('%d', 1.5)).toThrow(TypeError);
  expect(() => Utils.format('%d', NaN)).toThrow(TypeError);
  expect(() => Utils.format('%+d', '1')).toThrow(TypeError);
});

test('format 遇到不支持的占位符抛错', () => {
  expect(() => Utils.format('100%')).toThrow(RangeError);
  expect(() => Utils.format('%x', 1)).toThrow(RangeError);
});

test('indefinite 按首字母选冠词，不分大小写', () => {
  for (const noun of ['axe', 'orb', 'eye', 'imp', 'urn', 'Eye']) {
    expect(Utils.indefinite(noun)).toBe(`an ${noun}`);
  }
  expect(Utils.indefinite('rat')).toBe('a rat');
  expect(Utils.indefinite('yog')).toBe('a yog');
});

test('indefinite 遇到空字符串返回 a，后面没有空格', () => {
  expect(Utils.indefinite('')).toBe('a');
});
