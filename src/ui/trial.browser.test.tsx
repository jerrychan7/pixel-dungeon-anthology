// 真实重载放在同源 iframe 里做，不重载 Vitest 自己。浏览器环境和数据均由测试创建。
import { expect, test, vi } from 'vitest';
import { IndexedDbBackend } from '@platform/IndexedDbBackend';
import { Leftovers } from '@platform/leftovers';
import { gameKey, saveDatabaseName, saveLockName, siteKey } from '@shared/storage-names';
import { en } from './agent/i18n/en';

const WAIT = { timeout: 20_000 };
const records = new Map([
  ['warrior.dat', '{"depth":7}'],
  ['warrior7.dat', '{"level":7}'],
  ['badges.dat', '{"badges":["VICTORY"]}'],
  [
    'rankings.dat',
    JSON.stringify({
      records: [
        {
          __className: 'Rankings.Record',
          class: 'MAGE',
          reason: 'Normal run',
          win: true,
          score: 500,
        },
      ],
      total: 1,
      won: 1,
    }),
  ],
  ['bones.dat', '{"depth":5}'],
]);

const settingsAndBackup = () =>
  new Map(Object.keys(localStorage).map((key) => [key, localStorage.getItem(key)]));

// 只替换过期的德语包，选语言、提示里的刷新按钮和新文档都走真实入口。
async function refreshStaleLanguage(frame: HTMLIFrameElement) {
  const language = await vi.waitFor(
    () => {
      const button = frame.contentDocument?.querySelector<HTMLElement>('.pd-lang');
      if (!button) throw new Error('没有语言按钮');
      return button;
    },
    { timeout: 90_000 },
  );
  const page = language.ownerDocument;
  const view = frame.contentWindow;
  if (!view) throw new Error('没有游戏窗口');
  expect(page.querySelector('.pd-trial-notice')?.textContent).toBe(en.Agent.trial);
  view.history.replaceState(null, '', '/original/');
  const request = view.fetch.bind(view);
  const mock = vi
    .spyOn(view, 'fetch')
    .mockImplementation((input, init) =>
      input === '/lang/de.json'
        ? Promise.resolve(new Response(null, { status: 404 }))
        : request(input, init),
    );
  try {
    language.click();
    const german = await vi.waitFor(() => {
      const choice = page.querySelector<HTMLElement>('.pd-languages bdi[lang="de"]');
      if (!choice) throw new Error('没有德语选项');
      return choice;
    }, WAIT);
    german.click();
    const refresh = await vi.waitFor(() => {
      const buttons = page.querySelectorAll<HTMLButtonElement>('dialog[open] button');
      const button = [...buttons].find((b) => b.textContent === 'Refresh page');
      if (!button) throw new Error('没有语言过期的刷新按钮');
      return button;
    }, WAIT);
    expect(mock).toHaveBeenCalledWith('/lang/de.json', expect.anything());
    expect(view.location.search).toBe('');
    refresh.click();
  } finally {
    mock.mockRestore();
  }
  await vi.waitFor(() => {
    expect(frame.contentDocument).not.toBe(page);
  }, WAIT);
  expect(new URLSearchParams(view.location.search).get('webmcp')).toBe('trial');
}

async function exercise(frame: HTMLIFrameElement) {
  const get = (selector: string) => {
    const found = frame.contentDocument?.querySelector<HTMLElement>(selector);
    if (!found) throw new Error(`页面上没有 ${selector}`);
    return found;
  };
  const click = async (selector: string) => {
    (await vi.waitFor(() => get(selector), WAIT)).click();
  };
  const fresh = async () => {
    await vi.waitFor(() => get('.pd-title-page'), { timeout: 90_000 });
    expect(frame.contentDocument?.title.startsWith(en.Agent.trial)).toBe(true);
    expect(get('.pd-trial-notice').textContent).toBe(en.Agent.trial);
    expect(frame.contentWindow?.location.search).toBe('?webmcp=trial');
    await click('.pd-dashboard-item:nth-child(2)');
    await vi.waitFor(() => get('.pd-no-games:not([role="alert"])'), WAIT);
    await click('.pd-exit');
    await click('.pd-dashboard-item:nth-child(3)');
    await vi.waitFor(() => get('.pd-badge-grid'), WAIT);
    expect(frame.contentDocument?.querySelector('button.pd-badge-cell')).toBeNull();
    await click('.pd-exit');
    await click('.pd-dashboard-item');
    await vi.waitFor(() => get('.pd-start-actions button'), WAIT);
    expect(get('.pd-shield[aria-pressed="true"]').textContent).toBe('WARRIOR');
    expect(get('.pd-start-actions').textContent).toBe('New Game');
    await vi.waitFor(() => {
      const notice = get('.pd-trial-notice').getBoundingClientRect();
      expect(notice.height).toBeGreaterThan(0);
      expect(get('.pd-start-actions').getBoundingClientRect().bottom).toBeLessThanOrEqual(
        notice.top,
      );
    }, WAIT);
  };

  const saveAndLoad = async () => {
    await click('.pd-start-actions button');
    await click('dialog[open] .pd-story');
    await vi.waitFor(() => get('.pd-hud'), WAIT);
    frame.contentDocument?.querySelector<HTMLElement>('dialog[open] .pd-story')?.click();
    await click('.pd-menu');
    const exit = await vi.waitFor(() => {
      const buttons = get('dialog[open]').querySelectorAll('button');
      const button = [...buttons].find((b) => b.textContent === 'Main Menu');
      if (!button) throw new Error('没有回到主菜单的按钮');
      return button;
    }, WAIT);
    exit.click();
    await click('.pd-dashboard-item');
    await vi.waitFor(() => {
      expect(get('.pd-start-actions button').textContent).toContain('Load Game');
    }, WAIT);
    await click('.pd-start-actions button');
    await vi.waitFor(() => get('.pd-hud'), WAIT);
    expect(get('.pd-depth').textContent).toBe('1');
  };

  await fresh();
  await saveAndLoad();
  const old = frame.contentDocument;
  frame.contentWindow?.location.reload();
  await vi.waitFor(() => {
    expect(frame.contentDocument).not.toBe(old);
  }, WAIT);
  await fresh();

  // 模拟从后退缓存恢复；即使原页面的地址被改过，也必须重新打开测试局，不能打开普通局。
  await saveAndLoad();
  const cached = frame.contentDocument;
  const view = frame.contentWindow;
  if (!view) throw new Error('没有游戏窗口');
  view.history.replaceState(null, '', '/original/');
  view.dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }));
  expect(cached?.querySelector('.pd-hud')).toBeNull();
  view.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
  // 当场恢复地址，不是等下一帧才发现试用参数丢了。
  expect(view.location.search).toBe('?webmcp=trial');
  await vi.waitFor(() => {
    expect(frame.contentDocument).not.toBe(cached);
  }, WAIT);
  await fresh();
}

async function openNormal(frame: HTMLIFrameElement) {
  frame.src = '/original/';
  const badges = await vi.waitFor(() => {
    const found = frame.contentDocument?.querySelector<HTMLElement>(
      '.pd-dashboard-item:nth-child(3)',
    );
    if (!found) throw new Error('普通局没有进入标题页');
    return found;
  }, WAIT);
  const page = badges.ownerDocument;
  expect(page.documentElement.lang).toBe('de');
  expect(page.querySelector('.pd-trial-notice')).toBeNull();
  // 已经打开的普通局不能靠改地址变成测试局，仍持有锁、展示自己的徽章。
  frame.contentWindow?.history.replaceState(null, '', '?webmcp=trial');
  badges.click();
  await vi.waitFor(() => {
    expect(page.querySelectorAll('button.pd-badge-cell')).toHaveLength(1);
  }, WAIT);
  page.querySelector<HTMLElement>('.pd-exit')?.click();
  const ranking = await vi.waitFor(() => {
    const found = page.querySelector<HTMLElement>('.pd-dashboard-item:nth-child(2)');
    if (!found) throw new Error('没有排行榜入口');
    return found;
  }, WAIT);
  ranking.click();
  await vi.waitFor(() => {
    expect(page.querySelector('.pd-record-text')?.textContent).toBe('Normal run');
  }, WAIT);
  expect(page.querySelector('.pd-trial-notice')).toBeNull();
  await navigator.locks.request(saveLockName('original'), { ifAvailable: true }, (lock) => {
    expect(lock).toBeNull();
  });
}

test('首页忽略游戏的试用参数，地址或列表里选的语言仍存到普通设置', async () => {
  const language = siteKey('language');
  localStorage.setItem(language, 'de');
  const frame = document.createElement('iframe');
  frame.title = '测试用的网站首页';
  // Vitest 把 / 用作测试页，写出站点根目录的首页文件名。
  frame.src = '/index.html?webmcp=trial&lang=en';
  document.body.append(frame);
  try {
    await vi.waitFor(() => {
      expect(
        frame.contentDocument?.body.classList.contains('hub-scripted'),
        frame.contentDocument?.title,
      ).toBe(true);
      expect(localStorage.getItem(language)).toBe('en');
    }, WAIT);
    frame.contentDocument?.querySelector<HTMLElement>('.hub-lang')?.click();
    frame.contentDocument?.querySelector<HTMLElement>('.hub-list button[lang="de"]')?.click();
    expect(localStorage.getItem(language)).toBe('de');
  } finally {
    frame.remove();
  }
});

test('普通局持锁时可试用；语言过期刷新、手动刷新、后退缓存恢复后均为空，常规记录和备份不变', async () => {
  const backend = new IndexedDbBackend(
    indexedDB,
    saveDatabaseName('original'),
    new Leftovers(null, ''),
    'normal',
  );
  await backend.loadAll();
  await backend.commit(records, () => records);
  localStorage.setItem(gameKey('original', 'last_class'), 'MAGE');
  localStorage.setItem(gameKey('original', 'intro'), 'false');
  localStorage.setItem(siteKey('language'), 'de');
  const saved = new Leftovers(localStorage, gameKey('original', 'backup:')).save({
    stamp: { session: 'normal', seq: 2 },
    base: null,
    full: true,
    files: records,
  });
  expect(saved).toBe(true);
  const before = settingsAndBackup();
  const frame = document.createElement('iframe');
  frame.title = '测试用的游戏页';
  frame.width = '320';
  frame.height = '568';
  try {
    await navigator.locks.request(saveLockName('original'), async () => {
      frame.src = '/original/?webmcp=trial&lang=en';
      document.body.append(frame);
      await refreshStaleLanguage(frame);
      await exercise(frame);
    });
    expect(settingsAndBackup()).toEqual(before);
    expect(await backend.loadAll()).toEqual(records);
    await openNormal(frame);
  } finally {
    frame.remove();
  }
}, 150_000);

test('启动、改地址、写进度、徽章和排行不访问浏览器存储和锁', async () => {
  // 在 Vitest 自己的窗口启动，才能监看浏览器接口，并核对规则代码实际写到哪一份存档。
  const original = location.href;
  const url = new URL(original);
  url.searchParams.set('webmcp', 'trial');
  history.replaceState(history.state, '', url);
  const root = document.createElement('div');
  root.id = 'app';
  document.body.append(root);
  const database = vi.spyOn(window, 'indexedDB', 'get');
  const storage = vi.spyOn(window, 'localStorage', 'get');
  const lock = vi.spyOn(navigator.locks, 'request');
  const persist = vi.spyOn(navigator.storage, 'persist');
  try {
    await import('./main');
    await vi.waitFor(
      () => {
        expect(root.querySelector('.pd-title-page')).not.toBeNull();
      },
      { timeout: 90_000 },
    );
    history.replaceState(history.state, '', original);
    const { GameInput } = await import('@logic/GameInput');
    const { Badges } = await import('@logic/Badges');
    const { Rankings } = await import('@logic/Rankings');
    const { files } = await import('@logic/outside');
    const { waitForSaves } = await import('./save-wait');
    GameInput.startGame('WARRIOR', 0, false);
    GameInput.enterLevel();
    Badges.validateDeathFromFire();
    GameInput.save();
    Rankings.submit(false);
    await waitForSaves();
    expect(files.read('warrior.dat')?.getInt('depth')).toBe(1);
    expect(files.read('badges.dat')?.getStringArray('badges')).toContain('DEATH_FROM_FIRE');
    expect(files.read('rankings.dat')?.getInt('total')).toBe(1);
    expect(database).not.toHaveBeenCalled();
    expect(storage).not.toHaveBeenCalled();
    expect(lock).not.toHaveBeenCalled();
    expect(persist).not.toHaveBeenCalled();
  } finally {
    vi.restoreAllMocks();
    history.replaceState(history.state, '', original);
  }
}, 120_000);
