import { expect, test } from 'vitest';
import type { Texture } from '../Renderer';
import { Gpu } from './gpu';
import { createWebGL2Renderer } from './renderer';

// 只记调用名字的假上下文：查什么时候建、删贴图，什么时候要先把攒着的画掉。画出来对不对在浏览器里查。
function fakeGl(failingLink = 0): { gl: WebGL2RenderingContext; calls: string[] } {
  const calls: string[] = [];
  let links = 0;
  const target = new Proxy(
    {},
    {
      get(_, name) {
        if (typeof name !== 'string' || name === name.toUpperCase()) {
          return 0;
        }
        return () => {
          calls.push(name);
          if (name === 'getProgramParameter') {
            links += 1;
            return links !== failingLink;
          }
          if (name === 'isContextLost') {
            return false;
          }
          return name === 'getParameter' ? 4096 : {};
        };
      },
    },
  );
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- 假对象只实现 Gpu 用到的方法。
  return { gl: target as WebGL2RenderingContext, calls };
}

function setup() {
  const { gl, calls } = fakeGl();
  const gpu = new Gpu(gl, () => undefined);
  calls.length = 0;
  const source: { kind: 'pixels'; data: Uint8ClampedArray; version: number } = {
    kind: 'pixels',
    data: new Uint8ClampedArray(4),
    version: 0,
  };
  const texture: Texture & { width: number } = {
    width: 1,
    height: 1,
    filter: 'nearest',
    wrap: 'clamp',
    source,
  };
  const upload = () => gpu.texture(texture, () => calls.push('先画掉'));
  return { calls, source, texture, upload };
}

const interesting = (calls: string[]): string[] =>
  calls.filter((name) => /createTexture|deleteTexture|texImage2D|texSubImage2D|先画掉/.test(name));

test('第一次上传不用先画掉；没有变化时什么也不做', () => {
  const { calls, upload } = setup();
  const first = upload();
  expect(upload()).toBe(first);
  expect(interesting(calls)).toEqual(['createTexture', 'texImage2D']);
});

test('内容变了：先画掉，在原来的贴图上重传，不删它', () => {
  const { calls, source, upload } = setup();
  const { handle } = upload();
  calls.length = 0;
  source.version = 1;
  expect(upload().handle).toBe(handle);
  expect(upload().handle).toBe(handle);
  expect(interesting(calls)).toEqual(['先画掉', 'texSubImage2D']);
});

test('尺寸变了：换一张新的，旧的删掉', () => {
  const { calls, source, texture, upload } = setup();
  const { handle } = upload();
  calls.length = 0;
  texture.width = 2;
  source.data = new Uint8ClampedArray(8);
  expect(upload().handle).not.toBe(handle);
  expect(interesting(calls)).toEqual(['先画掉', 'createTexture', 'texImage2D', 'deleteTexture']);
});

test('超过显卡允许的边长时抛错，不动显存', () => {
  const { calls, source, texture, upload } = setup();
  texture.width = 4097;
  source.data = new Uint8ClampedArray(4097 * 4);
  expect(upload).toThrow('最多 4096');
  expect(interesting(calls)).toEqual([]);
});

test.each([1, 2, 3])('第 %d 个着色器程序链接失败：建过的都删掉，画布上不留监听', (failing) => {
  const { gl, calls } = fakeGl(failing);
  const listeners: string[] = [];
  const context = new Proxy(gl, { has: () => true });
  const fake = {
    getContext: () => context,
    addEventListener: (type: string) => listeners.push(type),
  };
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- 假画布只实现创建时用到的方法。
  const canvas = fake as object as HTMLCanvasElement;
  expect(() => createWebGL2Renderer(canvas, () => undefined)).toThrow('链接失败');
  const count = (name: string): number => calls.filter((call) => call === name).length;
  expect(count('deleteProgram')).toBe(count('createProgram'));
  expect(count('deleteShader')).toBe(count('createShader'));
  expect(count('createBuffer')).toBe(0);
  expect(listeners).toEqual([]);
});
