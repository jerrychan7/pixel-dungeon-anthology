// 页面底部的提示：有切图和界面字体时用游戏的样子，没有时仍是深色底、浅色字、按钮能点。新写的。

import { createSignal } from 'solid-js';
import { expect, test, vi } from 'vitest';
import { BottomNotices } from './BottomNotices';
import { t } from './i18n';
import './pages/pages.css';
import { setUp, settle, show } from './testing/env';
import { covered } from './testing/checks';

const PHONE = { width: 390, height: 844, density: 3 };

type Shown = Partial<Parameters<typeof BottomNotices>[0]>;

const KINDS: readonly (readonly [string, Shown, () => string[]])[] = [
  ['有新版本', { updateReady: true }, () => [t('App.newVersion'), t('App.update')]],
  ['存档失败', { saveWarning: true }, () => [t('App.saveFailed'), t('App.close')]],
  ['离开地牢带回的话', { notice: 'xx yy' }, () => ['xx yy', t('App.close')]],
  [
    '语言没载到',
    { languageFailed: 'Deutsch' },
    () => [t('Language.loadFailed', { name: 'Deutsch' }), t('Language.retry'), t('Language.close')],
  ],
];

function notices(shown: Shown, closed: () => void = () => {}) {
  show(() => (
    <BottomNotices
      notice=""
      saveWarning={false}
      languageFailed={null}
      onCloseNotice={closed}
      onCloseSaveWarning={closed}
      onCloseLanguage={closed}
      {...shown}
    />
  ));
}

function box(): HTMLElement {
  const found = document.querySelector<HTMLElement>('.pd-notice');
  if (found === null) {
    throw new Error('页面上没有提示');
  }
  return found;
}
const parts = () =>
  [...box().querySelectorAll('.pd-notice-text, button')].map((element) => element.textContent);

/** 去掉启动时装上的切图和界面字体，回到启动中出错时页面的样子。返回复原的办法。 */
function withoutAssets(): () => void {
  const sheets = [...document.querySelectorAll('style')].filter((style) =>
    style.textContent.includes('.frame--toast'),
  );
  for (const sheet of sheets) {
    sheet.remove();
  }
  const root = document.documentElement;
  const saved = root.style.cssText;
  for (const name of Array.from(root.style)) {
    if (name.startsWith('--font-') || name === '--px') {
      root.style.removeProperty(name);
    }
  }
  return () => {
    root.style.cssText = saved;
    document.head.append(...sheets);
  };
}

const family = (element: Element) => getComputedStyle(element).fontFamily;

test.each(KINDS)('%s：游戏的外框、红色按钮和像素字体', async (_name, shown, expected) => {
  await setUp(PHONE, 'de');
  notices(shown);
  await settle();
  expect(parts()).toEqual(expected());
  expect(getComputedStyle(box()).borderImageSource).toContain('data:image/png');
  expect(family(box())).toMatch(/^"?pd-/);
  for (const button of box().querySelectorAll('button')) {
    expect(button.classList).toContain('frame--button');
    expect(family(button)).toMatch(/^"?pd-/);
  }
  // 出现时不抢焦点。
  expect(document.activeElement).toBe(document.body);
});

test.each(KINDS)('%s：没有切图和界面字体时看得清、点得到', async (_name, shown, expected) => {
  await setUp({ width: 320, height: 568, density: 2 }, 'de');
  const restore = withoutAssets();
  try {
    const closed = vi.fn<() => void>();
    notices(shown, closed);
    await settle();
    expect(parts()).toEqual(expected());
    const style = getComputedStyle(box());
    expect(style.borderImageSource).toBe('none');
    expect(style.backgroundColor).toBe('rgb(28, 28, 28)');
    expect(style.color).toBe('rgb(255, 255, 255)');
    expect(family(box())).toBe('system-ui, sans-serif');
    expect(Number.parseFloat(style.fontSize)).toBeGreaterThanOrEqual(16);
    for (const button of box().querySelectorAll('button')) {
      expect(family(button)).toBe('system-ui, sans-serif');
      expect(Number.parseFloat(getComputedStyle(button).borderTopWidth)).toBeGreaterThan(0);
      expect(button.getBoundingClientRect().height).toBeGreaterThanOrEqual(32);
    }
    expect(covered()).toEqual([]);
  } finally {
    restore();
  }
});

test('关掉以后这一条不占地方，容器和读屏用的外层还在', async () => {
  await setUp(PHONE, 'en');
  const [saveWarning, setSaveWarning] = createSignal(true);
  show(() => (
    <BottomNotices
      notice=""
      saveWarning={saveWarning()}
      languageFailed={null}
      onCloseNotice={() => {}}
      onCloseSaveWarning={() => setSaveWarning(false)}
      onCloseLanguage={() => {}}
    />
  ));
  await settle();
  const container = document.querySelector<HTMLElement>('.bottom-notices');
  const roles = () => [...(container?.children ?? [])].map((child) => child.getAttribute('role'));
  const before = roles();
  expect(before).toEqual(['status', 'alert', 'alert', 'alert']);
  const button = box().querySelector('button');
  button?.focus();
  expect(document.activeElement).toBe(button);
  button?.click();
  await settle();
  expect(document.querySelector('.pd-notice')).toBeNull();
  expect(container?.getBoundingClientRect().height).toBe(0);
  expect(roles()).toEqual(before);
});

test('标题页的版本号让到提示上面', async () => {
  await setUp(PHONE, 'en');
  show(() => <p class="pd-version">v 1</p>);
  notices({ saveWarning: true });
  const version = () => document.querySelector('.pd-version')?.getBoundingClientRect();
  await vi.waitFor(() => {
    expect(version()?.bottom).toBeLessThanOrEqual(box().getBoundingClientRect().top);
  });
});
