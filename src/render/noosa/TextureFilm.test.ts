// 覆盖：[TextureFilm.java](/pd.ignore/original/PD-classes/com/watabou/noosa/TextureFilm.java#TextureFilm,FULL,texWidth,texHeight,frames,add,get,width,height)。

import { RectF } from '@shared/RectF';
import { expect, test } from 'vitest';
import { SmartTexture } from '../textures/SmartTexture';
import { TextureCache } from '../textures/TextureCache';
import { TextureFilm } from './TextureFilm';

function texture(width: number, height: number): SmartTexture {
  return new SmartTexture(width, height, { kind: 'image', name: 'film.png' });
}

function edges(rect: RectF | null): number[] | null {
  return rect === null ? null : [rect.left, rect.top, rect.right, rect.bottom];
}

test('只传贴图时只有整张一格，键是 null', () => {
  const film = new TextureFilm(texture(64, 32));
  expect(edges(film.get(null))).toEqual([0, 0, 1, 1]);
  expect(film.get(0)).toBeNull();
});

test('从左到右、从上到下编号', () => {
  const film = new TextureFilm(texture(64, 32), 16, 16);
  expect(edges(film.get(0))).toEqual([0, 0, 0.25, 0.5]);
  expect(edges(film.get(1))).toEqual([0.25, 0, 0.5, 0.5]);
  expect(edges(film.get(4))).toEqual([0, 0.5, 0.25, 1]);
  expect(edges(film.get(7))).toEqual([0.75, 0.5, 1, 1]);
  expect(film.get(8)).toBeNull();
  expect(film.get(null)).toBeNull();
});

test('除不尽的边角丢掉，每格仍然按像素宽高取', () => {
  // 和螃蟹、老鼠这类图一样：格子的宽高不能整除贴图。64 ÷ 12 得 5 列，32 ÷ 15 得 2 行。
  const film = new TextureFilm(texture(64, 32), 12, 15);
  expect(edges(film.get(5))).toEqual([0, 15 / 32, 12 / 64, 30 / 32]);
  expect(edges(film.get(9))).toEqual([48 / 64, 15 / 32, 60 / 64, 30 / 32]);
  expect(film.get(10)).toBeNull();
});

test('剩下的边角超过半格也不算一格', () => {
  const film = new TextureFilm(texture(64, 32), 22, 20);
  expect(edges(film.get(1))).toEqual([22 / 64, 0, 44 / 64, 20 / 32]);
  expect(film.get(2)).toBeNull();
});

test('省略高度时用整张贴图的高', () => {
  const film = new TextureFilm(texture(64, 32), 16);
  expect(edges(film.get(3))).toEqual([0.75, 0, 1, 1]);
  expect(film.get(4)).toBeNull();
});

test('可以传登记过的名字', () => {
  TextureCache.add('film-by-name.png', texture(32, 16));
  const film = new TextureFilm('film-by-name.png', 16, 16);
  expect(edges(film.get(1))).toEqual([0.5, 0, 1, 1]);
});

test('从另一张切图表的一格里再切，编号从 0 重新开始', () => {
  // 和英雄的图一样：先按护甲等级切成行，再把一行切成帧。
  const tiers = new TextureFilm(texture(64, 64), 64, 15);
  const film = new TextureFilm(tiers, 2, 12, 15);
  expect(edges(film.get(0))).toEqual([0, 30 / 64, 12 / 64, 45 / 64]);
  expect(edges(film.get(4))).toEqual([48 / 64, 30 / 64, 60 / 64, 45 / 64]);
  expect(film.get(5)).toBeNull();
  expect(film.width(film.get(0) ?? new RectF(0, 0, 0, 0))).toBe(12);
});

test('再切时左边不为 0 的一格，横向也要平移，里面可以有好几行', () => {
  const film = new TextureFilm(new TextureFilm(texture(64, 64), 32, 32), 3, 16, 8);
  expect(edges(film.get(0))).toEqual([0.5, 0.5, 0.75, 0.625]);
  expect(edges(film.get(7))).toEqual([0.75, 0.875, 1, 1]);
  expect(film.get(8)).toBeNull();
});

test('再切时那一格没有登记过，抛错', () => {
  const tiers = new TextureFilm(texture(64, 64), 64, 15);
  expect(() => new TextureFilm(tiers, 4, 12, 15)).toThrow('「4」');
});

test.each([
  [0, 16],
  [16, 0],
  [1.5, 16],
  [Number.NaN, 16],
])('格子的宽高是 %d×%d 时抛错，不会一直循环', (width, height) => {
  expect(() => new TextureFilm(texture(64, 32), width, height)).toThrow(RangeError);
});

test('add 登记的就是传进来的对象，数字和同样写法的字符是两个键', () => {
  const film = new TextureFilm(texture(64, 32));
  const rect = new RectF(0, 0, 0.5, 0.25);
  film.add('1', rect);
  expect(film.get('1')).toBe(rect);
  expect(film.get(1)).toBeNull();
  expect(film.width(rect)).toBe(32);
  expect(film.height(rect)).toBe(8);
});
