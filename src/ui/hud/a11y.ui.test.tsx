// 状态栏和工具栏按钮的键盘焦点框，和物品格对读屏软件给出的内容。新写的。

import type { Item } from '@logic/items/Item';
import { PotionOfHealing } from '@logic/items/potions/PotionOfHealing';
import { ShortSword } from '@logic/items/weapon/melee/ShortSword';
import { type ItemView, viewOf } from '@logic/queries/item-view';
import { present } from '@shared/at';
import { expect, test } from 'vitest';
import { loadImages } from '../testing/browser';
import { cleanUp, settle, setUp, show, showHud, startGame } from '../testing/env';
import { VIEWPORTS } from '../testing/viewports';
import { ItemSlot } from '../widgets/ItemSlot';
import { Tag } from './Tag';
import { Toast } from './Toast';

const PHONE = present(VIEWPORTS[1], '常见手机竖屏');

function focusRing(element: HTMLElement): string {
  element.focus({ focusVisible: true });
  const style = getComputedStyle(element);
  return `${style.outlineStyle} ${style.outlineWidth} ${style.outlineColor} ${style.outlineOffset}`;
}

test('头像、菜单、工具栏、标签和提示条关闭按钮的焦点框和快捷栏的一样', async () => {
  const game = startGame();
  await setUp(PHONE, 'en');
  await loadImages();
  showHud(game.hud);
  show(() => (
    <>
      <Tag color="#ff4c4c" label="tag" flashKey={0} onClick={() => {}} />
      <Toast text="toast" onClose={() => {}} />
    </>
  ));
  await settle();
  const all = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)];
  const quickslot = focusRing(present(all('.pd-quickslot .pd-slot')[0], '快捷栏'));
  expect(quickslot).toContain('solid');
  const buttons = all('.pd-status button, .pd-tool, .pd-tag, .pd-toast button');
  expect(all('.pd-tag, .pd-toast button')).toHaveLength(2);
  expect(buttons.length).toBeGreaterThanOrEqual(6);
  for (const button of buttons) {
    expect(focusRing(button), button.className).toBe(quickslot);
  }
});

/** 鉴定过的真物品，经 viewOf 得到界面拿到的数据。 */
function identified<T extends Item>(item: T, change: (item: T) => void = () => {}): ItemView {
  change(item);
  item.identify();
  return viewOf(item);
}

/** 读屏软件念这个格子时念到的全部文字：按钮的名称，和没藏起来的内容。 */
async function heard(item: ItemView): Promise<string> {
  cleanUp();
  show(() => <ItemSlot item={item} onClick={() => {}} />);
  await settle();
  const slot = present(document.querySelector('.pd-slot'), '物品格');
  const read = [slot.getAttribute('aria-label') ?? ''];
  const walker = document.createTreeWalker(slot, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const text = walker.currentNode;
    if (text.parentElement?.closest('[aria-hidden="true"]') === null && text.textContent !== '') {
      read.push(text.textContent ?? '');
    }
  }
  return read.join(' | ');
}

test('真物品的数量、力量要求、等级、损坏都只读一次', async () => {
  startGame();
  await setUp(PHONE, 'en');
  await loadImages();
  const sword = identified(new ShortSword(), (weapon) => {
    weapon.upgrade();
    weapon.upgrade();
  });
  expect(await heard(sword)).toBe('short sword, strength 9, level +2, durability 3 of 3');

  const potions = identified(new PotionOfHealing(), (potion) => {
    potion.setQuantity(3);
  });
  expect(await heard(potions)).toBe('Potion of Healing, 3');

  const broken = identified(new ShortSword(), (weapon) => {
    // 0 级的装备不磨损（Item.use）。
    weapon.upgrade();
    weapon.identify();
    while (!weapon.isBroken()) {
      weapon.use();
    }
  });
  expect(await heard(broken)).toBe('short sword, broken, strength 10, level +1, durability 0 of 3');
});
