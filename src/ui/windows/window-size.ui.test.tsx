// 覆盖：[WndJournal.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndJournal.java#WndJournal)、[WndCatalogus.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/windows/WndCatalogus.java#WndCatalogus)。
// 窗口的大小和原版一样。原版写的是内容区（不含边框），单位是原版像素，这里量外框的内边沿。

import { beforeEach, describe, expect, test } from 'vitest';
import { windowContent } from '../DungeonUi';
import type { WindowData } from '../game-session';
import { openClass } from '../pages/start-windows';
import { settle, setUp, showHud, startGame } from '../testing/env';
import { type Viewport, VIEWPORTS } from '../testing/viewports';
import { WndSettings } from './WndSettings';

const SMALL_LANDSCAPE: Viewport = { width: 568, height: 320, density: 2 };

async function dungeon(viewport: Viewport) {
  const game = startGame();
  await setUp(viewport, 'en');
  showHud(game.hud, { windows: game.session.stack });
  await settle();
  return game;
}

const px = (): number => Number.parseFloat(document.documentElement.style.getPropertyValue('--px'));

/** 最上面那个窗口的内容区，单位是原版像素。 */
function content() {
  const all = document.querySelectorAll('.pd-window-frame');
  const frame = element<HTMLElement>('.pd-window-frame', all.length - 1);
  const style = getComputedStyle(frame);
  const rect = frame.getBoundingClientRect();
  const side = (name: string) => Number.parseFloat(style.getPropertyValue(name));
  return {
    width: (rect.width - side('border-left-width') - side('border-right-width')) / px(),
    height:
      (rect.height -
        side('border-top-width') -
        side('border-bottom-width') -
        side('padding-bottom')) /
      px(),
  };
}

/** 量出来的边框按屏幕像素取整，差不到 1 个原版像素算一样。 */
function near(actual: number, expected: number, what = ''): void {
  expect(Math.abs(actual - expected), `${what}量到 ${actual}，应是 ${expected}`).toBeLessThan(1);
}

/** 屏幕放不下时缩到屏幕那么宽。320×568 上原版默认倍数只有 128 宽，窗口内容最宽 114。 */
const fitted = (width: number) => Math.min(width, window.innerWidth / px() - 14);

const element = <E extends Element>(selector: string, index = 0): E => {
  const found = document.querySelectorAll<E>(selector)[index];
  if (found === undefined) {
    throw new Error(`页面上没有第 ${index + 1} 个 ${selector}。`);
  }
  return found;
};

const rows = () =>
  [...document.querySelectorAll('.pd-rows li')].map(
    (li) => li.getBoundingClientRect().height / px(),
  );

const journal = (count: number): WindowData => ({
  kind: 'journal',
  entries: Array.from({ length: count }, (_, i) => ({
    text: 'Alchemy pot',
    depth: i + 1,
    current: false,
  })),
});

describe.each([...VIEWPORTS, SMALL_LANDSCAPE])('$width×$height', (viewport) => {
  const wide = viewport.width > viewport.height;
  let open: (data: WindowData) => Promise<void>;

  beforeEach(async () => {
    const game = await dungeon(viewport);
    open = async (data) => {
      game.session.stack.clear();
      game.session.stack.open({
        label: 'x',
        ...(data.kind === 'catalogue' ? { frame: 'tab-set' as const } : {}),
        content: windowContent(data),
      });
      await settle();
    };
  });

  // WndJournal 的 WIDTH、HEIGHT_P、HEIGHT_L、ITEM_HEIGHT。
  test.each([0, 3, 20])('日志簿有 %i 条时内容区是原版的大小', async (count) => {
    await open(journal(count));
    near(content().width, 112);
    near(content().height, wide ? 144 : 160);
    expect(rows()).toHaveLength(count);
    for (const height of rows()) {
      near(height, 18);
    }
    // 放不下时是列表在滚动，外框不滚动。
    const frame = element('.pd-window-frame');
    expect(frame.scrollHeight - frame.clientHeight).toBeLessThanOrEqual(2);
    const list = element('.pd-scroll');
    expect(list.scrollHeight - list.clientHeight > 2).toBe(count === 20);
  });

  // WndCatalogus 的 WIDTH_P、HEIGHT_P、WIDTH_L、HEIGHT_L、ITEM_HEIGHT。
  test('图鉴两页的内容区都是原版的大小', async () => {
    const entry = (name: string, i: number) => ({
      image: i,
      name,
      known: false,
      details: null,
      held: null,
    });
    await open({
      kind: 'catalogue',
      potions: Array.from({ length: 12 }, (_, i) => entry('potion', i)),
      scrolls: [entry('scroll', 0)],
      onSelect: () => {},
    });
    for (const tab of [0, 1]) {
      element<HTMLButtonElement>('.pd-tab', tab).click();
      await settle();
      near(content().width, wide ? 128 : 112);
      near(content().height, wide ? 128 : 160);
      for (const height of rows()) {
        near(height, 18);
      }
    }
  });

  // 各窗口的 WIDTH；横竖屏两个数的是 WIDTH_P、WIDTH_L。
  test('别的固定宽度的窗口', async () => {
    const dialog = (icon: 'char' | 'item' | null, title: string): WindowData => ({
      kind: 'dialog',
      question: {
        kind: 'dialog',
        id: 1,
        icon:
          icon === null
            ? null
            : icon === 'item'
              ? { item: { image: 0, glowing: null } }
              : { char: { kind: 'rat' } },
        title,
        text: 'Hello there, adventurer. '.repeat(3),
        options: [],
        closable: true,
      },
      onOption: () => {},
    });
    const cases: [WindowData, number][] = [
      // WndChallenges
      [{ kind: 'challenges', checked: 0 }, 108],
      // WndOptions
      [dialog(null, 'Chasm'), 120],
      // WndResurrect、WndTradeItem 等
      [dialog('item', 'Ankh'), 120],
      // WndQuest
      [dialog('char', 'Ghost'), wide ? 144 : 120],
    ];
    for (const [data, width] of cases) {
      await open(data);
      near(content().width, fitted(width), data.kind);
    }
    // WndMessage 跟着文字走，最宽 WIDTH_P、WIDTH_L。
    await open({ kind: 'message', text: 'Hi' });
    expect(content().width).toBeLessThan(40);
    await open({ kind: 'message', text: 'A long message that has to wrap. '.repeat(8) });
    near(content().width, fitted(wide ? 144 : 120));
  });

  // WndHero、WndGame、WndSettings 的 WIDTH；WndClass 的宽跟着文字走，最宽 WIDTH 110。
  test('英雄窗口、游戏菜单、设置和职业窗口', async () => {
    const game = startGame();
    await setUp(viewport, 'en');
    showHud(game.hud, { windows: game.session.stack });
    game.session.openHero();
    await settle();
    near(content().width, fitted(100), '英雄窗口');
    game.session.stack.clear();
    game.session.openMenu();
    await settle();
    near(content().width, fitted(120), '游戏菜单');
    game.session.stack.clear();
    game.session.stack.open({ label: 'x', content: () => <WndSettings /> });
    await settle();
    near(content().width, fitted(112), '设置');
    game.session.stack.clear();
    openClass(game.session.stack, 'WARRIOR');
    await settle();
    expect(content().width).toBeGreaterThan(60);
    expect(content().width).toBeLessThan(110.5);
  });
});
