// 以前出过的界面问题，一个问题一条。第 10 条在 button-text.ui.test.tsx。
// 怎样加界面测试见 docs/conventions/ui-testing.md。新写的。
// 元素找不到时让测试抛错就行。
/* oxlint-disable typescript/no-non-null-assertion, typescript/unbound-method */

import { createSignal, flush } from 'solid-js';
import { describe, expect, test, vi } from 'vitest';
import { GameInput } from '@logic/GameInput';
import { GameQueries } from '@logic/GameQueries';
import { Dungeon } from '@logic/Dungeon';
import { WandOfMagicMissile } from '@logic/items/wands/WandOfMagicMissile';
import type { LanguageCode } from '@shared/languages';
import { SaveStorage } from '@platform/SaveStorage';
import { appSettings } from './app-settings';
import { BottomNotices } from './BottomNotices';
import type { WindowData } from './game-session';
import { windowContent } from './DungeonUi';
import { t as hudText } from './hud/i18n';
import { LootIndicator } from './hud/LootIndicator';
import { StartScene } from './pages/StartScene';
import { TitleScene } from './pages/TitleScene';
import { LanguageList } from './windows/LanguageList';
import { covered, scrollbars } from './testing/checks';
import { onCleanUp, press, setUp, settle, show, showHud, startGame } from './testing/env';
import type { Viewport } from './testing/viewports';

// 画布上画什么这里查不了。
vi.mock('./pages/torch-canvas', () => ({ startTorches: () => () => {} }));

const PHONE: Viewport = { width: 360, height: 640, density: 2 };
const DESKTOP: Viewport = { width: 1280, height: 720, density: 1 };

const none = () => {};
const rect = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();

async function dungeon(
  viewport: Viewport,
  code: LanguageCode = 'en',
  prompt: string | null = null,
) {
  const game = startGame();
  await setUp(viewport, code);
  showHud(game.hud, { prompt, windows: game.session.stack });
  await settle();
  return game;
}

test('背包里长按物品只放进快捷栏，不把它用掉', async () => {
  const game = await dungeon(PHONE);
  game.session.openBag('backpack');
  await settle();
  const items = () =>
    JSON.stringify(GameQueries.bags().bags[0]!.items.map((i) => [i.name, i.topLeft]));
  const before = items();
  const dart = [...document.querySelectorAll('.pd-bag button')].find(
    (button) => button.getAttribute('aria-label')?.includes('dart') === true,
  )!;
  const quickslot = vi.spyOn(GameInput, 'setQuickslot');
  const use = vi.spyOn(GameInput, 'useItem');
  onCleanUp(() => {
    quickslot.mockRestore();
    use.mockRestore();
  });
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
  press(dart, () => {
    vi.advanceTimersByTime(1100);
  });
  vi.useRealTimers();
  game.play.settle();
  expect(use).not.toHaveBeenCalled();
  expect(quickslot).toHaveBeenCalled();
  expect(items()).toBe(before);
});

test('丢掉装备着的法杖以后快捷栏格子跟着变灰', async () => {
  const game = await dungeon(PHONE);
  const weapon = new WandOfMagicMissile();
  weapon.identify();
  weapon.collect(Dungeon.hero.belongings.backpack);
  const name = weapon.toString();
  const ref = () => {
    const bags = GameQueries.bags();
    const all = [...bags.equipped, ...bags.bags.flatMap((bag) => bag.items)];
    return all.find((item) => item?.name === name)!.ref;
  };
  let seen = game.play.view.events.length;
  // 操作在两帧之间生效，之后每帧先交还动画编号再推进规则，和画面循环一样。
  const act = (operate: () => void) => {
    operate();
    for (let n = 0; n < 5000 && (n < 5 || !GameQueries.hud().ready); n += 1) {
      game.frame(() => {
        for (const event of game.play.view.events.slice(seen)) {
          seen += 1;
          if ('wait' in event && event.wait !== undefined) {
            GameInput.finish(event.wait);
          }
        }
        GameInput.process();
      });
    }
  };
  const bright = () =>
    ![...document.querySelectorAll('.pd-quickslot .pd-slot')]
      .at(-1)!
      .classList.contains('pd-dimmed');
  act(() => {
    GameInput.useItem(ref(), 'EQUIP');
  });
  act(() => {
    GameInput.setQuickslot(1, ref());
  });
  expect(bright(), '前提：装备着时是亮的').toBe(true);
  act(() => {
    GameInput.useItem(ref(), 'DROP');
  });
  expect(GameQueries.quickslots().first.usable, '前提：规则说不能用了').toBe(false);
  expect(bright()).toBe(false);
});

test('按下时不能点的按钮，松手时能点了这一次也不算', async () => {
  await setUp(PHONE, 'en');
  const [disabled, setDisabled] = createSignal(true);
  const onClick = vi.fn();
  const root = show(() => (
    <LootIndicator
      loot={{ key: 'k', topLeft: null, look: { image: 0, glowing: null } }}
      disabled={disabled()}
      onClick={onClick}
    />
  ));
  press(root.querySelector('button')!, () => {
    setDisabled(false);
  });
  expect(onClick).not.toHaveBeenCalled();
  press(root.querySelector('button')!);
  expect(onClick).toHaveBeenCalledOnce();
});

test('工具栏按钮和图标一样高，工具栏贴着屏幕底', async () => {
  await dungeon(DESKTOP);
  const tools = [...document.querySelectorAll('.pd-tool')];
  expect(tools.length, '前提').toBeGreaterThan(2);
  for (const tool of tools) {
    expect(tool.getBoundingClientRect().height).toBe(
      tool.firstElementChild!.getBoundingClientRect().height,
    );
    expect(tool.getBoundingClientRect().bottom).toBe(window.innerHeight);
  }
});

// 看不到画面，只能守住写法：box-shadow 画不到元素自己底下，外框图透明的边缘会露出亮边。
test('窗口的影子不画在外框上', async () => {
  const game = await dungeon(PHONE);
  game.session.openMenu();
  await settle();
  expect(getComputedStyle(document.querySelector('.pd-window-frame')!).boxShadow).toBe('none');
});

test('横屏选职业页的内容高 124、底下的按钮区宽 224（原版的数）', async () => {
  await setUp(DESKTOP, 'en');
  startGame();
  await setUp(DESKTOP, 'en');
  show(() => (
    <StartScene settings={appSettings} error={null} onLaunch={none} onIntro={none} onBack={none} />
  ));
  await settle();
  const px = Number.parseFloat(document.documentElement.style.getPropertyValue('--px'));
  const actions = rect('.pd-start-actions');
  expect((actions.bottom - rect('.pd-start-title').top) / px).toBeCloseTo(124, 0);
  expect(actions.width / px).toBeCloseTo(224, 0);
});

describe('文字对齐把元素挪动以后', () => {
  async function scrollProblems(viewport: Viewport): Promise<string[]> {
    const game = await dungeon(viewport);
    const found: string[] = [];
    const look = async () => {
      await settle();
      found.push(...scrollbars().map((p) => `${p.element} ${p.detail}`));
      game.session.stack.clear();
      await settle();
    };
    const open = (data: WindowData) => {
      game.session.stack.open({ label: 'x', content: windowContent(data) });
    };
    game.session.openBag('backpack');
    await look();
    game.session.openHero();
    await look();
    game.session.openCatalogue();
    await look();
    for (const text of ['Hi', 'You see nothing here.']) {
      open({ kind: 'message', text });
      await look();
    }
    return found;
  }

  test.each([
    DESKTOP,
    { width: 844, height: 390, density: 3 },
    { width: 641, height: 361, density: 2 },
  ])('$width×$height 的窗口没有多出来的滚动条', async (viewport) => {
    expect(await scrollProblems(viewport)).toEqual([]);
  });
});

// 模态窗口开着时，它外面的东西都点不到，用点某个位置的办法看不出横幅在上还是在下；
// 改记谁最后进浏览器的最上层，后进的画在上面。
test('横幅出来以后再开的菜单盖住横幅', async () => {
  const order: string[] = [];
  const element = HTMLElement.prototype;
  const dialog = HTMLDialogElement.prototype;
  const showPopover = element.showPopover;
  const showModal = dialog.showModal;
  element.showPopover = function (this: HTMLElement) {
    order.push('横幅');
    showPopover.call(this);
  };
  dialog.showModal = function (this: HTMLDialogElement) {
    order.push('窗口');
    showModal.call(this);
  };
  onCleanUp(() => {
    element.showPopover = showPopover;
    dialog.showModal = showModal;
  });
  const game = await dungeon(PHONE);
  game.frame(() => {
    game.hud.handle({ kind: 'bossSlain' });
  });
  await settle();
  game.session.openMenu();
  await settle();
  // 有过一版在开关窗口后的下一帧把横幅重新提到最上面。
  await new Promise((resolve) => requestAnimationFrame(resolve));
  expect(order, '前提：两样都出现过').toEqual(expect.arrayContaining(['横幅', '窗口']));
  expect(order.at(-1)).toBe('窗口');
});

test('提示条和存档失败的提示不盖住按钮', async () => {
  const small: Viewport = { width: 320, height: 568, density: 2 };
  const game = startGame();
  await setUp(small, 'de');
  showHud(game.hud, { prompt: hudText('Toolbar.examinePrompt') });
  show(() => (
    <BottomNotices
      notice=""
      saveWarning
      languageFailed={null}
      onCloseNotice={none}
      onCloseSaveWarning={none}
      onCloseLanguage={none}
    />
  ));
  await settle();
  expect(document.querySelectorAll('.pd-tool').length, '前提').toBeGreaterThan(2);
  // 这个开局没有敌人，攻击按钮不在（原版的提示条盖住它一角，见 testing/exceptions.ts）。
  expect(covered()).toEqual([]);
});

test('存档一直卡住时提示能关掉，下次存档再出现', async () => {
  await setUp(PHONE, 'en');
  const [warning, setWarning] = createSignal(false);
  // 这个浏览器存储的事务永远没有结果。
  const saves = new SaveStorage({
    loadAll: () => Promise.resolve(new Map<string, string>()),
    leave: () => {},
    commit: () => new Promise<void>(() => {}),
  });
  await saves.loadAll();
  // 和 App.tsx 的接法一样。
  saves.failure.add({ onSignal: (error) => setWarning(error !== null) });
  show(() => (
    <BottomNotices
      notice=""
      saveWarning={warning()}
      languageFailed={null}
      onCloseNotice={none}
      onCloseSaveWarning={() => setWarning(false)}
      onCloseLanguage={none}
    />
  ));
  await settle();
  const line = () => document.querySelectorAll<HTMLElement>('.bottom-notices > [role]')[2]!;
  const height = () => line().getBoundingClientRect().height;
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
  saves.write('a', saves.newBundle());
  await vi.advanceTimersByTimeAsync(10_000);
  flush();
  expect(height()).toBeGreaterThan(0);
  press(line().querySelector('button')!);
  flush();
  expect(height()).toBe(0);
  saves.write('a', saves.newBundle());
  await vi.advanceTimersByTimeAsync(0);
  vi.useRealTimers();
  flush();
  expect(height()).toBeGreaterThan(0);
});

test('标题页底部的提示不盖住下排的图标，长的提示自己滚动', async () => {
  await setUp({ width: 320, height: 568, density: 2 }, 'en');
  // 页面只把图片交给画布，这里不画画面。
  // oxlint-disable-next-line typescript/consistent-type-assertions, typescript/no-unsafe-type-assertion
  const images = {} as Parameters<typeof TitleScene>[0]['images'];
  show(() => <TitleScene images={images} onOpen={none} />);
  const [notice, setNotice] = createSignal('');
  show(() => (
    <BottomNotices
      notice={notice()}
      saveWarning={false}
      languageFailed={null}
      onCloseNotice={none}
      onCloseSaveWarning={none}
      onCloseLanguage={none}
    />
  ));
  await settle();
  const page = document.querySelector<HTMLElement>('.pd-title-page')!;
  const full = page.clientHeight;
  // 用长到一定放不下的字。
  setNotice('The game could not be saved. '.repeat(30));
  const notices = document.querySelector<HTMLElement>('.bottom-notices')!;
  await vi.waitFor(() => {
    expect(notices.getBoundingClientRect().height).toBeGreaterThan(0);
    // 页面比提示容器的上沿多伸 2 像素，在提示上面的空白里，见 pages.css。
    expect(page.getBoundingClientRect().bottom - 2).toBeCloseTo(
      notices.getBoundingClientRect().top,
      0,
    );
  });
  const text = document.querySelector<HTMLElement>('.pd-notice-text')!;
  expect(text.scrollHeight, '前提：文字放不下').toBeGreaterThan(text.clientHeight);
  const shown = document.querySelector('.pd-notice')!.getBoundingClientRect();
  const last = [...document.querySelectorAll('.pd-dashboard-item')].at(-1)!;
  expect(last.getBoundingClientRect().bottom).toBeLessThanOrEqual(shown.top);
  expect(covered()).toEqual([]);
  // 提示收掉以后页面恢复整屏。
  setNotice('');
  await vi.waitFor(() => {
    expect(page.clientHeight).toBe(full);
  });
});

test('语言列表里「未经母语者审校」只在最后写一次，名字后面只放星号', async () => {
  await setUp(PHONE, 'zh-Hans');
  show(() => <LanguageList inGame={false} backText="Close" onBack={none} />);
  await settle();
  const note = document.querySelector('.pd-languages-note')!;
  expect(note.textContent).toBe('* 部分译文未经母语者审校');
  expect(note.previousElementSibling?.tagName).toBe('BUTTON');
  const marked = [...document.querySelectorAll('.pd-languages button[aria-describedby]')];
  expect(marked.length, '前提').toBeGreaterThan(0);
  for (const button of marked) {
    expect(button.getAttribute('aria-describedby')).toBe(note.id);
    expect(button.querySelector('[aria-hidden="true"]')?.textContent).toBe('\u2060*');
    expect(button.querySelector('bdi')?.textContent).not.toContain('*');
    expect(button.textContent).not.toContain('审校');
  }
});

test('标题页的语言按钮和设置按钮不挨着，点了打开语言列表，Esc 关掉后焦点回到按钮', async () => {
  await setUp(PHONE, 'zh-Hans');
  // 页面只把图片交给画布，这里不画画面。
  // oxlint-disable-next-line typescript/consistent-type-assertions, typescript/no-unsafe-type-assertion
  const images = {} as Parameters<typeof TitleScene>[0]['images'];
  show(() => <TitleScene images={images} onOpen={none} />);
  await settle();
  const button = document.querySelector<HTMLElement>('.pd-lang')!;
  expect(button.getAttribute('aria-label')).toBe('语言 (Language)');
  const prefs = rect('.pd-prefs');
  const own = rect('.pd-lang');
  // 设置按钮宽 16 个原版像素，两个按钮之间空 2 个。
  expect(own.left - prefs.right).toBeCloseTo(prefs.width / 8, 5);
  button.focus();
  press(button);
  await settle();
  expect(document.querySelector('dialog .pd-languages')).not.toBeNull();
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  await settle();
  expect(document.querySelector('dialog')).toBeNull();
  expect(document.activeElement).toBe(button);
});
