// 首页在几种屏幕和每种语言下的版面，以及语言的选择。页面内容就是 index.html 里的那一份。新写的。

import { afterEach, expect, test, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { defaultZoomFor } from '@shared/default-zoom';
import { LANGUAGE_CODES, type LanguageCode, languageInfo } from '@shared/languages';
import index from '../../../index.html?raw';
import { appSettings } from '../app-settings';
import { fontsUsed } from '../testing/fonts-used';
import { setViewport } from '../testing/set-viewport';
import { type Viewport, VIEWPORTS } from '../testing/viewports';
import { FONT_WAIT, startHub } from './hub';
import './hub.css';

const html = index
  .replaceAll('__PORTED_VERSION__', '1.9.2a')
  .replaceAll('__PROJECT_VERSION__', '9');

let stop: (() => void) | undefined;

async function open(code?: LanguageCode): Promise<void> {
  const page = new DOMParser().parseFromString(html, 'text/html');
  page.querySelector('script')?.remove();
  const description = page.querySelector('meta[name="description"]');
  document.head.querySelector('meta[name="description"]')?.remove();
  document.head.append(document.importNode(description ?? document.createElement('meta'), true));
  document.body.className = page.body.className;
  document.body.innerHTML = page.body.innerHTML;
  if (code !== undefined) {
    appSettings.setLanguage(code);
  }
  stop = startHub();
  // 首页最多为像素字体等 FONT_WAIT 毫秒才换成译文，比 waitFor 默认的 1 秒长。开发服务器第一次用到一种
  // 语言的字体时现切，CI 上会超过 1 秒。
  await vi.waitFor(
    () => {
      expect(document.documentElement.lang).toBe(code ?? 'en');
      expect(document.documentElement.style.getPropertyValue('--chrome-button')).not.toBe('');
    },
    { timeout: FONT_WAIT + 3000 },
  );
  await document.fonts.ready;
}

afterEach(() => {
  stop?.();
  stop = undefined;
  document.body.innerHTML = '';
  document.body.className = '';
  localStorage.clear();
  document.documentElement.lang = '';
});

const element = <T extends HTMLElement = HTMLElement>(selector: string): T => {
  const found = document.querySelector<T>(selector);
  if (found === null) {
    throw new Error(selector);
  }
  return found;
};

/** 版面上的问题：横向滚动、伸出窗口、按钮太矮或者字伸出按钮。 */
function problems(scope: Element): string[] {
  const root = document.documentElement;
  const found: string[] = [];
  if (root.scrollWidth > root.clientWidth) {
    found.push(`页面横向滚动 ${root.scrollWidth}`);
  }
  for (const each of scope.querySelectorAll<HTMLElement>('a, button, p, h1')) {
    const box = each.getBoundingClientRect();
    if (box.width === 0) {
      continue;
    }
    const name = `${each.tagName} ${each.textContent.trim().slice(0, 30)}`;
    if (box.left < -0.5 || box.right > root.clientWidth + 0.5) {
      found.push(`伸出窗口：${name}`);
    }
    if (each.matches('a, button') && box.height < 47.99) {
      found.push(`太矮 ${box.height}：${name}`);
    }
    if (each.scrollWidth > each.clientWidth + 1 && each.clientWidth > 0) {
      found.push(`字伸到外面：${name}`);
    }
  }
  return found;
}

/** 语言按钮不在游戏里的位置和大小上，或者和标题、游戏卡片叠在一起。 */
function cornerProblems(viewport: Viewport, rtl: boolean): string[] {
  const { width, height, density } = viewport;
  const zoom = defaultZoomFor(width * density, height * density, density, appSettings.scaleUp());
  // 一个原版像素最多 3 个 CSS 像素。
  const px = Math.min(zoom / density, 3);
  const button = element('.hub-lang').getBoundingClientRect();
  const icon = element('.hub-lang > .hub-icon').getBoundingClientRect();
  const found: string[] = [];
  const near = (name: string, actual: number, expected: number) => {
    if (Math.abs(actual - expected) > 0.5) {
      found.push(`${name} ${actual}，应是 ${expected}`);
    }
  };
  const inline = (box: DOMRect) => (rtl ? width - box.right : box.left);
  near('按钮离上边', button.top, 0);
  near('按钮离行首边', inline(button), 0);
  near('图标离上边', icon.top, px);
  near('图标离行首边', inline(icon), 2 * px);
  near('图标宽', icon.width, 16 * px);
  near('图标高', icon.height, 16 * px);
  if (button.width < 47.99 || button.height < 47.99) {
    found.push(`太小 ${button.width}×${button.height}`);
  }
  for (const selector of ['h1', '.hub-game']) {
    const box = element(selector).getBoundingClientRect();
    if (
      box.left < button.right &&
      box.right > button.left &&
      box.top < button.bottom - 0.5 &&
      box.bottom > button.top
    ) {
      found.push(`和 ${selector} 叠在一起`);
    }
  }
  return found;
}

// 大桌面窗口上游戏的倍数超过按钮的上限。
test.each([...VIEWPORTS, { width: 1920, height: 1080, density: 1 }])(
  '$width×$height 上每种语言都放得下',
  async (viewport) => {
    await setViewport(viewport);
    for (const code of LANGUAGE_CODES) {
      await open(code);
      expect([code, document.documentElement.lang, document.documentElement.dir]).toEqual([
        code,
        code,
        languageInfo(code).direction,
      ]);
      expect([code, problems(document.body)]).toEqual([code, []]);
      const rtl = languageInfo(code).direction === 'rtl';
      expect([code, cornerProblems(viewport, rtl)]).toEqual([code, []]);
      element('.hub-lang').click();
      await document.fonts.ready;
      const dialog = element('.hub-languages');
      const window_ = element('.hub-window').getBoundingClientRect();
      expect(window_.top).toBeGreaterThanOrEqual(0);
      expect(window_.bottom).toBeLessThanOrEqual(window.innerHeight);
      const close = element('.hub-close').getBoundingClientRect();
      expect(close.bottom).toBeLessThanOrEqual(window_.bottom);
      expect([code, problems(dialog)]).toEqual([code, []]);
      stop?.();
      stop = undefined;
    }
  },
  120_000,
);

test('在列表里选语言，存进和游戏共用的设置', async () => {
  await setViewport({ width: 390, height: 844, density: 3 });
  await open();
  expect(document.title).toBe('Pixel Dungeon Anthology: Web Edition');
  element('.hub-lang').click();
  expect(document.querySelectorAll('.hub-list button')).toHaveLength(LANGUAGE_CODES.length);
  expect(document.activeElement?.getAttribute('aria-current')).toBe('true');
  element('.hub-list bdi[lang="zh-Hans"]').click();
  expect(element<HTMLDialogElement>('.hub-languages').open).toBe(false);
  expect(appSettings.language()).toBe('zh-Hans');
  expect(document.title).toBe('Pixel Dungeon Anthology: Web Edition（像素地牢合集·网页版）');
  expect(element('h1').textContent).toBe('像素地牢合集·网页版');
  expect(element('[data-t="play"]').textContent).toBe('开始');
  expect(element('a[href="original/"]').textContent).toBe('开始');
  expect(element('.hub-wiki').getAttribute('href')).toBe('wiki/original/zh-Hans/');
  expect(element('.hub-lang').getAttribute('aria-label')).toBe('语言 (Language)');
});

test('从内存里恢复时重新读语言设置', async () => {
  await open();
  // 玩家在游戏里换了语言，再后退回来。
  appSettings.setLanguage('de');
  window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: false }));
  expect(element('[data-t="play"]').textContent).toBe('Play');
  window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
  expect(element('[data-t="play"]').textContent).toBe('Spielen');
});

test('另一个标签页换了语言，页面跟着换', async () => {
  await open();
  appSettings.setLanguage('de');
  window.dispatchEvent(new StorageEvent('storage'));
  expect(element('[data-t="play"]').textContent).toBe('Spielen');
});

test('语言按钮上标着自己的语言', async () => {
  await open();
  element('.hub-lang').click();
  const arabic = element('.hub-list button[lang="ar"]');
  expect(arabic.getAttribute('aria-label')).toBe('العربية');
});

test('键盘焦点看得见', async () => {
  await open();
  // 次序和看到的一样：先是左上角的语言按钮，再是开始游戏。
  for (const selector of ['.hub-lang', 'a[href="original/"]']) {
    await userEvent.tab();
    const focused = document.activeElement;
    expect(focused).toBe(element(selector));
    expect(focused === null ? '' : getComputedStyle(focused).outlineStyle).toBe('solid');
  }
});

test('关掉语言列表后焦点回到语言按钮', async () => {
  await open();
  const button = element('.hub-lang');
  button.focus();
  await userEvent.keyboard('{Enter}');
  expect(element<HTMLDialogElement>('.hub-languages').open).toBe(true);
  await userEvent.keyboard('{Escape}');
  await vi.waitFor(() => {
    expect(document.activeElement).toBe(button);
  });
  await userEvent.keyboard('{Enter}');
  element('.hub-list bdi[lang="de"]').click();
  await vi.waitFor(() => {
    expect(document.activeElement).toBe(button);
  });
});

/** 选中的元素都用像素字体画。 */
async function expectPixelFont(selector: string): Promise<void> {
  const count = document.querySelectorAll(selector).length;
  expect(count, '前提').toBeGreaterThan(0);
  await vi.waitFor(async () => {
    const used = await fontsUsed(selector);
    expect(used).toHaveLength(count);
    expect(used.filter((fonts) => fonts.length === 0 || fonts.some((f) => !f.custom))).toEqual([]);
  });
}

// 首页的小字体只含首页词条用到的字，星号不在词条里时会换成系统字体。
test.each(['zh-Hans', 'ja', 'ru', 'ar', 'he'] as const)(
  '%s 的语言列表里的星号用像素字体画',
  async (code) => {
    await setViewport({ width: 390, height: 844, density: 3 });
    await open(code);
    element('.hub-lang').click();
    await document.fonts.ready;
    await expectPixelFont('.hub-list button [aria-hidden]');
    const note = '.pd-languages-note > [aria-hidden]';
    expect(document.querySelectorAll(note), '前提').toHaveLength(1);
    await expectPixelFont(note);
  },
);
