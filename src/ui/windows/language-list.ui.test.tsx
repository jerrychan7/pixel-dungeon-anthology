// 语言列表底部离开用的按钮：两个入口点了各自到哪里，列表滚到底时它还在。新写的。

import { expect, test } from 'vitest';
import { cleanUp, press, settle } from '../testing/env';
import { SCREENS } from '../testing/screens';

const PHONE_LANDSCAPE = { width: 568, height: 320, density: 2 };

async function open(name: string): Promise<void> {
  const screen = SCREENS.find((s) => s.name === name);
  if (screen === undefined) {
    throw new Error(`没有 ${name} 这一屏`);
  }
  await screen.show(PHONE_LANDSCAPE, 'en');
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
    expect(document.activeElement).toBe(get('.pd-languages .pd-highlighted'));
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
