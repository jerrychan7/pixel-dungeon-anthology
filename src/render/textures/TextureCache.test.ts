// 覆盖：[TextureCache.java](/pd.ignore/original/PD-classes/com/watabou/gltextures/TextureCache.java#TextureCache,all,createSolid,add,get,contains)。

import { expect, test } from 'vitest';
import { SmartTexture } from './SmartTexture';
import { TextureCache } from './TextureCache';

function image(name: string): SmartTexture {
  return new SmartTexture(16, 16, { kind: 'image', name });
}

test('按文件名登记和取出', () => {
  const texture = image('a.png');
  expect(TextureCache.contains('a.png')).toBe(false);
  TextureCache.add('a.png', texture);
  expect(TextureCache.contains('a.png')).toBe(true);
  expect(TextureCache.get('a.png')).toBe(texture);
});

test('可以用类当键，不同的类互不相干', () => {
  class Fog {}
  class Halo {}
  const texture = image('fog');
  TextureCache.add(Fog, texture);
  expect(TextureCache.get(Fog)).toBe(texture);
  expect(TextureCache.contains(Halo)).toBe(false);
  expect(() => TextureCache.get(Halo)).toThrow('Halo');
});

test('再次登记同一个键会换成新的', () => {
  const second = image('b.png');
  TextureCache.add('b.png', image('b.png'));
  TextureCache.add('b.png', second);
  expect(TextureCache.get('b.png')).toBe(second);
});

test('传贴图本身时原样返回，不登记', () => {
  const texture = image('c.png');
  expect(TextureCache.get(texture)).toBe(texture);
  expect(TextureCache.contains('c.png')).toBe(false);
});

test('没有登记的名字抛错，消息里有名字', () => {
  expect(() => TextureCache.get('missing.png')).toThrow('missing.png');
});

test('同一个颜色共用一张纯色图', () => {
  const red = TextureCache.createSolid(0xffcc0000);
  expect(red).toMatchObject({ width: 1, height: 1, source: { kind: 'solid', color: 0xffcc0000 } });
  expect(TextureCache.createSolid(0xffcc0000)).toBe(red);
  expect(TextureCache.createSolid(0xff00cc00)).not.toBe(red);
});

test('写成有符号整数的颜色和无符号的是同一个', () => {
  const signed = TextureCache.createSolid(0xff123456 | 0);
  expect(signed.source).toEqual({ kind: 'solid', color: 0xff123456 });
  expect(TextureCache.createSolid(0xff123456)).toBe(signed);
});
