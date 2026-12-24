// 带标签页的窗口：标签相对外框的位置和大小照原版 WndTabbed、WndBag。每个数的单位是原版像素。新写的。

import { afterEach, expect, test } from 'vitest';
import { cleanUp, settle, type TestedLanguage } from '../testing/env';
import { SCREENS } from '../testing/screens';
import type { Viewport } from '../testing/viewports';
import { Chrome, type ChromeType } from './chrome';

afterEach(cleanUp);

const DESKTOP: Viewport = { width: 1280, height: 720, density: 1 };
const VIEWPORTS: readonly Viewport[] = [
  DESKTOP,
  { width: 844, height: 390, density: 3 },
  { width: 320, height: 568, density: 2 },
];

/** 屏幕名、标签高（WndTabbed、WndBag 的 tabHeight）、标签宽（各窗口的 TAB_WIDTH）。 */
const WINDOWS = [
  ['背包', 20, 25],
  ['英雄窗口', 25, 40],
  ['图鉴', 25, 50],
  ['排行榜里的数据页', 25, 40],
  ['职业说明', 25, 50],
] as const;

async function open(name: string, viewport: Viewport, code: TestedLanguage): Promise<void> {
  const screen = SCREENS.find((s) => s.name === name);
  if (screen === undefined) {
    throw new Error(`没有 ${name} 这一屏`);
  }
  await screen.show(viewport, code);
  for (let i = 0; i < 3; i++) {
    await settle();
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
}

function get(selector: string): HTMLElement {
  const element = document.querySelector<HTMLElement>(selector);
  if (element === null) {
    throw new Error(`页面上没有 ${selector}`);
  }
  return element;
}

const tabs = () => [...document.querySelectorAll<HTMLElement>('.pd-tab')];
const unit = () =>
  Number.parseFloat(document.documentElement.style.getPropertyValue('--px') || 'NaN');

/** 一种外框的图里，每个像素是不是画了东西。图就是页面上用的那张。 */
async function opacity(type: ChromeType): Promise<(x: number, y: number) => boolean> {
  const url = /url\("(.*)"\)/.exec(
    document.documentElement.style.getPropertyValue(`--chrome-${type}`),
  )?.[1];
  const image = new Image();
  image.src = url ?? '';
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = image.width;
  canvas.height = image.height;
  const context = canvas.getContext('2d');
  if (context === null) {
    throw new Error('拿不到画布。');
  }
  context.drawImage(image, 0, 0);
  const { data } = context.getImageData(0, 0, image.width, image.height);
  return (x, y) => (data[(y * image.width + x) * 4 + 3] ?? 0) > 0;
}

/** 九宫格拉伸以后第 at 个像素取图里的哪一个。 */
function source(at: number, length: number, size: number, before: number, after: number): number {
  if (at < before) return at;
  if (at >= length - after) return size - (length - at);
  return before + Math.floor(((at - before) * (size - before - after)) / (length - before - after));
}

for (const viewport of VIEWPORTS) {
  test(`${viewport.width}×${viewport.height}：标签的顶边、高、宽和起点照原版`, async () => {
    for (const [name, height, width] of WINDOWS) {
      await open(name, viewport, 'en');
      const px = unit();
      const frameElement = get('.pd-window-frame');
      const frame = frameElement.getBoundingClientRect();
      // 浏览器把边框的宽取成整数个页面像素，内容区底边按实际画出来的下边框算。
      const border = Number.parseFloat(getComputedStyle(frameElement).borderBottomWidth);
      const boxes = tabs().map((tab) => tab.getBoundingClientRect());
      for (const [i, box] of boxes.entries()) {
        expect(box.top, `${name} 顶边`).toBeCloseTo(frame.bottom - border, 1);
        expect(box.height / px, `${name} 高`).toBeCloseTo(height, 1);
        expect(box.width / px, `${name} 宽`).toBeCloseTo(width, 1);
        expect(Math.abs((box.left - frame.left) / px - 1 - i * width), `${name} 左边`).toBeLessThan(
          0.5,
        );
        expect(box.bottom, `${name} 标签完整在屏幕里`).toBeLessThanOrEqual(viewport.height + 0.5);
      }
      // 原版把标签算进窗口的高度再居中。
      const bottom = boxes[0]?.bottom ?? Number.NaN;
      expect(Math.abs(frame.top - (viewport.height - bottom)), `${name} 居中`).toBeLessThan(1);
      cleanUp();
    }
  });
}

test('没选中标签的可见部分和外框下边之间没有空隙', async () => {
  for (const [name, height] of [WINDOWS[0], WINDOWS[3]]) {
    await open(name, DESKTOP, 'en');
    const px = unit();
    const frameElement = get('.pd-window-frame');
    const frame = frameElement.getBoundingClientRect();
    const tab = get('.pd-tab.frame--tab-unselected');
    const box = tab.getBoundingClientRect();
    const [window_, unselected] = await Promise.all([
      opacity('tab-set'),
      opacity('tab-unselected'),
    ]);
    const set = Chrome['tab-set'];
    const own = Chrome['tab-unselected'];
    // 标签中间那一列，从内容区底边往下到外框底边一行一行看：外框或者标签总有一个画了东西。
    // 外框底边以下只剩标签自己，所以标签最晚要从那里开始画。
    const column = Math.floor((box.left + box.width / 2 - frame.left) / px);
    const frameColumn = source(
      column,
      Math.round(frame.width / px),
      set.width,
      set.left,
      set.right,
    );
    const rows = Math.round(frame.height / px);
    const start = Math.round((box.top - frame.top) / px);
    const inTab = (row: number) =>
      unselected(5, source(row, height, own.height, own.top, own.bottom));
    for (let row = 0; start + row < rows; row++) {
      const inFrame = window_(
        frameColumn,
        source(start + row, rows, set.height, set.top, set.bottom),
      );
      expect(inFrame || inTab(row), `${name} 第 ${row} 行`).toBe(true);
    }
    expect(inTab(rows - start), `${name} 外框下面第一行`).toBe(true);
    cleanUp();
  }
});

test('背包的图标照原版放在底图里：选中的顶边在 3，没选中的在 2、裁掉顶上 3 行', async () => {
  await open('背包', DESKTOP, 'en');
  const px = unit();
  expect(tabs().length).toBeGreaterThan(1);
  for (const tab of tabs()) {
    const selected = tab.getAttribute('aria-selected') === 'true';
    const icon = tab.querySelector<HTMLElement>('.pd-sprite');
    if (icon === null) {
      throw new Error('标签里没有图标');
    }
    const box = tab.getBoundingClientRect();
    const own = icon.getBoundingClientRect();
    expect((own.top - box.top) / px).toBeCloseTo(selected ? 3 : 2, 1);
    expect(getComputedStyle(icon).clipPath).toEqual(
      selected ? 'none' : expect.stringContaining(`${+(3 * px).toFixed(4)}px`),
    );
    // 底图下边宽 6，左右边宽 4。
    expect(own.bottom).toBeLessThanOrEqual(box.bottom - 6 * px + 0.5);
    expect(own.left).toBeGreaterThanOrEqual(box.left + 4 * px - 0.5);
    expect(own.right).toBeLessThanOrEqual(box.right - 4 * px + 0.5);
  }
});

test('从右往左时第一个标签的右边离外框右边 1', async () => {
  await open('排行榜里的数据页', DESKTOP, 'mirror-rtl');
  const frame = get('.pd-window-frame').getBoundingClientRect();
  const first = get('.pd-tab').getBoundingClientRect();
  expect((frame.right - first.right) / unit()).toBeCloseTo(1, 1);
});
