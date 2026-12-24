// 按钮里的字放不下时版面跟着内容走：语言列表、排行榜详情的标签、地面结局页的按钮。测试把按钮上的字
// 换成长的，看版面怎样变。新写的。

import { expect, test } from 'vitest';
import { cleanUp, settle } from '../testing/env';
import { setViewport } from '../testing/set-viewport';
import { SCREENS } from '../testing/screens';

const DESKTOP = { width: 1280, height: 720, density: 1 };
const WIDE_DESKTOP = { width: 2560, height: 720, density: 1 };

async function frames(): Promise<void> {
  await settle();
  for (let i = 0; i < 2; i++) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
    await settle();
  }
}

async function open(name: string): Promise<void> {
  const screen = SCREENS.find((s) => s.name === name);
  if (screen === undefined) {
    throw new Error(`没有 ${name} 这一屏`);
  }
  await screen.show(DESKTOP, 'en');
  await frames();
}

function get(selector: string): HTMLElement {
  const element = document.querySelector<HTMLElement>(selector);
  if (element === null) {
    throw new Error(`页面上没有 ${selector}`);
  }
  return element;
}

const all = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)];
const box = (element: Element) => element.getBoundingClientRect();

/** 换掉这些元素里的字。返回换回去的办法。 */
async function rename(elements: HTMLElement[], text: string): Promise<() => Promise<void>> {
  const before = elements.map((element) => element.textContent);
  const set = async (texts: readonly string[]) => {
    elements.forEach((element, i) => {
      element.textContent = texts[i] ?? text;
    });
    // 字变了、元素大小没变时不会通知，和窗口大小变了走同一条路。
    window.dispatchEvent(new Event('resize'));
    await frames();
  };
  await set(elements.map(() => text));
  return () => set(before);
}

test('语言列表：放得下不加属性；放不下先加宽，再排成一列；字变短后变回原样', async () => {
  await open('语言按钮打开的语言列表');
  const list = get('.pd-languages');
  const frame = get('.pd-window-frame');
  const width = box(frame).width;
  expect(list.dataset['fit']).toBeUndefined();
  const names = all('.pd-languages bdi').slice(0, 1);

  const restore = await rename(names, 'W'.repeat(25));
  expect(list.dataset['fit']).toBe('wide');
  expect(box(frame).width).toBeGreaterThan(width);
  await restore();
  expect(list.dataset['fit']).toBeUndefined();
  expect(box(frame).width).toBe(width);

  await rename(names, 'W'.repeat(70));
  expect(list.dataset['fit']).toBe('narrow');
  const lefts = all('.pd-languages > .pd-button').map((button) => box(button).left);
  expect(new Set(lefts).size).toBe(1);
  cleanUp();
});

test('标签：放得下不加属性；放不下先加宽；屏幕加宽后去掉属性', async () => {
  await open('排行榜里的数据页');
  const tabs = get('.pd-tabs');
  const frame = get('.pd-window-frame');
  const width = box(frame).width;
  expect(tabs.dataset['fit']).toBeUndefined();

  const restore = await rename(all('.pd-tab-text'), 'W'.repeat(8));
  expect(tabs.dataset['fit']).toBe('wide');
  expect(box(frame).width).toBeGreaterThan(width);
  await restore();
  expect(tabs.dataset['fit']).toBeUndefined();
  expect(box(frame).width).toBe(width);
  cleanUp();
});

test('标签换行时外框停在屏幕宽，第一行挂在原处，后面的行在屏幕里', async () => {
  await open('排行榜里的数据页');
  const tabs = get('.pd-tabs');
  const frame = get('.pd-window-frame');
  const hang = box(tabs).top - box(frame).bottom;
  // 两个放得进一行，三个放不进。
  await rename(all('.pd-tab-text'), 'W'.repeat(17));
  expect(tabs.dataset['fit']).toBe('narrow');
  expect(box(frame).width).toBe(DESKTOP.width);
  expect(box(tabs).top - box(frame).bottom).toBeCloseTo(hang, 0);
  const tops = all('.pd-tab').map((tab) => box(tab).top);
  expect(new Set(tops.map(Math.round)).size).toBe(2);
  expect(Math.min(...tops)).toBeCloseTo(box(tabs).top, 0);
  // 后面一行往上叠 5 个原版像素，和上一行之间不空出一条。
  const px = Number.parseFloat(document.documentElement.style.getPropertyValue('--px'));
  const first = box(get('.pd-tab'));
  expect(Math.max(...tops)).toBeCloseTo(first.bottom - 5 * px, 0);
  for (const tab of all('.pd-tab')) {
    expect(box(tab).bottom).toBeLessThanOrEqual(DESKTOP.height);
  }

  await setViewport(WIDE_DESKTOP);
  window.dispatchEvent(new Event('resize'));
  await frames();
  expect(tabs.dataset['fit']).not.toBe('narrow');
  cleanUp();
});

test('结局页的按钮：字长时加宽，比屏幕宽时换行，字变短后变回原样', async () => {
  await open('地面结局页');
  const button = get('.pd-surface-over > .pd-button');
  const { width, height } = box(button);

  const wider = await rename(all('.pd-surface-over .pd-button-text'), 'W'.repeat(20));
  expect(box(button).width).toBeGreaterThan(width);
  expect(box(button).height).toBe(height);
  await wider();
  expect(box(button).width).toBe(width);

  await rename(all('.pd-surface-over .pd-button-text'), 'WWWW '.repeat(60));
  expect(box(button).left).toBeGreaterThanOrEqual(0);
  expect(box(button).right).toBeLessThanOrEqual(DESKTOP.width);
  expect(box(button).height).toBeGreaterThan(height);
  cleanUp();
});
