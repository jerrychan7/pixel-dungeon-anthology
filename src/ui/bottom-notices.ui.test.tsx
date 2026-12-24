// 页面底部的提示：有切图和界面字体时用游戏的样子，没有时仍是深色底、浅色字、按钮能点。新写的。

import { createSignal } from 'solid-js';
import { expect, test, vi } from 'vitest';
import { BottomNotices } from './BottomNotices';
import { t } from './i18n';
import './pages/pages.css';
import { failed } from './startup';
import { FAILURE } from './failure-messages';
import { ImageLoadError } from '@render/textures/ImageStore';
import { StartupPhase } from './StartupPhase';
import { cleanUp, COMPLETE_LANGUAGES, setUp, settle, show } from './testing/env';
import { SCREENS } from './testing/screens';
import { covered } from './testing/checks';

const PHONE = { width: 390, height: 844, density: 3 };

type Shown = Partial<Parameters<typeof BottomNotices>[0]>;

const KINDS: readonly (readonly [string, Shown, () => string[]])[] = [
  ['有新版本', { updateReady: true }, () => [t('App.newVersion'), t('App.update')]],
  ['存档失败', { saveWarning: true }, () => [t('App.saveFailed'), t('App.close')]],
  ['空间不够', { saveWarning: true, saveFull: true }, () => [t('App.saveFull'), t('App.close')]],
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

test('同时有几条时一次只显示最要紧的，关掉一条出现下一条', async () => {
  await setUp(PHONE, 'en');
  const [save, setSave] = createSignal(true);
  const [failedLanguage, setFailedLanguage] = createSignal<string | null>('Deutsch');
  show(() => (
    <BottomNotices
      notice=""
      saveWarning={save()}
      languageFailed={failedLanguage()}
      updateReady
      onCloseNotice={() => {}}
      onCloseSaveWarning={() => setSave(false)}
      onCloseLanguage={() => setFailedLanguage(null)}
    />
  ));
  await settle();
  const texts = () =>
    [...document.querySelectorAll('.pd-notice-text')].map((element) => element.textContent);
  expect(texts()).toEqual([t('App.saveFailed')]);
  box().querySelector('button')?.click();
  await settle();
  expect(texts()).toEqual([t('Language.loadFailed', { name: 'Deutsch' })]);
  box().querySelector<HTMLElement>('button:last-child')?.click();
  await settle();
  expect(texts()).toEqual([t('App.newVersion')]);
});

const overlaps = (a: DOMRect, b: DOMRect): boolean =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

function rect(selector: string): DOMRect {
  const found = document.querySelector(selector);
  if (found === null) {
    throw new Error(`页面上没有 ${selector}`);
  }
  return found.getBoundingClientRect();
}

function styleOf(selector: string): CSSStyleDeclaration {
  const found = document.querySelector(selector);
  if (found === null) {
    throw new Error(`页面上没有 ${selector}`);
  }
  return getComputedStyle(found);
}

const DEATH_SCREENS = [
  { width: 320, height: 568, density: 2 },
  { width: 844, height: 390, density: 3 },
  { width: 390, height: 844, density: 3 },
  { width: 1280, height: 720, density: 1 },
];

// Game Over 横幅不挡点击，查按钮有没有被盖住的扫描看不出它和提示叠在一起。
test.each(
  DEATH_SCREENS.flatMap((size) =>
    (['en', 'zh-Hans', 'de', 'ar'] as const).map((code) => [size.width, code, size] as const),
  ),
)('死后的界面上提示、横幅、重开按钮互不遮挡：宽 %i %s', async (_width, code, size) => {
  const screen = SCREENS.find((one) => one.name === '死后的地牢界面加存档失败的提示');
  await screen?.show(size, code);
  await vi.waitFor(() => {
    const notice = rect('.pd-notice');
    const banner = rect('.pd-banner');
    const restart = rect('.pd-restart');
    expect(overlaps(notice, banner), '提示和横幅').toBe(false);
    expect(overlaps(notice, restart), '提示和重开按钮').toBe(false);
    expect(overlaps(banner, restart), '横幅和重开按钮').toBe(false);
    expect(restart.bottom).toBeLessThanOrEqual(size.height);
    for (const tag of document.querySelectorAll('.pd-tag, .pd-tool')) {
      const b = tag.getBoundingClientRect();
      expect(
        overlaps(restart, b),
        `重开按钮 ${restart.top}-${restart.bottom} 和 ${tag.className} ${b.top}`,
      ).toBe(false);
    }
    // 关闭按钮整个在提示里面，没有被滚走。
    const close = rect('.pd-notice button');
    expect(close.top).toBeGreaterThanOrEqual(notice.top);
    expect(close.bottom).toBeLessThanOrEqual(notice.bottom);
  });
  expect(rect('.pd-notice-text').height, '至少看得见一行字').toBeGreaterThanOrEqual(
    Number.parseFloat(styleOf('.pd-notice-text').lineHeight),
  );
});

test.each(['en', 'ar'] as const)('启动失败页：深色底、红色按钮、说明在下面（%s）', async (code) => {
  await setUp(PHONE, code);
  const retry = vi.fn<() => void>();
  show(() => (
    <StartupPhase
      state={failed(FAILURE.images, new ImageLoadError(['items.png'], undefined), true)}
      onRetry={retry}
    />
  ));
  await settle();
  expect(getComputedStyle(document.documentElement).backgroundColor).toBe('rgb(0, 0, 0)');
  expect(rect('main [role="alert"]').height).toBeGreaterThan(0);
  expect(document.querySelector('main [role="alert"]')?.textContent).toBe(t('Failure.images'));
  expect(document.querySelector('.pd-startup-detail')?.textContent).toContain('items.png');
  const button = document.querySelector<HTMLButtonElement>('main button');
  expect(button?.textContent).toBe(t('App.retry'));
  expect(styleOf('main button').backgroundColor).toBe('rgb(140, 47, 42)');
  expect(Number.parseFloat(styleOf('.pd-startup-detail').fontSize)).toBeLessThan(
    Number.parseFloat(styleOf('main [role="alert"]').fontSize),
  );
  expect(rect('.pd-startup-detail').top).toBeGreaterThan(rect('main button').bottom);
  button?.click();
  expect(retry).toHaveBeenCalledOnce();
});

test.each(COMPLETE_LANGUAGES)(
  '窄屏标题页上的提示不盖住四个入口和它们的名字（%s）',
  async (code) => {
    await setUp({ width: 320, height: 568, density: 2 }, code);
    for (const name of [
      '标题页加有新版本的提示',
      '标题页加离开地牢带回的话',
      '标题页加语言没载到的提示',
    ]) {
      await SCREENS.find((one) => one.name === name)?.show(
        { width: 320, height: 568, density: 2 },
        code,
      );
      const low = Math.max(
        ...[...document.querySelectorAll('.pd-dashboard-item > *')].map(
          (element) => element.getBoundingClientRect().bottom,
        ),
      );
      expect(low, name).toBeLessThanOrEqual(rect('.pd-notice').top);
      cleanUp();
    }
  },
);
