// 状态栏和工具栏按钮的键盘焦点框，和物品格对读屏软件给出的内容。新写的。

import { present } from '@shared/at';
import { expect, test } from 'vitest';
import { loadImages } from '../testing/browser';
import { settle, setUp, show, showHud, startGame } from '../testing/env';
import { VIEWPORTS } from '../testing/viewports';
import { ItemSlot } from '../widgets/ItemSlot';

const PHONE = present(VIEWPORTS[1], '常见手机竖屏');

function focusRing(element: HTMLElement): string {
  element.focus({ focusVisible: true });
  const style = getComputedStyle(element);
  return `${style.outlineStyle} ${style.outlineWidth} ${style.outlineColor} ${style.outlineOffset}`;
}

test('头像、菜单和工具栏按钮的焦点框和快捷栏的一样', async () => {
  const game = startGame();
  await setUp(PHONE, 'en');
  await loadImages();
  showHud(game.hud);
  await settle();
  const all = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)];
  const quickslot = focusRing(present(all('.pd-quickslot .pd-slot')[0], '快捷栏'));
  expect(quickslot).toContain('solid');
  const buttons = all('.pd-status button, .pd-tool');
  expect(buttons.length).toBeGreaterThanOrEqual(6);
  for (const button of buttons) {
    expect(focusRing(button), button.className).toBe(quickslot);
  }
});

test('物品格角上的文字只在按钮名称里读一次', async () => {
  await setUp(PHONE, 'en');
  await loadImages();
  show(() => (
    <ItemSlot
      item={{
        ref: 1,
        name: 'short sword',
        plainName: 'short sword',
        look: { image: 3, glowing: null },
        topLeft: ':11',
        strength: { text: ':11', tone: 'normal' },
        level: { text: '+2', tone: 'upgraded' },
        equipped: false,
        mark: null,
        durability: 1,
        hasDefaultAction: false,
      }}
      onClick={() => {}}
    />
  ));
  await settle();
  const slot = present(document.querySelector('.pd-slot'), '物品格');
  expect(slot.getAttribute('aria-label')).toContain('level +2');
  const walker = document.createTreeWalker(slot, NodeFilter.SHOW_TEXT);
  const read: string[] = [];
  while (walker.nextNode()) {
    const text = walker.currentNode;
    if (text.parentElement?.closest('[aria-hidden="true"]') === null && text.textContent !== '') {
      read.push(text.textContent ?? '');
    }
  }
  expect(read).toEqual([]);
});
