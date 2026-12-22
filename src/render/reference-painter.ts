// 画图接口的参考画法：在内存里按接口写的公式逐个像素算。只给测试用，很慢。
// 它让约定测试能在 Node 里跑：RecordingRenderer 负责记录和查次序，这里把每次绘制画出来。
// 图片贴图画不了（Node 里没有图片解码），遇到就抛错。

import type { AffineMatrix, CameraView, ColorTransform, Edges, Texture } from './Renderer';
import { RecordingRenderer, type RecordedDraw } from './recording-renderer';

type Rgba = [number, number, number, number];

function texel(texture: Texture, column: number, row: number): Rgba {
  const { width, height, source, wrap } = texture;
  if (source.kind === 'solid') {
    const c = source.color;
    return [
      ((c >>> 16) & 0xff) / 255,
      ((c >>> 8) & 0xff) / 255,
      (c & 0xff) / 255,
      (c >>> 24) / 255,
    ];
  }
  if (source.kind === 'image') {
    throw new Error(`参考画法画不了图片贴图「${source.name}」。`);
  }
  const fit = (i: number, size: number): number =>
    wrap === 'repeat' ? ((i % size) + size) % size : Math.min(size - 1, Math.max(0, i));
  const at = (fit(row, height) * width + fit(column, width)) * 4;
  const byte = (k: number): number => (source.data[at + k] ?? 0) / 255;
  return [byte(0), byte(1), byte(2), byte(3)];
}

function sample(texture: Texture, u: number, v: number): Rgba {
  const x = u * texture.width;
  const y = v * texture.height;
  if (texture.filter === 'nearest') {
    return texel(texture, Math.floor(x), Math.floor(y));
  }
  const left = Math.floor(x - 0.5);
  const top = Math.floor(y - 0.5);
  const fx = x - 0.5 - left;
  const fy = y - 0.5 - top;
  const corners = [
    [texel(texture, left, top), (1 - fx) * (1 - fy)],
    [texel(texture, left + 1, top), fx * (1 - fy)],
    [texel(texture, left, top + 1), (1 - fx) * fy],
    [texel(texture, left + 1, top + 1), fx * fy],
  ] as const;
  const out: Rgba = [0, 0, 0, 0];
  for (const [color, weight] of corners) {
    for (let i = 0; i < 4; i += 1) {
      out[i] = (out[i] ?? 0) + (color[i] ?? 0) * weight;
    }
  }
  return out;
}

// 画布像素坐标换回矩阵之前的坐标。矩阵把整个平面压成一条线时返回 null，什么也画不出来。
function invert(camera: AffineMatrix, object: AffineMatrix, px: number, py: number) {
  const [a, b, c, d, e, f] = camera;
  const determinant = a * d - b * c;
  if (determinant === 0) {
    return null;
  }
  const wx = (d * (px - e) - c * (py - f)) / determinant;
  const wy = (a * (py - f) - b * (px - e)) / determinant;
  const [g, h, i, j, k, l] = object;
  const local = g * j - h * i;
  if (local === 0) {
    return null;
  }
  return [(j * (wx - k) - i * (wy - l)) / local, (g * (wy - l) - h * (wx - k)) / local] as const;
}

function mix(edges: Edges, s: number, t: number): [number, number] {
  return [edges.left + (edges.right - edges.left) * s, edges.top + (edges.bottom - edges.top) * t];
}

// 这次绘制在物体自己的坐标 (x, y) 处的贴图颜色；不盖到这一点时返回 null。
function colorAt(draw: RecordedDraw, x: number, y: number): Rgba | null {
  if (draw.kind === 'quad') {
    const s = (x - draw.x) / draw.width;
    const t = (y - draw.y) / draw.height;
    return s >= 0 && s < 1 && t >= 0 && t < 1 ? sample(draw.texture, ...mix(draw.uv, s, t)) : null;
  }
  if (draw.kind === 'tiles') {
    const { columns, rows, cellWidth, cellHeight, texture } = draw.grid;
    const column = Math.floor(x / cellWidth);
    const row = Math.floor(y / cellHeight);
    if (column < 0 || column >= columns || row < 0 || row >= rows) {
      return null;
    }
    const [left = 0, top = 0, right = 0, bottom = 0] = draw.uvs.subarray(
      (row * columns + column) * 4,
    );
    const [u, v] = mix({ left, top, right, bottom }, x / cellWidth - column, y / cellHeight - row);
    return sample(texture, u, v);
  }
  return rayAt(draw.count, draw.radius, x, y);
}

// 点在第几条光芒里，用重心坐标求原点那个顶点的权重，就是 t。
function rayAt(count: number, radius: number, x: number, y: number): Rgba | null {
  for (let i = 0; i < count; i += 1) {
    const start = (Math.PI * 2 * i) / count;
    const end = start + Math.PI / count;
    const [ax, ay] = [Math.cos(start) * radius, Math.sin(start) * radius];
    const [bx, by] = [Math.cos(end) * radius, Math.sin(end) * radius];
    const area = ax * by - ay * bx;
    const u = (x * by - y * bx) / area;
    const v = (ax * y - ay * x) / area;
    if (u >= 0 && v >= 0 && u + v <= 1) {
      const t = 1 - u - v;
      return [t, t, t, t];
    }
  }
  return null;
}

function transform(t: Rgba, c: ColorTransform): Rgba {
  const clamp = (value: number): number => Math.min(1, Math.max(0, value));
  return [
    clamp(t[0] * c.rm + c.ra),
    clamp(t[1] * c.gm + c.ga),
    clamp(t[2] * c.bm + c.ba),
    clamp(t[3] * c.am + c.aa),
  ];
}

export class ReferencePainter extends RecordingRenderer {
  private pixels = new Uint8ClampedArray(0);

  override beginFrame(width: number, height: number): void {
    super.beginFrame(width, height);
    this.pixels = new Uint8ClampedArray(width * height * 3);
  }

  override drawQuad(...args: Parameters<RecordingRenderer['drawQuad']>): void {
    super.drawQuad(...args);
    this.paint();
  }

  override drawTiles(...args: Parameters<RecordingRenderer['drawTiles']>): void {
    super.drawTiles(...args);
    this.paint();
  }

  override drawRays(...args: Parameters<RecordingRenderer['drawRays']>): void {
    super.drawRays(...args);
    this.paint();
  }

  /** 第 x 列第 y 行像素的红、绿、蓝，0 到 255。 */
  pixel(x: number, y: number): readonly [number, number, number] {
    const at = (y * (this.size?.width ?? 0) + x) * 3;
    const byte = (k: number): number => this.pixels[at + k] ?? 0;
    return [byte(0), byte(1), byte(2)];
  }

  private paint(): void {
    const draw = this.draws.at(-1);
    if (draw === undefined || this.size === null) {
      return;
    }
    const { width, height } = this.size;
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        if (inside(draw.camera, x, y)) {
          this.paintPixel(draw, x, y, (y * width + x) * 3);
        }
      }
    }
  }

  private paintPixel(draw: RecordedDraw, x: number, y: number, at: number): void {
    const local = invert(draw.camera.matrix, draw.matrix, x + 0.5, y + 0.5);
    const color = local === null ? null : colorAt(draw, ...local);
    if (color === null) {
      return;
    }
    const [r, g, b, a] = transform(color, draw.color);
    const keep = draw.blend === 'add' ? 1 : 1 - a;
    for (const [k, value] of [r, g, b].entries()) {
      this.pixels[at + k] = value * a * 255 + (this.pixels[at + k] ?? 0) * keep;
    }
  }
}

function inside(camera: CameraView, x: number, y: number): boolean {
  return (
    x >= camera.x &&
    y >= camera.y &&
    x < camera.x + camera.screenWidth &&
    y < camera.y + camera.screenHeight
  );
}
