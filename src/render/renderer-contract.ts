// 约定测试：不管用哪种画法实现画图接口，下面每一项都要通过。只给测试用。
// 这里不依赖测试框架，Node 里由 renderer-contract.test.ts 跑，浏览器里的画法由页面逐项跑。
// 图片贴图不在这里测（Node 里没有图片解码）；每种画法要自己测「原图里透明的像素，颜色当成 0」。

import type {
  AffineMatrix,
  CameraView,
  ColorTransform,
  Edges,
  Renderer,
  Texture,
  TileGrid,
} from './Renderer';

export interface ContractTarget {
  readonly renderer: Renderer;
  /** endFrame 以后第 x 列第 y 行（从左上角数）像素的红、绿、蓝，0 到 255。 */
  pixel(x: number, y: number): readonly [number, number, number];
}

export interface ContractCase {
  readonly name: string;
  /** 不通过时抛错。每次调用 create 得到一个新的画法。 */
  run(create: () => ContractTarget): void;
}

type Rgb = readonly [number, number, number];

const SIZE = 32;
const identity: AffineMatrix = [1, 0, 0, 1, 0, 0];
const plain: ColorTransform = { rm: 1, gm: 1, bm: 1, am: 1, ra: 0, ga: 0, ba: 0, aa: 0 };
const whole: Edges = { left: 0, top: 0, right: 1, bottom: 1 };
const screen: CameraView = { matrix: identity, x: 0, y: 0, screenWidth: SIZE, screenHeight: SIZE };

const BLACK: Rgb = [0, 0, 0];
const RED: Rgb = [255, 0, 0];
const GREEN: Rgb = [0, 255, 0];
const BLUE: Rgb = [0, 0, 255];
const WHITE: Rgb = [255, 255, 255];

function solid(color: number): Texture {
  return {
    width: 1,
    height: 1,
    filter: 'nearest',
    wrap: 'clamp',
    source: { kind: 'solid', color },
  };
}

/** 一行像素的贴图，每个像素写四个字节。 */
function strip(
  pixels: readonly (readonly [number, number, number, number])[],
  options: { filter?: Texture['filter']; wrap?: Texture['wrap'] } = {},
): Texture & { source: { kind: 'pixels'; data: Uint8ClampedArray; version: number } } {
  return {
    width: pixels.length,
    height: 1,
    filter: options.filter ?? 'nearest',
    wrap: options.wrap ?? 'clamp',
    source: { kind: 'pixels', data: new Uint8ClampedArray(pixels.flat()), version: 0 },
  };
}

const redGreen = (): ReturnType<typeof strip> =>
  strip([
    [255, 0, 0, 255],
    [0, 255, 0, 255],
  ]);

interface Box {
  readonly x?: number;
  readonly y?: number;
  readonly width?: number;
  readonly height?: number;
  readonly uv?: Edges;
  readonly matrix?: AffineMatrix;
  readonly color?: Partial<ColorTransform>;
}

function draw(renderer: Renderer, texture: Texture, box: Box = {}): void {
  const { x = 0, y = 0, width = SIZE, height = SIZE, uv = whole, matrix = identity } = box;
  renderer.drawQuad({
    texture,
    x,
    y,
    width,
    height,
    uv,
    matrix,
    color: { ...plain, ...box.color },
  });
}

/** 画一帧：设好盖满画布的镜头，调 body，结束。 */
function frame(target: ContractTarget, body: (renderer: Renderer) => void): void {
  const { renderer } = target;
  renderer.beginFrame(SIZE, SIZE);
  renderer.setCamera(screen);
  body(renderer);
  renderer.endFrame();
}

function expectPixel(target: ContractTarget, x: number, y: number, want: Rgb): void {
  const got = target.pixel(x, y);
  if (got.some((value, i) => Math.abs(value - (want[i] ?? 0)) > 2)) {
    throw new Error(`(${x}, ${y}) 应该是 ${want.join(',')}，画出来是 ${got.join(',')}。`);
  }
}

function expectThrow(what: string, body: () => void): void {
  try {
    body();
  } catch {
    return;
  }
  throw new Error(`${what}应该抛错。`);
}

function tileGrid(texture: Texture): TileGrid {
  // 2 列 2 行，每格 16。左上和右下取红，另两格取绿。
  const red = [0, 0, 0.5, 1];
  const green = [0.5, 0, 1, 1];
  return {
    texture,
    columns: 2,
    rows: 2,
    cellWidth: 16,
    cellHeight: 16,
    uvs: new Float32Array([...red, ...green, ...green, ...red]),
  };
}

const ordering: readonly ContractCase[] = [
  {
    name: '开始一帧时整张清成黑色，上一帧画的不留下',
    run(create) {
      const target = create();
      frame(target, (r) => {
        draw(r, solid(0xffff0000));
      });
      frame(target, () => {});
      expectPixel(target, 5, 5, BLACK);
    },
  },
  {
    name: '先画的在下面；纯色和图案交替画也不乱次序',
    run(create) {
      const target = create();
      frame(target, (r) => {
        draw(r, solid(0xff0000ff));
        draw(r, redGreen(), { width: 16 });
        draw(r, solid(0xffffffff), { width: 4 });
      });
      expectPixel(target, 1, 5, WHITE);
      expectPixel(target, 6, 5, RED);
      expectPixel(target, 12, 5, GREEN);
      expectPixel(target, 20, 5, BLUE);
    },
  },
  {
    name: '左上角是原点；物体矩阵和镜头矩阵依次乘上',
    run(create) {
      const target = create();
      frame(target, (r) => {
        r.setCamera({ ...screen, matrix: [2, 0, 0, 2, 4, 0] });
        draw(r, solid(0xffff0000), { width: 2, height: 3, matrix: [1, 0, 0, 1, 1, 2] });
      });
      // 画在横 6 到 10、纵 4 到 10。
      expectPixel(target, 6, 4, RED);
      expectPixel(target, 9, 9, RED);
      expectPixel(target, 5, 4, BLACK);
      expectPixel(target, 10, 4, BLACK);
      expectPixel(target, 6, 3, BLACK);
      expectPixel(target, 6, 10, BLACK);
    },
  },
  {
    name: '每帧的次序不对就抛错，每一帧都要重新设镜头',
    run(create) {
      const { renderer } = create();
      const red = solid(0xffff0000);
      expectThrow('还没有开始就结束', () => {
        renderer.endFrame();
      });
      expectThrow('还没有开始就设镜头', () => {
        renderer.setCamera(screen);
      });
      expectThrow('还没有开始就设混合方式', () => {
        renderer.setBlend('add');
      });
      expectThrow('还没有开始就画', () => {
        draw(renderer, red);
      });
      renderer.beginFrame(SIZE, SIZE);
      expectThrow('没有结束又开始', () => {
        renderer.beginFrame(SIZE, SIZE);
      });
      expectThrow('没有镜头就画', () => {
        draw(renderer, red);
      });
      renderer.setCamera(screen);
      renderer.endFrame();
      renderer.beginFrame(SIZE, SIZE);
      expectThrow('新的一帧沿用上一帧的镜头', () => {
        draw(renderer, red);
      });
      renderer.setCamera(screen);
      renderer.endFrame();
    },
  },
  {
    name: '销毁以后抛错，可以销毁两次',
    run(create) {
      const { renderer } = create();
      renderer.destroy();
      renderer.destroy();
      expectThrow('销毁以后开始一帧', () => {
        renderer.beginFrame(SIZE, SIZE);
      });
    },
  },
];

const clippingAndBlend: readonly ContractCase[] = [
  {
    name: '裁剪在镜头的矩形里，中途换镜头只影响之后画的',
    run(create) {
      const target = create();
      frame(target, (r) => {
        r.setCamera({ ...screen, x: 2, y: 4, screenWidth: 10, screenHeight: 6 });
        draw(r, solid(0xffff0000));
        r.setCamera({ ...screen, x: 20, y: 20, screenWidth: 4, screenHeight: 4 });
        draw(r, solid(0xff00ff00));
      });
      expectPixel(target, 2, 4, RED);
      expectPixel(target, 11, 9, RED);
      expectPixel(target, 1, 4, BLACK);
      expectPixel(target, 12, 4, BLACK);
      expectPixel(target, 2, 3, BLACK);
      expectPixel(target, 2, 10, BLACK);
      expectPixel(target, 21, 21, GREEN);
      expectPixel(target, 25, 21, BLACK);
    },
  },
  {
    name: '普通混合按透明度盖住，加法混合加在底色上，改回普通以后照常盖住',
    run(create) {
      const target = create();
      frame(target, (r) => {
        draw(r, solid(0xff0000ff));
        draw(r, solid(0x80ff0000), { width: 8 });
        r.setBlend('add');
        draw(r, solid(0xff00ff00), { x: 8, width: 8 });
        draw(r, solid(0x80ff0000), { x: 16, width: 8 });
        r.setBlend('normal');
        draw(r, solid(0xff00ff00), { x: 24, width: 8 });
      });
      expectPixel(target, 2, 5, [128, 0, 127]);
      expectPixel(target, 10, 5, [0, 255, 255]);
      expectPixel(target, 18, 5, [128, 0, 255]);
      expectPixel(target, 26, 5, GREEN);
    },
  },
];

const colors: readonly ContractCase[] = [
  {
    name: '颜色先乘后加再截断，相加之前不截断',
    run(create) {
      const target = create();
      const grey = strip([[100, 100, 100, 255]]);
      frame(target, (r) => {
        draw(r, grey, { width: 8, color: { rm: 3, gm: 3, bm: 3, ra: -0.5, ga: -0.5, ba: -0.5 } });
        draw(r, grey, { x: 8, width: 8, color: { rm: -1, gm: -1, bm: -1, ra: 1, ga: 1, ba: 1 } });
      });
      expectPixel(target, 2, 5, [173, 173, 173]);
      expectPixel(target, 10, 5, [155, 155, 155]);
    },
  },
  {
    name: '纯色贴图也走同一个颜色公式',
    run(create) {
      const target = create();
      frame(target, (r) => {
        draw(r, solid(0xff804020), { color: { rm: 0.5, gm: 2, ra: 0.25, ba: 1 } });
      });
      expectPixel(target, 5, 5, [128, 128, 255]);
    },
  },
  {
    name: '透明度可以加减：2a − 1 小于 0 时看不见，1 − a 把透明的地方变成不透明',
    run(create) {
      const target = create();
      const fade = strip([
        [255, 255, 255, 64],
        [255, 255, 255, 255],
      ]);
      frame(target, (r) => {
        draw(r, solid(0xffff0000));
        draw(r, fade, { height: 16, color: { am: 2, aa: -1 } });
        r.setBlend('add');
        draw(r, fade, { y: 16, height: 16, color: { am: -1, aa: 1 } });
        r.setBlend('normal');
      });
      expectPixel(target, 4, 4, RED);
      expectPixel(target, 20, 4, WHITE);
      expectPixel(target, 4, 20, [255, 191, 191]);
      expectPixel(target, 20, 20, RED);
    },
  },
];

const textures: readonly ContractCase[] = [
  {
    name: '贴图坐标取一块；左右颠倒就是翻转',
    run(create) {
      const target = create();
      const texture = redGreen();
      frame(target, (r) => {
        draw(r, texture, { height: 8, uv: { left: 0.5, top: 0, right: 1, bottom: 1 } });
        draw(r, texture, { y: 8, height: 8, uv: { left: 1, top: 0, right: 0, bottom: 1 } });
      });
      expectPixel(target, 4, 4, GREEN);
      expectPixel(target, 4, 12, GREEN);
      expectPixel(target, 28, 12, RED);
    },
  },
  {
    name: 'repeat 的贴图重复平铺，贴图坐标可以是很大的负数',
    run(create) {
      const target = create();
      const texture = strip(
        [
          [255, 0, 0, 255],
          [0, 255, 0, 255],
        ],
        { wrap: 'repeat' },
      );
      frame(target, (r) => {
        draw(r, texture, { uv: { left: -100000, top: 0, right: -99998, bottom: 1 } });
      });
      expectPixel(target, 4, 4, RED);
      expectPixel(target, 12, 4, GREEN);
      expectPixel(target, 20, 4, RED);
      expectPixel(target, 28, 4, GREEN);
    },
  },
  {
    name: 'linear 在相邻像素之间渐变',
    run(create) {
      const target = create();
      const texture = strip(
        [
          [0, 0, 0, 255],
          [255, 255, 255, 255],
        ],
        { filter: 'linear' },
      );
      frame(target, (r) => {
        draw(r, texture);
      });
      expectPixel(target, 2, 4, BLACK);
      // 第 15 列的中心在 15.5，离左边像素的中心 8 有 7.5 / 16。
      expectPixel(target, 15, 4, [120, 120, 120]);
      expectPixel(target, 29, 4, WHITE);
    },
  },
  {
    name: 'version 变了就用新的内容，同一帧里改之前画的还是旧的',
    run(create) {
      const target = create();
      const texture = redGreen();
      const repaint = (): void => {
        texture.source.data.set([0, 0, 255, 255]);
        texture.source.version += 1;
      };
      frame(target, (r) => {
        draw(r, texture);
      });
      frame(target, (r) => {
        draw(r, texture, { height: 16 });
        repaint();
        draw(r, texture, { y: 16, height: 16 });
      });
      expectPixel(target, 4, 4, RED);
      expectPixel(target, 4, 20, BLUE);
    },
  },
  {
    name: '方法返回以后，调用方改自己的对象和数组不影响已经画的',
    run(create) {
      const target = create();
      const texture = solid(0xffff0000);
      const matrix: [number, number, number, number, number, number] = [1, 0, 0, 1, 0, 0];
      const color = { ...plain };
      const uv = { ...whole };
      const quad = { texture, uv, x: 0, y: 0, width: 8, height: 8, matrix, color };
      frame(target, (r) => {
        r.drawQuad(quad);
        matrix[4] = 16;
        color.rm = 0;
        quad.x = 8;
      });
      expectPixel(target, 2, 2, RED);
    },
  },
];

const tilesAndRays: readonly ContractCase[] = [
  {
    name: '地图按格子画；changed 里的格子改了以后跟着变',
    run(create) {
      const target = create();
      const grid = tileGrid(redGreen());
      const tiles = { grid, matrix: identity, color: plain };
      frame(target, (r) => {
        r.drawTiles({ ...tiles, changed: null });
      });
      expectPixel(target, 4, 4, RED);
      expectPixel(target, 20, 4, GREEN);
      expectPixel(target, 4, 20, GREEN);
      expectPixel(target, 20, 20, RED);
      grid.uvs.set([0.5, 0, 1, 1], 3 * 4);
      frame(target, (r) => {
        r.drawTiles({ ...tiles, changed: { left: 1, top: 1, right: 2, bottom: 2 } });
      });
      expectPixel(target, 20, 20, GREEN);
      expectPixel(target, 4, 4, RED);
    },
  },
  {
    name: '地图也走矩阵和颜色公式，夹在四边形中间时次序不变',
    run(create) {
      const target = create();
      const grid = tileGrid(redGreen());
      frame(target, (r) => {
        draw(r, solid(0xff0000ff));
        r.drawTiles({
          grid,
          changed: null,
          matrix: [0.5, 0, 0, 0.5, 8, 8],
          color: { ...plain, ba: 1 },
        });
        draw(r, solid(0xffffffff), { x: 8, y: 8, width: 4, height: 4 });
      });
      expectPixel(target, 4, 4, BLUE);
      expectPixel(target, 9, 9, WHITE);
      expectPixel(target, 13, 13, [255, 0, 255]);
      expectPixel(target, 20, 13, [0, 255, 255]);
    },
  },
  {
    name: '光芒从原点射出，颜色和透明度都向外减到 0',
    run(create) {
      const target = create();
      frame(target, (r) => {
        r.setBlend('add');
        r.drawRays({
          count: 2,
          radius: 16,
          matrix: [1, 0, 0, 1, 16, 16],
          color: plain,
        });
        r.setBlend('normal');
      });
      // 两条：第一条在角度 0 到 90 度之间（右下），第二条在 180 到 270 度（左上）。
      // (20, 20) 的中心离原点 (4.5, 4.5)，t = 1 − 9 / 16，亮度是 t 的平方。
      expectPixel(target, 20, 20, [49, 49, 49]);
      expectPixel(target, 11, 11, [49, 49, 49]);
      expectPixel(target, 20, 11, BLACK);
      expectPixel(target, 11, 20, BLACK);
    },
  },
];

/** 4 列 4 行，每格 8，全部取贴图的左半（红）。 */
function redGrid(): TileGrid {
  const uvs = new Float32Array(16 * 4);
  for (let cell = 0; cell < 16; cell += 1) {
    uvs.set([0, 0, 0.5, 1], cell * 4);
  }
  return { texture: redGreen(), columns: 4, rows: 4, cellWidth: 8, cellHeight: 8, uvs };
}

const limits: readonly ContractCase[] = [
  {
    name: '一帧画五千个四边形，一个不少、次序不乱',
    run(create) {
      const target = create();
      // 每个盖一个像素，1024 个盖一遍，每遍换一种颜色。
      const passes = [0xffff0000, 0xff00ff00, 0xff0000ff, 0xffffffff, 0xffff0000].map(solid);
      frame(target, (r) => {
        for (let i = 0; i < 5000; i += 1) {
          const texture = passes[Math.floor(i / 1024)] ?? solid(0);
          draw(r, texture, { x: i % SIZE, y: Math.floor(i / SIZE) % SIZE, width: 1, height: 1 });
        }
      });
      // 前 904 个像素被最后一遍盖住，其余停在第四遍。
      expectPixel(target, 0, 0, RED);
      expectPixel(target, 7, 28, RED);
      expectPixel(target, 8, 28, WHITE);
      expectPixel(target, 31, 31, WHITE);
    },
  },
  {
    name: 'changed 跨好几行、每行只占一段',
    run(create) {
      const target = create();
      const grid = redGrid();
      const tiles = { grid, matrix: identity, color: plain };
      frame(target, (r) => {
        r.drawTiles({ ...tiles, changed: null });
      });
      for (const row of [1, 2]) {
        for (const column of [1, 2]) {
          grid.uvs.set([0.5, 0, 1, 1], (row * 4 + column) * 4);
        }
      }
      frame(target, (r) => {
        r.drawTiles({ ...tiles, changed: { left: 1, top: 1, right: 3, bottom: 3 } });
      });
      expectPixel(target, 12, 12, GREEN);
      expectPixel(target, 20, 12, GREEN);
      expectPixel(target, 12, 20, GREEN);
      expectPixel(target, 20, 20, GREEN);
      expectPixel(target, 4, 12, RED);
      expectPixel(target, 28, 12, RED);
      expectPixel(target, 12, 4, RED);
      expectPixel(target, 20, 28, RED);
    },
  },
  {
    name: '带旋转的矩阵',
    run(create) {
      const target = create();
      frame(target, (r) => {
        // 转 90 度：物体的 x 轴朝下，y 轴朝左。
        draw(r, redGreen(), { width: 8, height: 4, matrix: [0, 1, -1, 0, 16, 4] });
      });
      expectPixel(target, 13, 5, RED);
      expectPixel(target, 13, 10, GREEN);
      expectPixel(target, 17, 5, BLACK);
      expectPixel(target, 11, 5, BLACK);
      expectPixel(target, 13, 13, BLACK);
    },
  },
  {
    name: '镜头的位置是负数时裁剪照样对，比画布大时盖满画布',
    run(create) {
      const target = create();
      const matrix: AffineMatrix = [1, 0, 0, 1, -4, -6];
      frame(target, (r) => {
        r.setCamera({ matrix, x: -4, y: -6, screenWidth: 40, screenHeight: 44 });
        draw(r, solid(0xff0000ff), { width: 40, height: 44 });
        r.setCamera({ matrix, x: -4, y: -6, screenWidth: 10, screenHeight: 12 });
        draw(r, solid(0xffff0000), { width: 40, height: 44 });
      });
      expectPixel(target, 0, 0, RED);
      expectPixel(target, 5, 5, RED);
      expectPixel(target, 6, 5, BLUE);
      expectPixel(target, 5, 6, BLUE);
      expectPixel(target, 31, 31, BLUE);
    },
  },
  {
    name: '两帧之间改画布尺寸，原点仍在左上角',
    run(create) {
      const target = create();
      const { renderer } = target;
      const sized = (width: number, height: number): void => {
        renderer.beginFrame(width, height);
        renderer.setCamera({ ...screen, screenWidth: width, screenHeight: height });
        draw(renderer, solid(0xffff0000), { width: 4, height: 4 });
        draw(renderer, solid(0xff00ff00), { x: width - 4, y: height - 4, width: 4, height: 4 });
        renderer.endFrame();
        expectPixel(target, 1, 1, RED);
        expectPixel(target, width - 2, height - 2, GREEN);
        expectPixel(target, 1, height - 2, BLACK);
        expectPixel(target, width - 2, 1, BLACK);
      };
      sized(32, 32);
      sized(48, 20);
      sized(16, 40);
    },
  },
];

export const rendererContract: readonly ContractCase[] = [
  ...ordering,
  ...clippingAndBlend,
  ...colors,
  ...textures,
  ...tilesAndRays,
  ...limits,
];
