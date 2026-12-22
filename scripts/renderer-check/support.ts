// 核对页面的公共部分：记结果，建画法，读像素，画四边形。

import type { Renderer, Texture } from '../../src/render/Renderer';
import { createWebGL2Renderer } from '../../src/render/webgl2';

const lines: string[] = [];
let failures = 0;

export function check(name: string, passed: boolean, detail = ''): void {
  failures += passed ? 0 : 1;
  lines.push(`${passed ? 'ok  ' : 'FAIL'} ${name}${detail === '' ? '' : ` — ${detail}`}`);
}

export function note(text: string): void {
  lines.push(`info ${text}`);
}

export function report(element: Element): void {
  note(`失败 ${failures} 项`);
  element.textContent = lines.join('\n');
}

export function present<T>(value: T | null | undefined): T {
  if (value === null || value === undefined) {
    throw new Error('核对页面：需要的东西拿不到。');
  }
  return value;
}

export const canvas = present(document.querySelector('canvas'));
export const images = new Map<string, ImageBitmap>();
export const lookup = (name: string): ImageBitmap | undefined => images.get(name);
export const decode = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' } as const;

let renderer: Renderer | null = null;

/** 销毁上一个画法，在同一块画布上建一个新的。 */
export function fresh(): Renderer {
  renderer?.destroy();
  renderer = createWebGL2Renderer(canvas, lookup);
  return renderer;
}

fresh();
export const gl = present(canvas.getContext('webgl2'));

/** 一块矩形的像素，每个四个字节，行从下到上。x、y 以左下角为原点。 */
export function read(x: number, y: number, width: number, height: number): Uint8Array {
  const out = new Uint8Array(width * height * 4);
  gl.readPixels(x, y, width, height, gl.RGBA, gl.UNSIGNED_BYTE, out);
  return out;
}

/** 从左上角数第 x 列第 y 行的红、绿、蓝。 */
export function pixel(x: number, y: number): [number, number, number] {
  const [r = 0, g = 0, b = 0] = read(x, canvas.height - 1 - y, 1, 1);
  return [r, g, b];
}

export function near(got: readonly number[], want: readonly number[]): boolean {
  return got.every((value, i) => Math.abs(value - (want[i] ?? 0)) <= 2);
}

export const plain = { rm: 1, gm: 1, bm: 1, am: 1, ra: 0, ga: 0, ba: 0, aa: 0 };
export const identity = [1, 0, 0, 1, 0, 0] as const;
const whole = { left: 0, top: 0, right: 1, bottom: 1 };

export function begin(target: Renderer, width: number, height: number): void {
  target.beginFrame(width, height);
  target.setCamera({ matrix: identity, x: 0, y: 0, screenWidth: width, screenHeight: height });
}

export function quad(
  target: Renderer,
  texture: Texture,
  width: number,
  height: number,
  extra: Partial<Parameters<Renderer['drawQuad']>[0]> = {},
): void {
  const defaults = { uv: whole, x: 0, y: 0, matrix: identity, color: plain };
  target.drawQuad({ ...defaults, texture, width, height, ...extra });
}

export function image(name: string, width: number, height: number): Texture {
  return { width, height, filter: 'nearest', wrap: 'clamp', source: { kind: 'image', name } };
}

export function solid(color: number): Texture {
  const source = { kind: 'solid', color } as const;
  return { width: 1, height: 1, filter: 'nearest', wrap: 'clamp', source };
}

export async function addImage(name: string, width: number, bytes: number[]): Promise<void> {
  const data = new ImageData(new Uint8ClampedArray(bytes), width);
  images.set(name, await createImageBitmap(data, decode));
}
