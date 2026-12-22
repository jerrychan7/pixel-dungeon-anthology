// 覆盖：[Image.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Image.java#Image,texture,frame,flipHorizontal,flipVertical,vertices,verticesBuffer,dirty,copy,updateFrame,updateVertices,draw)。

import { PointF } from '@shared/PointF';
import { RectF } from '@shared/RectF';
import { afterEach, expect, test } from 'vitest';
import { RecordingRenderer, type RecordedDraw } from '../recording-renderer';
import { SmartTexture } from '../textures/SmartTexture';
import { TextureCache } from '../textures/TextureCache';
import { Camera } from './Camera';
import { Group } from './Group';
import { Image } from './Image';

const sheet = new SmartTexture(64, 32, { kind: 'image', name: 'sheet.png' });
const other = new SmartTexture(10, 20, { kind: 'image', name: 'other.png' });

afterEach(() => {
  Camera.main = null;
});

function drawOne(image: Image): Extract<RecordedDraw, { kind: 'quad' }> {
  image.camera ??= new Camera(0, 0, 100, 100, 1);
  const renderer = new RecordingRenderer();
  renderer.beginFrame(100, 100);
  image.draw(renderer);
  renderer.endFrame();
  const [draw] = renderer.draws;
  if (renderer.draws.length !== 1 || draw?.kind !== 'quad') {
    throw new Error('应该正好画一个四边形');
  }
  return draw;
}

test('空的图片：宽高是 0，没有贴图，读贴图、取图范围和画都抛错', () => {
  const image = new Image();
  expect([image.x, image.y, image.width, image.height]).toEqual([0, 0, 0, 0]);
  expect([image.flipHorizontal, image.flipVertical]).toEqual([false, false]);
  expect(() => image.texture).toThrow('还没有设贴图');
  expect(() => image.getFrame()).toThrow('还没有设取图范围');
  expect(() => drawOne(image)).toThrow('还没有设贴图');
  expect(() => new Image(image)).toThrow('还没有设贴图');
});

test('整张贴图：可以传贴图，也可以传登记的键', () => {
  const image = new Image(sheet);
  expect(image.texture).toBe(sheet);
  expect([image.width, image.height]).toEqual([64, 32]);
  expect(image.getFrame()).toEqual(new RectF(0, 0, 1, 1));

  TextureCache.add('sheet.png', sheet);
  expect(new Image('sheet.png').texture).toBe(sheet);
});

test('贴图的一块：后两个数是宽高，不是右边和下边', () => {
  const image = new Image(sheet, 16, 8, 32, 4);
  expect([image.width, image.height]).toEqual([32, 4]);
  expect(image.getFrame()).toEqual(new RectF(0.25, 0.25, 0.75, 0.375));
  // 左边是 0 时也要取这一块。
  expect(new Image(sheet, 0, 8, 32, 4).getFrame()).toEqual(new RectF(0, 0.25, 0.5, 0.375));
});

test('framePixels 收到小数抛错', () => {
  const image = new Image(sheet);
  expect(() => {
    image.framePixels(0, 0, 0.5, 1);
  }).toThrow('整数');
  expect(image.getFrame()).toEqual(new RectF(0, 0, 1, 1));
});

test('setTexture 换贴图，并把取图范围变回整张', () => {
  const image = new Image(sheet, 16, 8, 32, 4);
  image.setTexture(other);
  expect(image.texture).toBe(other);
  expect([image.width, image.height]).toEqual([10, 20]);
  const draw = drawOne(image);
  expect(draw.texture).toBe(other);
  expect(draw.uv).toEqual({ left: 0, top: 0, right: 1, bottom: 1 });
  expect([draw.width, draw.height]).toEqual([10, 20]);
});

test('getFrame 返回副本；frame 留着传进来的对象', () => {
  class OpenImage extends Image {
    get rect(): RectF | null {
      return this.frameRect;
    }
  }
  const image = new OpenImage(sheet);
  const rect = new RectF(0, 0, 0.5, 0.5);
  image.frame(rect);
  expect(image.rect).toBe(rect);
  image.getFrame().left = 9;
  expect(rect.left).toBe(0);
});

test('画一个四边形：从自己的原点画起，带上矩阵、颜色和镜头', () => {
  const image = new Image(sheet, 16, 8, 32, 4);
  image.point(new PointF(5, 6));
  image.scale.set(2, 3);
  image.tint(1, 0.5, 0.25, 0.5);
  image.alpha(0.5);
  image.camera = new Camera(1, 2, 30, 40, 2);
  expect(drawOne(image)).toMatchObject({
    texture: sheet,
    uv: { left: 0.25, top: 0.25, right: 0.75, bottom: 0.375 },
    x: 0,
    y: 0,
    width: 32,
    height: 4,
    matrix: [2, 0, 0, 3, 5, 6],
    color: { rm: 0.5, gm: 0.5, bm: 0.5, am: 0.5, ra: 0.5, ga: 0.25, ba: 0.125, aa: 0 },
    camera: { x: 1, y: 2, screenWidth: 60, screenHeight: 80 },
    blend: 'normal',
  });
});

test('再画一次时，位置、颜色、贴图和取图范围都用新的', () => {
  const image = new Image(sheet);
  drawOne(image);
  image.x = 7;
  image.rm = 0.5;
  image.texture = other;
  image.framePixels(0, 0, 5, 10);
  const draw = drawOne(image);
  expect(draw.texture).toBe(other);
  expect(draw.matrix[4]).toBe(7);
  expect(draw.color.rm).toBe(0.5);
  expect(draw.uv).toEqual({ left: 0, top: 0, right: 0.5, bottom: 0.5 });
  expect([draw.width, draw.height]).toEqual([5, 10]);
});

test('镜头先向上查找，找不到用主镜头，都没有就抛错', () => {
  const draw = (image: Image): number | undefined => {
    const renderer = new RecordingRenderer();
    renderer.beginFrame(100, 100);
    image.draw(renderer);
    return renderer.draws[0]?.camera.x;
  };
  const image = new Image(sheet);
  expect(() => draw(image)).toThrow('主镜头');
  Camera.main = new Camera(3, 0, 10, 10, 1);
  expect(draw(image)).toBe(3);
  const group = new Group();
  group.camera = new Camera(4, 0, 10, 10, 1);
  group.add(image);
  expect(draw(image)).toBe(4);
});

test('翻转在下一次换帧时才生效，只交换对应的两边', () => {
  const image = new Image(sheet);
  const rect = new RectF(0.1, 0.2, 0.3, 0.4);
  image.frame(rect);
  image.flipHorizontal = true;
  expect(drawOne(image).uv).toEqual({ left: 0.1, top: 0.2, right: 0.3, bottom: 0.4 });
  image.frame(rect);
  expect(drawOne(image).uv).toEqual({ left: 0.3, top: 0.2, right: 0.1, bottom: 0.4 });
  expect(image.getFrame()).toEqual(rect);
  image.flipHorizontal = false;
  image.flipVertical = true;
  expect(drawOne(image).uv.left).toBe(0.3);
  image.frame(rect);
  expect(drawOne(image).uv).toEqual({ left: 0.1, top: 0.4, right: 0.3, bottom: 0.2 });
});

test('直接改 width、height 只影响 center，不影响画出来的大小', () => {
  const image = new Image(sheet);
  image.width = 10;
  image.height = 20;
  expect(image.center()).toEqual(new PointF(5, 10));
  const draw = drawOne(image);
  expect([draw.width, draw.height]).toEqual([64, 32]);
});

test('copy 复制贴图、取图范围和当时的宽高，不复制别的', () => {
  const src = new Image(sheet);
  src.flipHorizontal = true;
  src.framePixels(16, 8, 32, 4);
  src.width = 11;
  src.height = 12;
  src.x = 5;
  src.scale.set(2, 2);
  src.origin.set(3, 3);
  src.rm = 0.5;

  const image = new Image(src);
  src.framePixels(0, 0, 1, 1);

  expect(image.getFrame()).toEqual(new RectF(0.25, 0.25, 0.75, 0.375));
  expect([image.width, image.height]).toEqual([11, 12]);
  expect([image.x, image.rm, image.flipHorizontal]).toEqual([0, 1, false]);
  expect([image.scale, image.origin]).toEqual([new PointF(1, 1), new PointF(0, 0)]);
  const draw = drawOne(image);
  expect(draw.texture).toBe(sheet);
  expect(draw.uv).toEqual({ left: 0.25, top: 0.25, right: 0.75, bottom: 0.375 });
  expect([draw.width, draw.height]).toEqual([11, 12]);
});

test('copy 出来的取图范围是另一个对象，用自己的翻转', () => {
  const rect = new RectF(0, 0, 0.5, 0.5);
  const src = new Image(sheet);
  src.frame(rect);
  const image = new Image(other);
  image.flipHorizontal = true;
  image.copy(src);
  expect(image.texture).toBe(sheet);
  rect.left = 0.25;
  expect(image.getFrame()).toEqual(new RectF(0, 0, 0.5, 0.5));
  expect(drawOne(image).uv).toEqual({ left: 0.5, top: 0, right: 0, bottom: 0.5 });
});
