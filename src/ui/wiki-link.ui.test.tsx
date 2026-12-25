// 窗口里的 wiki 链接：打开窗口时不拿焦点，放得下，不挤在动作按钮中间。新写的，原版没有这个链接。

import { expect, test } from 'vitest';
import { userEvent } from 'vitest/browser';
import { detailsOf } from '@logic/queries/item-view';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { present } from '@shared/at';
import { settle, setUp, show, startGame } from './testing/env';
import { GameWindow } from './windows/GameWindow';
import { WndInfoItem } from './windows/WndInfoItem';
import { WndItem } from './windows/WndItem';

const PHONE = { width: 320, height: 568, density: 2 };

const link = () => present(document.querySelector<HTMLAnchorElement>('a.pd-wiki'), 'wiki 链接');

async function open(content: () => ReturnType<typeof WndItem>): Promise<void> {
  startGame();
  await setUp(PHONE, 'zh-Hans');
  show(() => (
    <GameWindow label="w" onOutside={() => {}}>
      {content()}
    </GameWindow>
  ));
  await settle();
}

test('物品窗口：链接在新标签页打开，焦点在第一个动作按钮上，链接和动作按钮不在一行', async () => {
  await open(() => (
    <WndItem
      details={{ ...detailsOf(new ShortSword()), actions: ['DROP', 'THROW'] }}
      onAction={() => {}}
    />
  ));
  expect(link().getAttribute('href')).toBe('/wiki/original/zh-Hans/weapons/#short-sword');
  expect(link().target).toBe('_blank');
  expect(link().rel).toBe('noopener');
  expect(link().textContent).toBe('Wiki');
  const first = present(document.querySelector<HTMLElement>('.pd-actions button'), '动作按钮');
  expect(document.activeElement).toBe(first);
  expect(link().getBoundingClientRect().bottom).toBeLessThan(first.getBoundingClientRect().top);
  expect(link().getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
  link().focus();
  expect(document.activeElement).toBe(link());
});

test('没有别的按钮的窗口：打开时焦点在标题上，不画焦点框', async () => {
  await open(() => (
    <WndInfoItem
      look={{ image: 0, glowing: null }}
      title="t"
      titleTone="normal"
      text="x"
      subject="potions"
    />
  ));
  expect(link().getAttribute('href')).toBe('/wiki/original/zh-Hans/potions/');
  const title = present(document.querySelector<HTMLElement>('.pd-title'), '标题');
  expect(document.activeElement).toBe(title);
  expect(getComputedStyle(title).outlineStyle).toBe('none');
});

test('说明很长、有链接的窗口，打开以后按方向键能滚动', async () => {
  await open(() => (
    <WndInfoItem
      look={{ image: 0, glowing: null }}
      title="t"
      titleTone="normal"
      text={'x\n'.repeat(80)}
      subject="potions"
    />
  ));
  const frame = present(document.querySelector<HTMLElement>('.pd-window-frame'), '窗口框');
  expect(frame.scrollHeight).toBeGreaterThan(frame.clientHeight);
  expect(frame.scrollTop).toBe(0);
  await userEvent.keyboard('{ArrowDown}');
  await expect.poll(() => frame.scrollTop).toBeGreaterThan(0);
});

test('wiki 里没有的东西不放链接', async () => {
  await open(() => (
    <WndInfoItem
      look={{ image: 0, glowing: null }}
      title="t"
      titleTone="normal"
      text="x"
      subject={null}
    />
  ));
  expect(document.querySelector('a')).toBeNull();
});
