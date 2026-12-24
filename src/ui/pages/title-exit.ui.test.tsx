// 标题页的退出按钮：存档写完、没写成、很久没写完、后来又写成，连按两次，跳转被打断，底部提示，
// 窄屏和从右往左时的位置。新写的。

import { SaveStorage } from '@platform/SaveStorage';
import { present } from '@shared/at';
import { Signal } from '@shared/Signal';
import { t } from '@ui/pages/i18n';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { BottomNotices } from '../BottomNotices';
import { goToHub } from '../leave-site';
import { SAVE_TIMEOUT_MS, setSaveFlush } from '../save-wait';
import { cleanUp, press, settle, setUp, show } from '../testing/env';
import { loadImages } from '../testing/browser';
import { VIEWPORTS } from '../testing/viewports';
import { BUSY_DELAY_MS, LEAVE_STUCK_MS } from './TitleExit';
import { TitleScene } from './TitleScene';

vi.mock('./Torches', () => ({ Torches: () => null }));
vi.mock('../leave-site', () => ({ goToHub: vi.fn() }));

const SMALL = present(VIEWPORTS[0], '小手机竖屏');
// 页面只把它交给画布，画布在这里换掉了。
// oxlint-disable-next-line typescript/consistent-type-assertions, typescript/no-unsafe-type-assertion
const images = {} as Parameters<typeof TitleScene>[0]['images'];

const exit = () => present(document.querySelector<HTMLButtonElement>('.pd-exit'), '退出按钮');
const unsaved = () => document.querySelector('.pd-window');
const buttons = () => [...document.querySelectorAll<HTMLButtonElement>('.pd-window button')];

async function title(flush: () => Promise<void>, unwritten?: Signal<boolean>): Promise<void> {
  setSaveFlush(flush, unwritten);
  await setUp(SMALL, 'en');
  await loadImages();
  show(() => <TitleScene images={images} onOpen={() => {}} />);
  await settle();
}

beforeEach(() => {
  vi.mocked(goToHub).mockClear();
});
afterEach(() => {
  vi.useRealTimers();
  cleanUp();
  setSaveFlush(() => Promise.resolve());
});

const cover = () => document.querySelector<HTMLDialogElement>('dialog.pd-leaving');

// 换页以后页面还在：时限以前一直盖着，到了时限放开，可以再按。
async function expectReleased(anyway: boolean): Promise<void> {
  await vi.advanceTimersByTimeAsync(LEAVE_STUCK_MS - 1);
  expect(cover()?.matches(':modal')).toBe(true);
  await vi.advanceTimersByTimeAsync(1);
  await settle0();
  expect(cover()).toBeNull();
  expect(goToHub).toHaveBeenCalledExactlyOnceWith(anyway);
}

test('跳转被打断时过一阵放开按钮', async () => {
  await title(() => Promise.resolve());
  vi.useFakeTimers();
  press(exit());
  await settle0();
  await expectReleased(false);
  press(exit());
  await settle0();
  expect(goToHub).toHaveBeenCalledTimes(2);
});

test('等着的时候按 Esc 什么也不发生', async () => {
  await title(() => new Promise<void>(() => {}));
  press(exit());
  await settle();
  await userEvent.keyboard('{Escape}{Escape}{Escape}');
  await settle();
  expect(cover()?.matches(':modal')).toBe(true);
  expect(unsaved()).toBeNull();
  expect(goToHub).not.toHaveBeenCalled();
});

test('开着窗口时底部提示不显示，选留下以后再显示', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  await title(() => Promise.reject(new Error('满了')));
  show(() => (
    <BottomNotices
      notice=""
      saveWarning={true}
      languageFailed={null}
      onCloseLanguage={() => {}}
      onCloseNotice={() => {}}
      onCloseSaveWarning={() => {}}
    />
  ));
  await settle();
  const notice = () =>
    getComputedStyle(present(document.querySelector('.bottom-notices'), '底部提示')).visibility;
  expect(notice()).toBe('visible');
  press(exit());
  await vi.waitFor(() => {
    expect(buttons()).toHaveLength(2);
  });
  expect(notice()).toBe('hidden');
  press(present(buttons()[0], '留下'));
  await settle();
  expect(notice()).toBe('visible');
});

test.each([
  ['开着窗口时', false],
  ['选了留下以后', true],
])('%s存档又写成了', async (_name, stayed) => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  const unwritten = new Signal<boolean>();
  let full = true;
  await title(() => (full ? Promise.reject(new Error('满了')) : Promise.resolve()), unwritten);
  press(exit());
  await vi.waitFor(() => {
    expect(buttons()).toHaveLength(2);
  });
  if (stayed) {
    press(present(buttons()[0], '留下'));
    await settle();
  }
  expect(unwritten.numListeners()).toBe(stayed ? 0 : 1);
  full = false;
  unwritten.dispatch(false);
  await settle();
  expect(unsaved()).toBeNull();
  expect(vi.mocked(goToHub).mock.calls).toEqual(stayed ? [] : [[false]]);
  expect(cover() === null).toBe(stayed);
  expect(unwritten.numListeners()).toBe(0);
});

// 页面离开时 SaveStorage 同样发出「没有要写的了」，内容其实没写成。
test('开着窗口时页面离开了：不换页', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  const saves = new SaveStorage({
    loadAll: () => Promise.resolve(new Map<string, string>()),
    commit: () => Promise.reject(new Error('满了')),
    leave: () => {},
  });
  await saves.loadAll();
  saves.write('game', saves.newBundle());
  await title(() => saves.flush(), saves.unwritten);
  press(exit());
  await vi.waitFor(() => {
    expect(buttons()).toHaveLength(2);
  });
  saves.leave();
  await settle();
  expect(goToHub).not.toHaveBeenCalled();
  expect(unsaved()).not.toBeNull();
});

test('存档写完就去首页', async () => {
  await title(() => Promise.resolve());
  expect(exit().getAttribute('aria-label')).toBe('Exit Game');
  press(exit());
  await vi.waitFor(() => {
    expect(goToHub).toHaveBeenCalledWith(false);
  });
  expect(unsaved()).toBeNull();
});

test('写得慢时过一会儿显示正在忙，再按没有作用', async () => {
  const written = Promise.withResolvers<void>();
  const flush = vi.fn(() => written.promise);
  await title(flush);
  vi.useFakeTimers();
  press(exit());
  press(exit());
  await settle0();
  const cover = present(document.querySelector<HTMLDialogElement>('dialog.pd-leaving'), '遮挡层');
  expect(cover.matches(':modal')).toBe(true);
  expect(document.querySelector('.pd-leaving-busy')).toBeNull();
  await vi.advanceTimersByTimeAsync(BUSY_DELAY_MS);
  await settle0();
  expect(document.querySelector('.pd-leaving-busy')).not.toBeNull();
  expect(flush).toHaveBeenCalledOnce();

  written.resolve();
  await vi.advanceTimersByTimeAsync(0);
  expect(goToHub).toHaveBeenCalledExactlyOnceWith(false);
});

test.each([
  ['没写成', () => Promise.reject(new Error('满了')), 0],
  ['超过时限还没写完', () => new Promise<void>(() => {}), SAVE_TIMEOUT_MS],
])('%s时开窗口，可以留下，也可以仍然离开', async (_name, flush, wait) => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  await title(flush);
  vi.useFakeTimers();
  press(exit());
  await vi.advanceTimersByTimeAsync(wait);
  await settle0();
  expect(document.querySelector('.pd-leaving')).toBeNull();
  expect(buttons().map((button) => button.textContent)).toEqual([
    t('TitleScene.stay'),
    t('TitleScene.leaveAnyway'),
  ]);

  expect(document.activeElement).toBe(buttons()[0]);
  press(present(buttons()[0], '留下'));
  await settle0();
  expect(unsaved()).toBeNull();
  expect(goToHub).not.toHaveBeenCalled();

  // 留下以后还能再按；按返回键也是留下。
  press(exit());
  await vi.advanceTimersByTimeAsync(wait);
  await settle0();
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  window.dispatchEvent(new KeyboardEvent('keyup', { key: 'Escape' }));
  await settle0();
  expect(unsaved()).toBeNull();
  expect(goToHub).not.toHaveBeenCalled();

  press(exit());
  await vi.advanceTimersByTimeAsync(wait);
  await settle0();
  press(present(buttons()[1], '仍然离开'));
  await settle0();
  expect(unsaved()).toBeNull();
  // 首页还没回来时和写完的那条路一样盖着。
  press(exit());
  await expectReleased(true);
});

// 假时钟下 settle 里的 setTimeout 不会自己走。
async function settle0(): Promise<void> {
  await vi.advanceTimersByTimeAsync(0);
}

test.each(['en', 'de', 'ar', 'he', 'zh-Hans'] as const)(
  '%s：320×568 时在结束一侧的上角，不碰语言按钮和版本号',
  async (code) => {
    await setUp(SMALL, code);
    await loadImages();
    show(() => <TitleScene images={images} onOpen={() => {}} />);
    await settle();
    const box = (selector: string) =>
      present(document.querySelector(selector), selector).getBoundingClientRect();
    const button = box('.pd-exit');
    const rtl = document.documentElement.dir === 'rtl';
    expect(button.top).toBe(0);
    expect(rtl ? button.left : button.right).toBe(rtl ? 0 : SMALL.width);
    for (const other of ['.pd-lang', '.pd-prefs', '.pd-version', '.pd-logo .pd-sprite']) {
      const rect = box(other);
      const apart =
        button.right <= rect.left ||
        button.left >= rect.right ||
        button.bottom <= rect.top ||
        button.top >= rect.bottom;
      expect(apart, `${other} 和退出按钮重叠`).toBe(true);
    }
  },
);
