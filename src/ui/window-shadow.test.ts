// 读样式文件核对两件事：窗口影子的透明度和原版 ShadowBox 一样；图标不参与文字排版。

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';

const read = (file: string) => readFileSync(join(import.meta.dirname, file), 'utf8');
const css = read('widgets/widgets.css');

/** 一条样式规则花括号里的内容。 */
function rule(selector: string): string {
  const start = css.indexOf(`\n${selector} {`);
  expect(start).toBeGreaterThanOrEqual(0);
  return css.slice(start, css.indexOf('}', start));
}

const shadow = rule('.pd-window::before');

/** 把 --fade 里的位置换成数字。长度的单位是原版像素，total 是影子的总长。 */
function fadeStops(total: number): [position: number, alpha: number][] {
  const list = /--fade:([^;]+);/.exec(shadow)?.[1] ?? '';
  const stop =
    /(transparent|#000|rgb\(0 0 0 \/ 50%\)) calc\((?:([\d.]+)% ([+-]) )?var\(--px\) \* (\d+)\)|(transparent|#000|rgb\(0 0 0 \/ 50%\)) calc\(100% - var\(--px\) \* (\d+)\)/g;
  const alpha = (color: string) => (color === 'transparent' ? 0 : color === '#000' ? 1 : 0.5);
  return Array.from(list.matchAll(stop), (m) =>
    m[5] === undefined
      ? [
          (Number(m[2] ?? 0) / 100) * total + (m[3] === '-' ? -1 : 1) * Number(m[4]),
          alpha(m[1] ?? ''),
        ]
      : [total - Number(m[6]), alpha(m[5])],
  );
}

function fade(stops: [number, number][], at: number): number {
  const next = stops.findIndex(([position]) => position >= at);
  if (next <= 0) {
    return stops.at(next)?.[1] ?? Number.NaN;
  }
  const [a, from] = stops[next - 1] ?? [Number.NaN, Number.NaN];
  const [b, to] = stops[next] ?? [Number.NaN, Number.NaN];
  return from + ((to - from) * (at - a)) / (b - a);
}

/**
 * 原版一个方向上的透明度：shadow.png 这个方向是 透明、不透明、不透明、透明 四个像素，线性过滤；
 * 两端各一个像素放大成 16，中间两个像素拉到窗口的长度。
 */
function original(width: number, x: number): number {
  const texel = x < 0 ? (x + 16) / 16 : x > width ? 3 + (x - width) / 16 : 1 + (x / width) * 2;
  return Math.max(0, Math.min(1, texel - 0.5, 3.5 - texel));
}

test('窗口影子横向、纵向的透明度和原版一样，两者相乘', () => {
  expect(shadow).toContain('inset: calc(var(--px) * -16);');
  expect(shadow).toContain('background: rgb(0 0 0 / 50%);');
  expect(shadow).toContain(
    'mask-image: linear-gradient(to right, var(--fade)), linear-gradient(to bottom, var(--fade));',
  );
  expect(shadow).toContain('mask-composite: intersect;');
  for (const width of [64, 130, 201]) {
    const stops = fadeStops(width + 32);
    expect(stops).toHaveLength(6);
    for (let x = -16; x <= width + 16; x += 0.5) {
      expect(fade(stops, x + 16)).toBeCloseTo(original(width, x), 10);
    }
  }
});

test('影子画在外框后面，不挂在外框上', () => {
  expect(shadow).toContain('z-index: -1;');
  expect(rule('.pd-window-frame')).not.toContain('box-shadow');
});

test('剧情窗口延迟出现时影子一起藏着', () => {
  expect(read('windows/windows.css')).toContain('.pd-window:has(.pd-story-delayed)::before');
});

test('图标是块级的，下面不留放文字的空', () => {
  expect(rule('.pd-sprite')).toContain('display: block;');
});
