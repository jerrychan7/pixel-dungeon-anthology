// 语言列表里换语言的过程：加载时关不掉、能取消，失败时上面再开一个窗口，可以重试或者不换。新写的。
// 元素找不到时让测试抛错就行。
/* oxlint-disable typescript/no-non-null-assertion */

import { type Key, Keys } from '@platform/Keys';
import { language, setLanguage } from '@shared/i18n';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { appSettings } from '../app-settings';
import { startLanguage } from '../language-session';
import { cleanUp, press, settle } from '../testing/env';
import { SCREENS } from '../testing/screens';

const PHONE = { width: 360, height: 640, density: 2 };

/** 下一个请求怎样答复。 */
let respond: (url: string) => Promise<Response>;
let signals: AbortSignal[];

// 下载的答复是假的，真的浏览器不认里面的字体。
class Face {
  load(): Promise<Face> {
    return Promise.resolve(this);
  }
}

beforeEach(() => {
  signals = [];
  appSettings.setLanguage('en');
  startLanguage('', []);
  respond = () => new Promise(() => {});
});

afterEach(() => {
  cleanUp();
  setLanguage('en');
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const fail = () => Promise.resolve(new Response('', { status: 500 }));

/** 打开语言列表，点简体中文。 */
async function choose(): Promise<HTMLButtonElement> {
  const screen = SCREENS.find((s) => s.name === '语言按钮打开的语言列表')!;
  await screen.show(PHONE, 'en');
  vi.stubGlobal('fetch', (url: string, init: { signal: AbortSignal }) => {
    signals.push(init.signal);
    return respond(url);
  });
  const button = choice();
  press(button);
  await settle();
  return button;
}

const choice = () =>
  document.querySelector('.pd-languages bdi[lang="zh-Hans"]')!.closest('button')!;
const leave = () => document.querySelector<HTMLButtonElement>('dialog .pd-scroll + .pd-button')!;
const windows = () => document.querySelectorAll('dialog').length;
const failureButtons = () => [
  ...[...document.querySelectorAll('dialog')].at(-1)!.querySelectorAll('button'),
];

async function failed(): Promise<void> {
  await vi.waitFor(() => {
    expect(windows()).toBe(2);
  });
  await settle();
}

async function pressKey(code: Key['code']): Promise<void> {
  Keys.event.dispatch({ code, pressed: true });
  await settle();
}

function clickOutside(): void {
  const dialog = [...document.querySelectorAll('dialog')].at(-1)!;
  for (const type of ['pointerdown', 'pointerup', 'click']) {
    dialog.dispatchEvent(new PointerEvent(type, { bubbles: true }));
  }
}

test('加载时点中的按钮标着忙和小图标，别的语言点不了，返回键和点外面都关不掉', async () => {
  const button = await choose();
  expect(button.getAttribute('aria-busy')).toBe('true');
  expect(button.querySelector('.pd-languages-busy')).not.toBeNull();
  const others = [...document.querySelectorAll<HTMLButtonElement>('.pd-languages button')].filter(
    (other) => other !== button,
  );
  expect(others.every((other) => other.disabled)).toBe(true);
  expect(document.querySelector('.pd-languages [role="status"]')!.textContent).toContain(
    '简体中文',
  );
  await pressKey(Keys.BACK);
  clickOutside();
  await settle();
  expect(windows()).toBe(1);
});

test('取消中止下载，留在列表，语言不变，之后能关窗口', async () => {
  const button = await choose();
  expect(leave().textContent).toBe('Cancel');
  press(leave());
  await vi.waitFor(() => {
    expect(button.getAttribute('aria-busy')).toBeNull();
  });
  await settle();
  expect(signals.length).toBeGreaterThan(0);
  expect(signals.every((signal) => signal.aborted)).toBe(true);
  expect([language(), appSettings.language(), windows()]).toEqual(['en', 'en', 1]);
  expect(button.querySelector('.pd-languages-busy')).toBeNull();
  expect(document.activeElement).toBe(button);
  expect(leave().textContent).toBe('Close');
  await pressKey(Keys.BACK);
  expect(windows()).toBe(0);
});

test('失败时上面再开一个窗口，写着哪种语言和原因，重试成功就换过去', async () => {
  respond = fail;
  await choose();
  await failed();
  const top = [...document.querySelectorAll('dialog')].at(-1)!;
  expect(top.textContent).toContain('简体中文');
  expect(top.textContent).toContain('Check your connection');
  expect(failureButtons().map((b) => b.textContent)).toEqual(['Retry', "Don't change language"]);
  vi.stubGlobal('FontFace', Face);
  vi.spyOn(document.fonts, 'add').mockReturnValue(document.fonts);
  respond = () => Promise.resolve(Response.json({}));
  press(failureButtons()[0]!);
  await vi.waitFor(() => {
    expect(language()).toBe('zh-Hans');
  });
  expect(appSettings.language()).toBe('zh-Hans');
});

test('重试又失败时再开一次失败窗口', async () => {
  respond = fail;
  await choose();
  await failed();
  const first = [...document.querySelectorAll('dialog')].at(-1)!;
  press(failureButtons()[0]!);
  await vi.waitFor(() => {
    expect(windows()).toBe(2);
    expect([...document.querySelectorAll('dialog')].at(-1)).not.toBe(first);
  });
  expect(language()).toBe('en');
});

test.each(['按不换语言', '按返回键', '点外面'])(
  '失败窗口上%s：回到列表，语言不变，焦点在刚才那种语言上',
  async (way) => {
    respond = fail;
    const button = await choose();
    await failed();
    if (way === '按不换语言') {
      press(failureButtons()[1]!);
    } else if (way === '按返回键') {
      await pressKey(Keys.BACK);
    } else {
      clickOutside();
    }
    await settle();
    expect([windows(), language()]).toEqual([1, 'en']);
    expect(document.activeElement).toBe(button);
  },
);

test('文件不在了时给刷新页面', async () => {
  respond = () => Promise.resolve(new Response('', { status: 404 }));
  await choose();
  await failed();
  expect(failureButtons().map((b) => b.textContent)).toEqual([
    'Refresh page',
    "Don't change language",
  ]);
});
