import { expect, test } from 'vitest';
import { createWebGL2Renderer } from './renderer';

// Node 里没有 WebGL。给一个已经丢失上下文的假画布，实现就不建任何显存资源。
function lostCanvas(): HTMLCanvasElement {
  const canvas = new EventTarget();
  const gl = { drawArraysInstanced: () => {}, isContextLost: () => true };
  Object.assign(canvas, { getContext: () => gl });
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- 假画布只实现创建时用到的方法。
  return canvas as HTMLCanvasElement;
}

function lose(canvas: HTMLCanvasElement): boolean {
  const event = new Event('webglcontextlost', { cancelable: true });
  canvas.dispatchEvent(event);
  return event.defaultPrevented;
}

test('destroy 以后画布上的丢失事件仍然有人接，浏览器才会恢复上下文', () => {
  const canvas = lostCanvas();
  const renderer = createWebGL2Renderer(canvas, () => undefined);
  expect(lose(canvas)).toBe(true);
  renderer.destroy();
  expect(lose(canvas)).toBe(true);
});
