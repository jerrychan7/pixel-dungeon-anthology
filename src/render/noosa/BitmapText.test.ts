// 覆盖：[BitmapText.java](/pd.ignore/original/PD-classes/com/watabou/noosa/BitmapText.java#BitmapText,text,font,vertices,quads,realLength,dirty,destroy,updateMatrix,draw,updateVertices,measure,baseLine:188-190)。

import { RectF } from '@shared/RectF';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { type RecordedDraw, RecordingRenderer } from '../recording-renderer';
import { Bitmap } from '../textures/Bitmap';
import { SmartTexture } from '../textures/SmartTexture';
import { BitmapText } from './BitmapText';
import { Camera } from './Camera';
import { Font } from './Font';
import { Group } from './Group';

// 16×4 的字体图：空格宽 1，a 在第 1 列、宽 2，b 在第 4 列、宽 3，c 在第 8 列、宽 8。
function makeFont(tracking = 0): Font {
  const row = '.##.###.########'.split('');
  const data = Array.from({ length: 4 }, () => row)
    .flat()
    .flatMap((pixel) => (pixel === '#' ? [255, 255, 255, 255] : [0, 0, 0, 0]));
  const texture = new SmartTexture(16, 4, { kind: 'image', name: 'font.png' });
  const font = Font.colorMarked(texture, new Bitmap({ width: 16, height: 4, data }), 0, ' abc');
  font.tracking = tracking;
  return font;
}

let renderer: RecordingRenderer;

beforeEach(() => {
  renderer = new RecordingRenderer();
  Camera.main = new Camera(0, 0, 100, 100, 1);
});

afterEach(() => {
  Camera.main = null;
});

type QuadRecord = Extract<RecordedDraw, { kind: 'quad' }>;

function draw(target: BitmapText | Group): QuadRecord[] {
  renderer.beginFrame(100, 100);
  target.draw(renderer);
  renderer.endFrame();
  return renderer.draws.map((record) => {
    if (record.kind !== 'quad') {
      throw new Error('文字只应当用 drawQuad 画。');
    }
    return record;
  });
}

// 每个字：画在哪里、多大，取图上从第几列到第几列。
function glyphs(records: QuadRecord[]): number[][] {
  return records.map((r) => [r.x, r.y, r.width, r.height, r.uv.left * 16, r.uv.right * 16]);
}

test('三种构造', () => {
  const font = makeFont();
  const empty = new BitmapText();
  expect([empty.text(), empty.font()]).toEqual(['', null]);
  const withFont = new BitmapText(font);
  expect(withFont.text()).toBe('');
  expect(withFont.font()).toBe(font);
  const both = new BitmapText('ab', font);
  expect(both.text()).toBe('ab');
  expect(both.font()).toBe(font);
  expect([both.x, both.y, both.width, both.height, both.realLength]).toEqual([0, 0, 0, 0, 0]);
});

test('从左到右排，每个字之间隔 tracking，总宽不含最后一个', () => {
  const font = makeFont(2);
  const text = new BitmapText('ab a', font);
  const records = draw(text);
  expect(glyphs(records)).toEqual([
    [0, 0, 2, 4, 1, 3],
    [4, 0, 3, 4, 4, 7],
    [9, 0, 1, 4, 0, 1],
    [12, 0, 2, 4, 1, 3],
  ]);
  for (const record of records) {
    expect(record.texture).toBe(font.texture);
    expect([record.uv.top, record.uv.bottom]).toEqual([0, 1]);
  }
  expect([text.width, text.height, text.realLength]).toEqual([14, 4, 4]);
});

test('高度取最高的字，不是最后一个', () => {
  const font = makeFont();
  font.add('b', new RectF(4 / 16, 0.25, 7 / 16, 0.75));
  const text = new BitmapText('bab', font);
  const records = draw(text);
  expect(records.map((r) => [r.y, r.height])).toEqual([
    [0, 2],
    [0, 4],
    [0, 2],
  ]);
  expect(records[0]?.uv).toEqual({ left: 0.25, top: 0.25, right: 7 / 16, bottom: 0.75 });
  expect(text.height).toBe(4);
  text.height = 0;
  text.measure();
  expect(text.height).toBe(4);
});

test('空字符串和 null 不画字，宽高是 0，null 变成空字符串', () => {
  const text = new BitmapText('ab', makeFont(2));
  draw(text);
  text.text('');
  expect(draw(text)).toEqual([]);
  expect([text.width, text.height, text.realLength]).toEqual([0, 0, 0]);

  text.text(null);
  expect(text.text()).toBeNull();
  expect(draw(text)).toEqual([]);
  expect(text.text()).toBe('');

  const measured = new BitmapText(null, null);
  measured.measure();
  expect([measured.text(), measured.width, measured.height]).toEqual(['', 0, 0]);
});

test('measure 只算宽高，和画出来的一样；之后画的时候照样排字', () => {
  const text = new BitmapText('a', makeFont(2));
  draw(text);
  text.text('abc');
  expect(text.width).toBe(2);
  text.measure();
  expect([text.width, text.height, text.realLength]).toEqual([17, 4, 1]);
  expect(draw(text)).toHaveLength(3);
  expect([text.width, text.height, text.realLength]).toEqual([17, 4, 3]);
});

test('改文字才重新排字；没有改动时不重算宽高', () => {
  const text = new BitmapText('a', makeFont());
  draw(text);
  text.width = 99;
  draw(text);
  expect(text.width).toBe(99);
  text.text('b');
  expect(glyphs(draw(text))).toEqual([[0, 0, 3, 4, 4, 7]]);
  expect(text.width).toBe(3);
});

test('只换字体不重新排字，但是马上用新字体的贴图', () => {
  const text = new BitmapText('aa', makeFont());
  draw(text);
  const wide = makeFont(5);
  text.font(wide);
  expect(text.font()).toBe(wide);
  let records = draw(text);
  expect(records.map((r) => r.x)).toEqual([0, 2]);
  expect(records.every((r) => r.texture === wide.texture)).toBe(true);
  text.text('aa');
  records = draw(text);
  expect(records.map((r) => r.x)).toEqual([0, 7]);
});

test('realLength 改小时只画前几个字', () => {
  const text = new BitmapText('abc', makeFont());
  draw(text);
  text.realLength = 1;
  expect(glyphs(draw(text))).toEqual([[0, 0, 2, 4, 1, 3]]);
});

test('realLength 改得比字数大时抛错', () => {
  const text = new BitmapText('ab', makeFont());
  draw(text);
  text.realLength = 3;
  renderer.beginFrame(100, 100);
  expect(() => {
    text.draw(renderer);
  }).toThrow(RangeError);
});

test('字体里没有的字抛错，写明是哪个字', () => {
  const text = new BitmapText('aZ', makeFont());
  expect(() => {
    text.measure();
  }).toThrow('「Z」');
  renderer.beginFrame(100, 100);
  expect(() => {
    text.draw(renderer);
  }).toThrow('「Z」');
  // 没有排完，下次画的时候还会再排，照样抛错。
  expect(() => {
    text.draw(renderer);
  }).toThrow('「Z」');
});

test('矩阵不管 origin，先转再按 x、y 方向放大', () => {
  const text = new BitmapText('a', makeFont());
  text.x = 100;
  text.y = 200;
  text.origin.set(5, 10);
  text.scale.set(2, 3);
  text.angle = 90;
  const [a, b, c, d, e, f] = draw(text)[0]?.matrix ?? [];
  // 右边 1 个像素先转到下方，再按 y 方向放大成 3；下边 1 个像素先转到左边，再按 x 方向放大成 2。
  expect(a).toBeCloseTo(0, 10);
  expect(b).toBeCloseTo(3, 10);
  expect(c).toBeCloseTo(-2, 10);
  expect(d).toBeCloseTo(0, 10);
  expect([e, f]).toEqual([100, 200]);
});

test('每个字都用文字自己的颜色和同一个矩阵', () => {
  const text = new BitmapText('ab', makeFont());
  text.x = 7;
  text.hardlight(0.25, 0.5, 0.75);
  text.alpha(0.5);
  for (const record of draw(text)) {
    expect(record.matrix[4]).toBe(7);
    expect(record.color).toEqual({
      rm: 0.25,
      gm: 0.5,
      bm: 0.75,
      am: 0.5,
      ra: 0,
      ga: 0,
      ba: 0,
      aa: 0,
    });
  }
});

test('镜头向上查找父节点的，都没有时用主镜头', () => {
  const text = new BitmapText('a', makeFont());
  const group = new Group();
  group.add(text);
  expect(draw(group)[0]?.camera.x).toBe(0);
  group.camera = new Camera(20, 0, 10, 10, 1);
  expect(draw(group)[0]?.camera.x).toBe(20);
});

test('baseLine 乘 y 方向的缩放', () => {
  const font = makeFont();
  font.baseLine = 3;
  const text = new BitmapText('a', font);
  text.scale.set(5, 2);
  expect(text.baseLine()).toBe(6);
});

test('destroy 清空文字、字体和父节点，之后再画抛错', () => {
  const text = new BitmapText('a', makeFont());
  new Group().add(text);
  text.destroy();
  expect([text.text(), text.font(), text.parent]).toEqual([null, null, null]);
  renderer.beginFrame(100, 100);
  expect(() => {
    text.draw(renderer);
  }).toThrow('字体');
  expect(() => text.baseLine()).toThrow('字体');
});

test('隔离符不画也不占宽度，不因为字体里没有它而抛错', () => {
  const font = makeFont();
  const plain = new BitmapText('ab', font);
  const isolated = new BitmapText('\u2068a\u2069b', font);
  plain.measure();
  isolated.measure();
  expect([isolated.width, isolated.height]).toEqual([plain.width, plain.height]);
  expect(plain.width).toBeGreaterThan(0);
});
