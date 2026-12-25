// 语言列表：两个入口打开时的样子，底部离开用的按钮点了各自到哪里，各种屏幕和语言下的版面。新写的。

import { expect, test, vi } from 'vitest';
import { LANGUAGE_CODES } from '@shared/languages';
import {
  brokenWords,
  buttonText,
  clippedText,
  covered,
  outside,
  scrollbars,
} from '../testing/checks';
import { fontsUsed } from '../testing/fonts-used';
import { cleanUp, press, settle } from '../testing/env';
import { SCREENS } from '../testing/screens';
import { setViewport } from '../testing/set-viewport';
import { type Viewport, VIEWPORTS } from '../testing/viewports';

const PHONE_LANDSCAPE = { width: 568, height: 320, density: 2 };

function screenNamed(name: string) {
  const screen = SCREENS.find((s) => s.name === name);
  if (screen === undefined) {
    throw new Error(`没有 ${name} 这一屏`);
  }
  return screen;
}

async function open(name: string, viewport: Viewport = PHONE_LANDSCAPE): Promise<void> {
  await screenNamed(name).show(viewport, 'en');
}

const find = (selector: string) => document.querySelector<HTMLElement>(selector);

function get(selector: string): HTMLElement {
  const element = find(selector);
  if (element === null) {
    throw new Error(`页面上没有 ${selector}`);
  }
  return element;
}

async function clickLeave(): Promise<void> {
  press(leaveButton());
  await settle();
}

/** 窗口里紧跟在滚动区域后面的那个按钮。 */
const leaveButton = () => get('dialog .pd-scroll + .pd-button');

test('语言按钮打开的窗口，按钮写着 Close，点了关窗', async () => {
  await open('语言按钮打开的语言列表');
  expect(leaveButton().textContent).toBe('Close');
  await clickLeave();
  expect(find('dialog')).toBeNull();
  cleanUp();
});

test('设置里打开的列表，按钮写着 Back，点了回到设置', async () => {
  await open('语言列表');
  expect(leaveButton().textContent).toBe('Back');
  await clickLeave();
  expect(find('.pd-languages')).toBeNull();
  expect(find('.pd-settings')).not.toBeNull();
  expect(document.activeElement).toBe(find('.pd-settings > button:last-child'));
  cleanUp();
});

test.each(['语言按钮打开的语言列表', '语言列表'])(
  '%s：打开时焦点在正在用的语言上',
  async (name) => {
    await open(name);
    expect(document.activeElement).toBe(get('.pd-languages [aria-current]'));
    cleanUp();
  },
);

test('单独一个窗口时滚动区域不再起一遍窗口的名字，设置里的有名字', async () => {
  await open('语言按钮打开的语言列表');
  expect(get('dialog .pd-scroll').hasAttribute('aria-label')).toBe(false);
  cleanUp();
  await open('语言列表');
  expect(get('dialog .pd-scroll').getAttribute('aria-label')).toBe('Language');
  cleanUp();
});

test('名字都用语言名字的小字体画', async () => {
  await open('语言按钮打开的语言列表');
  const names = [...document.querySelectorAll('.pd-languages bdi')];
  expect(names.length).toBeGreaterThan(20);
  for (const name of names) {
    expect(getComputedStyle(name).fontFamily).toMatch(/^pd-names-/);
  }
  cleanUp();
});

/** 列表排了几列。 */
const columns = () =>
  new Set(
    [...document.querySelectorAll('.pd-languages > button')].map((button) =>
      Math.round(button.getBoundingClientRect().left),
    ),
  ).size;

test.each([
  { viewport: { width: 320, height: 568, density: 2 }, expected: 1 },
  { viewport: { width: 1280, height: 720, density: 1 }, expected: 2 },
])('$viewport.width 宽时排 $expected 列', async ({ viewport, expected }) => {
  await open('语言按钮打开的语言列表', viewport);
  expect(columns()).toBe(expected);
  cleanUp();
});

test('窗口开着时页面变宽变窄，列数跟着变', async () => {
  const narrow = { width: 320, height: 568, density: 2 };
  await open('语言按钮打开的语言列表', narrow);
  const list = get('.pd-languages');
  expect(columns()).toBe(1);
  await setViewport({ width: 1280, height: 720, density: 1 });
  await vi.waitFor(() => {
    expect(columns()).toBe(2);
  });
  await setViewport(narrow);
  await vi.waitFor(() => {
    expect(columns()).toBe(1);
  });
  // 一直是同一个窗口里的列表。
  expect(get('.pd-languages')).toBe(list);
  cleanUp();
});

test.each(
  ['语言按钮打开的语言列表', '语言列表'].flatMap((name) =>
    VIEWPORTS.map((viewport) => ({ name, ...viewport })),
  ),
)(
  '$name：$width×$height 上每种语言都放得下',
  async ({ name, ...viewport }) => {
    const screen = screenNamed(name);
    for (const code of LANGUAGE_CODES) {
      await screen.show(viewport, code);
      await document.fonts.ready;
      await settle();
      const dialog = get('dialog');
      const problems = [
        ...scrollbars(dialog),
        ...outside(),
        ...covered(),
        ...buttonText(dialog),
        ...clippedText(dialog),
        ...brokenWords(dialog),
      ].map((p) => `${p.check} ${p.element} ${p.detail}`);
      expect([code, problems]).toEqual([code, []]);
      const frame = get('.pd-window-frame');
      const list = get('.pd-scroll');
      // 文字对齐把字右移最多半个像素，算进可滚动范围会多出 1 像素。
      expect([code, list.scrollWidth - list.clientWidth <= 1]).toEqual([code, true]);
      const outer = frame.getBoundingClientRect();
      const inner = list.getBoundingClientRect();
      // 列表和里面的按钮都在外框里面，不压到框上。
      for (const button of list.querySelectorAll('button')) {
        const { left, right } = button.getBoundingClientRect();
        expect([code, left >= inner.left - 0.5, right <= inner.right + 0.5]).toEqual([
          code,
          true,
          true,
        ]);
      }
      expect([code, inner.left > outer.left, inner.right < outer.right]).toEqual([
        code,
        true,
        true,
      ]);
      cleanUp();
    }
  },
  120_000,
);

test.each(['zh-Hans', 'ar'] as const)('%s 界面下星号用像素字体画', async (code) => {
  const screen = screenNamed('语言按钮打开的语言列表');
  await screen.show(PHONE_LANDSCAPE, code);
  await document.fonts.ready;
  const stars = '.pd-languages button [aria-hidden], .pd-languages-note > [aria-hidden]';
  const count = document.querySelectorAll(stars).length;
  expect(count, '前提').toBeGreaterThan(1);
  const used = await fontsUsed(stars);
  expect(used.filter((fonts) => fonts.length === 0 || fonts.some((f) => !f.custom))).toEqual([]);
  cleanUp();
});

test('手机横屏时列表能滚，滚到底按钮仍在屏幕里', async () => {
  await open('语言按钮打开的语言列表');
  const scroll = get('dialog .pd-scroll');
  expect(scroll.scrollHeight).toBeGreaterThan(scroll.clientHeight);
  // 至少看得到两行。
  expect(scroll.clientHeight).toBeGreaterThan(80);
  scroll.scrollTop = scroll.scrollHeight;
  await settle();
  const button = leaveButton().getBoundingClientRect();
  expect(button.bottom).toBeLessThanOrEqual(PHONE_LANDSCAPE.height);
  expect(button.top).toBeGreaterThanOrEqual(scroll.getBoundingClientRect().bottom);
  cleanUp();
});
