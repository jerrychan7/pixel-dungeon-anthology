// 读样式文件核对照原版定的位置和尺寸：横屏选职业页、提示条、横幅、右边的几个标签。

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';

const read = (file: string) => readFileSync(join(import.meta.dirname, file), 'utf8');

/** 样式里从某一段开头起、这个选择器的规则内容。 */
function rule(css: string, selector: string): string {
  const start = css.indexOf(`${selector} {`);
  expect(start).toBeGreaterThanOrEqual(0);
  return css.slice(start, css.indexOf('}', start + 1));
}

/** `calc(var(--px) * n)` 里的 n；单写 `var(--px)` 是 1。 */
function units(body: string, property: string): number {
  const found = new RegExp(
    `(?<![-\\w])${property}: (?:calc\\(var\\(--px\\) \\* (-?[\\d.]+)\\)|var\\(--px\\))`,
  ).exec(body);
  return found === null ? Number.NaN : Number(found[1] ?? 1);
}

// 对应 StartScene.create：内容高 124，标题高 21，按钮高 24 贴着内容底边，职业排在两者中间。
test('横屏选职业页的高度和原版一样分配', () => {
  const pages = read('pages/pages.css');
  const landscape = pages.slice(pages.indexOf('@media (orientation: landscape) {\n  .pd-start {'));
  const gap = units(rule(landscape, '.pd-start'), 'gap');
  const row = units(rule(landscape, '.pd-shields'), 'grid-template-rows');
  expect(row).toBe(56);
  expect(21 + gap).toBe(21 + (124 - 24 - 21 - row) / 2);
  expect(21 + gap + row + gap).toBe(124 - 24);
  expect(units(rule(landscape, '.pd-start-actions'), 'width')).toBe(224);
  expect(rule(landscape, '.pd-challenge')).toContain('top: 100%;');
  expect(rule(landscape, '.pd-shield')).toContain('padding: 0;');
  expect(units(rule(landscape, '.pd-shield > span:last-child'), 'margin-bottom')).toBe(-2);
});

// 对应 Toast：外框边宽之外，左右上下各空 2。
test('提示条的内边距是原版的 MARGIN_HOR、MARGIN_VER', () => {
  expect(units(rule(read('hud/hud.css'), '}\n.pd-toast'), 'padding')).toBe(2);
});

// 对应 GameScene.showBanner。
test('横幅顶边在屏幕和横幅高度之差的三分之一处，重开按钮跟着它', () => {
  const css = read('hud/hud.css');
  const banner = rule(
    css,
    '}\n\n/* 原版 GameScene.showBanner：横向居中，顶边在屏幕和横幅高度之差的三分之一处。 */\n.pd-banner',
  );
  // 页面上有提示时不高过提示的下沿。
  const top = 'max((100% - var(--px) * 35) / 3, var(--px) * 32 + var(--notices-height, 0px))';
  expect(banner).toContain(`top: ${top};`);
  expect(banner).toContain('translate: -50% 0;');
  expect(rule(css, '\n.pd-restart').replaceAll(/\s+/g, ' ')).toContain(
    `top: calc( ${top} + var(--px) * 46 );`,
  );
});

// 对应 DangerIndicator、LootIndicator、ResumeButton 的 layout。边框宽 3，样式里的数是原版的减 3。
test('标签里各部件在原版的位置', () => {
  // 样式写的是逻辑属性：从左往右时 start 是左，end 是右。
  const css = read('hud/hud.css');
  const at = (part: string, property: string) =>
    units(rule(css, `\n.pd-tag > .pd-tag-${part}`), property) + 3;
  expect([at('skull', 'inset-inline-start'), 24 - at('number', 'inset-inline-end')]).toEqual([
    14, 13,
  ]);
  expect([at('item', 'inset-inline-start'), at('count', 'inset-inline-start')]).toEqual([5, 2]);
  expect([at('resume', 'inset-inline-start'), at('resume', 'top')]).toEqual([7, 5.5]);
  expect([at('skull', 'top'), at('number', 'top')]).toEqual([4, 5]);
  // 边框里面的 0 就是原版的 3。
  expect(rule(css, '\n.pd-tag > .pd-tag-item')).toContain('top: 0;');
  expect(rule(css, '\n.pd-tag > .pd-tag-count')).toContain('top: 0;');
  // 目标本来居中，再往右 1。
  expect(units(rule(css, '\n.pd-tag > .pd-tag-target'), 'inset-inline-start')).toBe(1);
});
