// 覆盖：[BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#Font:209-209,Font:226-230,LATIN_UPPER,LATIN_FULL,texture,tracking,baseLine:220-220,autoUppercase,lineHeight,splitBy,colorMarked,get)。

import { expect, test } from 'vitest';
import { Bitmap } from '../textures/Bitmap';
import { SmartTexture } from '../textures/SmartTexture';
import { TextureCache } from '../textures/TextureCache';
import { Font } from './Font';

// 每个字符是一个像素：「#」是不透明的白，「.」是全 0，「~」是藏着颜色的透明像素。
const PIXELS: Record<string, number[]> = {
  '#': [255, 255, 255, 255],
  '.': [0, 0, 0, 0],
  '~': [255, 0, 255, 0],
};

function bitmap(...rows: string[]): Bitmap {
  const data = rows.flatMap((row) => row.split('').flatMap((pixel) => PIXELS[pixel] ?? []));
  return new Bitmap({ width: rows[0]?.length ?? 0, height: rows.length, data });
}

function textureOf(image: Bitmap): SmartTexture {
  return new SmartTexture(image.width, image.height, { kind: 'image', name: 'font.png' });
}

function font(image: Bitmap, chars: string, height?: number, color = 0): Font {
  return Font.colorMarked(textureOf(image), image, color, chars, height);
}

// 一个字在图上占的列：从第几列起，到第几列之前。
function columns(f: Font, char: string): [number, number] | null {
  const rect = f.get(char);
  return rect === null ? null : [rect.left * f.texture.width, rect.right * f.texture.width];
}

test('空格是左边的分隔列，每个字到下一列分隔色为止', () => {
  const f = font(bitmap('..##.#.#', '..#..#.#'), ' abc');
  expect(columns(f, ' ')).toEqual([0, 2]);
  expect(columns(f, 'a')).toEqual([2, 4]);
  expect(columns(f, 'b')).toEqual([5, 6]);
  expect(columns(f, 'c')).toEqual([7, 8]);
  expect(f.get('d')).toBeNull();
});

test('透明像素里藏着颜色也算分隔列', () => {
  const f = font(bitmap('~.##~#.#', '.~#.~#~#'), ' abc');
  expect(columns(f, ' ')).toEqual([0, 2]);
  expect(columns(f, 'a')).toEqual([2, 4]);
  expect(columns(f, 'b')).toEqual([5, 6]);
  expect(columns(f, 'c')).toEqual([7, 8]);
});

test('整列都是分隔色才算边界，只有一部分是不算', () => {
  const f = font(bitmap('.#.#.#..', '.##..#..'), ' ab');
  expect(columns(f, 'a')).toEqual([1, 4]);
  expect(columns(f, 'b')).toEqual([5, 6]);
});

test('相邻的两列分隔色，第二列算成下一个字的开头', () => {
  const f = font(bitmap('.#..#.#.'), ' abc');
  expect(columns(f, 'a')).toEqual([1, 2]);
  expect(columns(f, 'b')).toEqual([3, 5]);
  expect(columns(f, 'c')).toEqual([6, 7]);
});

test('最后一个字右边没有分隔列时，一直取到图的右边', () => {
  expect(columns(font(bitmap('.###'), ' a'), 'a')).toEqual([1, 4]);
});

test('字符表里的空格跳过，不占图上的位置', () => {
  const f = font(bitmap('.#.#'), 'a b');
  expect(columns(f, ' ')).toEqual([0, 1]);
  expect(columns(f, 'a')).toEqual([1, 2]);
  expect(columns(f, 'b')).toEqual([3, 4]);
});

test('给了高度时只看上面几行，每个字也只取这么高', () => {
  const f = font(bitmap('.#.#', '.#.#', '####', '####'), ' ab', 2);
  expect(columns(f, 'b')).toEqual([3, 4]);
  expect(f.get('b')).toMatchObject({ top: 0, bottom: 0.5 });
  expect(f.get(' ')).toMatchObject({ top: 0, bottom: 0.5 });
  expect(f.lineHeight).toBe(2);
  expect(f.baseLine).toBe(2);
});

test('不给高度时用整张图的高；字距默认是 0', () => {
  const f = font(bitmap('.#', '.#', '.#', '.#'), ' a');
  expect(f.get('a')).toMatchObject({ top: 0, bottom: 1 });
  expect(f.lineHeight).toBe(4);
  expect(f.baseLine).toBe(4);
  expect(f.tracking).toBe(0);
});

test('分隔色可以不是透明，写成有符号整数也认得', () => {
  const image = bitmap('#.#.', '#.#.');
  expect(columns(font(image, ' ab', 2, 0xffffffff), 'b')).toEqual([3, 4]);
  expect(columns(font(image, ' ab', 2, -1), 'b')).toEqual([3, 4]);
});

test('整张图都是分隔色时，空格和图一样宽', () => {
  expect(columns(font(bitmap('....'), ' '), ' ')).toEqual([0, 4]);
});

test('高度超出图片、字符表是空的，都抛错', () => {
  expect(() => font(bitmap('.#'), ' a', 2)).toThrow(RangeError);
  expect(() => font(bitmap('.#'), '')).toThrow('字符表');
});

test('只有字符表正好是 LATIN_UPPER 时才自动转大写', () => {
  // 每个字一列，中间隔一列。
  const image = bitmap(`.${'#.'.repeat(Font.LATIN_FULL.length)}`);
  const upper = font(image, Font.LATIN_UPPER);
  expect(upper.autoUppercase).toBe(true);
  expect(upper.get('a')).toBe(upper.get('A'));
  expect(upper.get('a')).not.toBeNull();

  const full = font(image, Font.LATIN_FULL);
  expect(full.autoUppercase).toBe(false);
  expect(full.get('a')).not.toBeNull();
  expect(full.get('a')).not.toBe(full.get('A'));
  expect(font(image, ' AB').get('a')).toBeNull();
});

test('两张字符表按字符编码从空格起连续排列', () => {
  const codes = (chars: string): number[] => chars.split('').map((char) => char.charCodeAt(0));
  const range = (last: number): number[] => Array.from({ length: last - 31 }, (_, i) => i + 32);
  expect(codes(Font.LATIN_UPPER)).toEqual(range(0x5a));
  expect(codes(Font.LATIN_FULL)).toEqual(range(0x7f));
});

test('贴图可以用登记的名字取；整张贴图仍然登记在 null 上', () => {
  const image = bitmap('.#');
  const texture = textureOf(image);
  TextureCache.add('font-by-name.png', texture);
  const f = Font.colorMarked('font-by-name.png', image, 0, ' a');
  expect(f.texture).toBe(texture);
  expect(f.get(null)).toMatchObject({ left: 0, top: 0, right: 1, bottom: 1 });
});

test('贴图和位图大小不同时抛错', () => {
  const texture = textureOf(bitmap('.#'));
  expect(() => Font.colorMarked(texture, bitmap('.#.'), 0, ' a')).toThrow('不是同一张图');
  expect(() => Font.colorMarked(texture, bitmap('.#', '.#'), 0, ' a')).toThrow('不是同一张图');
});
