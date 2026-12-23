import { afterEach, expect, test, vi } from 'vitest';
import { rasterizer } from './browser-glyphs';

afterEach(() => {
  vi.unstubAllGlobals();
});

test('画布按内容设书写方向，起点固定在左边', () => {
  const drawn: [string, string, string][] = [];
  class Canvas {
    width: number;
    constructor(width: number) {
      this.width = width;
    }
    getContext() {
      const context = {
        direction: 'inherit',
        textAlign: 'start',
        measureText: () => ({ width: 4 }),
        fillText: (text: string) => drawn.push([text, context.direction, context.textAlign]),
        strokeText: () => {},
        getImageData: () => ({ data: new Uint8ClampedArray() }),
      };
      return context;
    }
  }
  vi.stubGlobal('OffscreenCanvas', Canvas);
  const draw = rasterizer('x', 8, false);
  for (const text of ['+15', '\u2068+15\u2069', 'שלום +1', 'علاج']) {
    draw(text, 15, 11);
  }
  expect(drawn).toEqual([
    ['+15', 'ltr', 'left'],
    ['\u2068+15\u2069', 'ltr', 'left'],
    ['שלום +1', 'rtl', 'left'],
    ['علاج', 'rtl', 'left'],
  ]);
});
