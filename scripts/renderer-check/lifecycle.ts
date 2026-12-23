// 显存回收、上下文丢失和恢复、销毁、打不开 WebGL2。要在 images.ts 之后跑：用到它登记的 t.png。

import type { Renderer, Texture, TileGrid } from '../../src/render/Renderer';
import { createWebGL2Renderer } from '../../src/render/webgl2';
import * as page from './support';

const { check, pixel, near, quad, image, plain, identity, gl } = page;

const source: { readonly kind: 'pixels'; data: Uint8ClampedArray; version: number } = {
  kind: 'pixels',
  data: new Uint8ClampedArray([255, 0, 0, 255, 0, 255, 0, 255]),
  version: 0,
};
const strip: Texture = { width: 2, height: 1, filter: 'nearest', wrap: 'clamp', source };
const water: Texture = { ...strip, wrap: 'repeat' };
const uvs = new Float32Array(32 * 32 * 4);
for (let i = 0; i < 1024; i += 1) {
  uvs.set(i % 2 === 1 ? [0.5, 0, 1, 1] : [0, 0, 0.5, 1], i * 4);
}
const grid: TileGrid = {
  texture: strip,
  columns: 32,
  rows: 32,
  cellWidth: 4,
  cellHeight: 4,
  uvs,
};
const firstCell = { left: 0, top: 0, right: 1, bottom: 1 };

// 地图、图片、平铺的像素贴图和光芒各一样。
function scene(renderer: Renderer, changed: typeof firstCell | null = null): void {
  page.begin(renderer, 128, 160);
  renderer.drawTiles({ grid, changed, matrix: identity, color: plain });
  quad(renderer, image('t.png', 2, 1), 64, 16, { y: 128 });
  const uv = { left: -1001.5, top: 0, right: -999.5, bottom: 1 };
  quad(renderer, water, 64, 16, { x: 64, y: 128, uv });
  renderer.drawRays({ count: 4, radius: 16, matrix: [1, 0, 0, 1, 16, 144], color: plain });
  renderer.endFrame();
}

const snapshot = (): string => page.read(0, 0, 128, 160).join();

function expiry(): void {
  const renderer = page.fresh();
  scene(renderer);
  const before = snapshot();
  const original = gl.deleteTexture.bind(gl);
  let deleted = 0;
  gl.deleteTexture = (texture) => {
    deleted += 1;
    original(texture);
  };
  for (let i = 0; i < 1300; i += 1) {
    renderer.beginFrame(128, 160);
    renderer.endFrame();
  }
  gl.deleteTexture = original;
  scene(renderer);
  check('过期删除后重新上传，画面一样', deleted === 3 && snapshot() === before, `删了 ${deleted}`);
}

function once(type: string): Promise<Event> {
  return new Promise((done) => {
    page.canvas.addEventListener(type, done, { once: true });
  });
}

function change(cell: [number, number, number, number], color: number[]): void {
  uvs.set(cell, 0);
  source.data.set(color);
  source.version += 1;
}

function attempt(body: () => void): string {
  try {
    body();
    return '';
  } catch (error) {
    return String(error);
  }
}

async function lostAndRestored(): Promise<void> {
  const renderer = page.fresh();
  scene(renderer);
  const before = snapshot();
  const extension = page.present(gl.getExtension('WEBGL_lose_context'));
  const lost = once('webglcontextlost');
  const restored = once('webglcontextrestored');
  extension.loseContext();
  const early = attempt(() => {
    scene(renderer);
  });
  check('丢失后、事件到达前画一帧不抛错', early === '', early);
  await lost;
  // 丢失期间改地图和像素贴图，恢复以后要是新的。
  change([0.5, 0, 1, 1], [0, 0, 255, 255]);
  const during = attempt(() => {
    scene(renderer, firstCell);
  });
  check('丢失期间画一帧不抛错', during === '', during);
  await new Promise((done) => {
    setTimeout(done, 100);
  });
  extension.restoreContext();
  await restored;
  scene(renderer);
  const fresh = near(pixel(2, 2), [0, 255, 0]) && near(pixel(8, 2), [0, 0, 255]);
  check('恢复后重新上传：丢失期间的改动在', fresh, `${pixel(2, 2).join()} / ${pixel(8, 2).join()}`);
  change([0, 0, 0.5, 1], [255, 0, 0, 255]);
  scene(renderer, firstCell);
  check('恢复后改回去，画面和丢失前逐字节相同', snapshot() === before && gl.getError() === 0);
}

async function lostWhileDestroyed(): Promise<void> {
  const first = page.fresh();
  scene(first);
  const before = snapshot();
  first.destroy();
  const extension = page.present(gl.getExtension('WEBGL_lose_context'));
  const lost = once('webglcontextlost');
  extension.loseContext();
  const { defaultPrevented } = await lost;
  // 没有取消默认行为时恢复不了，下面的事件也就不会来。
  check('销毁后丢失，仍然有人取消默认行为', defaultPrevented);
  if (!defaultPrevented) {
    return;
  }
  const restored = once('webglcontextrestored');
  await new Promise((done) => {
    setTimeout(done, 100);
  });
  extension.restoreContext();
  await restored;
  scene(page.fresh());
  check('销毁后丢失再恢复，新建的实现画面正常', snapshot() === before && gl.getError() === 0);
}

function destroyAndUnsupported(): void {
  const renderer = page.fresh();
  scene(renderer);
  const program: unknown = gl.getParameter(gl.CURRENT_PROGRAM);
  renderer.destroy();
  gl.useProgram(null);
  const gone = program instanceof WebGLProgram && !gl.isProgram(program);
  check('销毁后程序已删除', gone && gl.getError() === 0);

  // 已经拿过二维上下文的画布拿不到 WebGL2。
  const other = document.createElement('canvas');
  other.getContext('2d');
  const message = attempt(() => {
    createWebGL2Renderer(other, page.lookup);
  });
  check('拿不到 WebGL2 时抛出能看懂的错误', message.includes('WebGL2'), message);
}

export async function checkLifecycle(): Promise<void> {
  expiry();
  await lostAndRestored();
  await lostWhileDestroyed();
  destroyAndUnsupported();
}
