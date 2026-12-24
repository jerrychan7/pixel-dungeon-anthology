// 在真的 Chrome 里从入口打开整个应用：标题页、窗口的焦点和 Esc、换语言不重载也不重新下载、
// 语言列表的字体、进地牢后画布有画面。新写的。
// 应用整个页面只能打开一次，几个用例接着上一个的页面往下走，次序不能换。

import { cdp, page, userEvent } from 'vitest/browser';
import { afterAll, beforeAll, expect, test, vi } from 'vitest';
import { FONT_SHEETS } from '@shared/bitmap-font';
import { setViewport } from './testing/set-viewport';

const errors: string[] = [];
const note = (event: ErrorEvent | PromiseRejectionEvent): void => {
  errors.push(String(event instanceof ErrorEvent ? event.message : event.reason));
};

beforeAll(async () => {
  localStorage.clear();
  const chrome = cdp();
  chrome.on('Network.requestWillBeSent', ({ request }) => {
    const { pathname, search } = new URL(request.url);
    requests.push(`${pathname}${search}`);
  });
  await chrome.send('Network.enable');
  // 图片、字体载入失败时应用自己接住，只在控制台里写一句。
  vi.spyOn(console, 'error').mockImplementation((...args: unknown[]) => {
    errors.push(args.map(String).join(' '));
  });
  await setViewport({ width: 390, height: 844, density: 2 });
  window.addEventListener('error', note);
  window.addEventListener('unhandledrejection', note);
  const root = document.createElement('div');
  root.id = 'app';
  document.body.append(root);
  await import('./main');
  // 开发服务器第一次给语言清单（virtual:languages）时要收齐全部语言的词条，要十几秒，机器忙时更久。
}, 120_000);

afterAll(() => {
  vi.restoreAllMocks();
  window.removeEventListener('error', note);
  window.removeEventListener('unhandledrejection', note);
});

const get = (selector: string): HTMLElement => {
  const element = document.querySelector<HTMLElement>(selector);
  if (element === null) {
    throw new Error(`页面上没有 ${selector}`);
  }
  return element;
};
const getCanvas = (selector: string): HTMLCanvasElement => {
  const canvas = get(selector);
  if (!(canvas instanceof HTMLCanvasElement)) {
    throw new Error(`${selector} 不是画布`);
  }
  return canvas;
};
/** 等元素出现，再用真的鼠标点它。点不到（被盖住、在动）时 Playwright 会报错。 */
const click = async (selector: string): Promise<void> => {
  await vi.waitFor(() => get(selector), WAIT);
  await userEvent.click(page.elementLocator(get(selector)));
};
const WAIT = { timeout: 15_000, interval: 50 };

/** 画布这一帧里有多少种颜色。WebGL 的画面只在画它的那一帧里读得到，所以在下一帧的回调里读。 */
function colors(canvas: HTMLCanvasElement): Promise<number> {
  return new Promise((resolve) => {
    requestAnimationFrame(() => {
      const copy = new OffscreenCanvas(canvas.width, canvas.height);
      const context = copy.getContext('2d');
      context?.drawImage(canvas, 0, 0);
      const data = context?.getImageData(0, 0, copy.width, copy.height).data ?? [];
      resolve(new Set(new Uint32Array(new Uint8ClampedArray(data).buffer)).size);
    });
  });
}

test('标题页能打开，图片和字体都载好，火把在画', async () => {
  await vi.waitFor(() => get('.pd-title-page'), WAIT);
  expect(
    [...document.querySelectorAll('[role="alert"]')].filter((e) => e.textContent !== ''),
  ).toEqual([]);
  const { bitmapFontFamily } = await import('./bitmap-font-css');
  await vi.waitFor(() => {
    const loaded = [...document.fonts]
      .filter((f) => f.status === 'loaded')
      .map((f) => f.family.replaceAll('"', ''));
    expect(loaded).toEqual(
      expect.arrayContaining(Object.values(FONT_SHEETS).map(({ name }) => bitmapFontFamily(name))),
    );
  }, WAIT);
  expect(errors).toEqual([]);
  expect(document.querySelectorAll('.pd-dashboard-item')).toHaveLength(4);
  await vi.waitFor(async () => {
    expect(await colors(getCanvas('.pd-torch-canvas'))).toBeGreaterThan(5);
  }, WAIT);
});

test('窗口开着时 Tab 不离开窗口；Esc 关窗，焦点回到打开它的按钮', async () => {
  const opener = get('.pd-prefs');
  opener.focus();
  await userEvent.keyboard('{Enter}');
  await vi.waitFor(() => get('dialog[open]'), WAIT);
  const dialog = get('dialog[open]');
  expect(dialog.contains(document.activeElement)).toBe(true);
  const stops = [...dialog.querySelectorAll('button:not(:disabled), input:not(:disabled)')];
  expect(stops.length, '前提').toBeGreaterThan(1);
  const visited: (Element | null)[] = [];
  for (let n = 0; n <= stops.length; n += 1) {
    await userEvent.keyboard('{Tab}');
    visited.push(document.activeElement);
  }
  // 转完一圈时焦点会先到浏览器自己的界面，这时记成 body，只有一次。
  expect(visited.filter((element) => element === document.body).length).toBeLessThanOrEqual(1);
  expect(visited.every((e) => e === document.body || dialog.contains(e))).toBe(true);
  expect(stops.filter((stop) => !visited.includes(stop))).toEqual([]);
  await userEvent.keyboard('{Escape}');
  await vi.waitFor(() => {
    expect(document.querySelector('dialog')).toBeNull();
  }, WAIT);
  expect(document.activeElement).toBe(opener);
});

/** 从入口载入到现在，页面发出的全部请求的路径，按发出的次序。同一个文件取两次就出现两次。 */
const requests: string[] = [];
const isMedia = (path: string): boolean => /\.(webp|png|mp3|pack)$/.test(path);

/** 发一个请求，等记录里出现它：在它之前发出的请求这时都已经记下。 */
async function requestsRecorded(): Promise<void> {
  const mark = `/favicon.ico?mark=${requests.length}`;
  await fetch(mark);
  await vi.waitFor(() => {
    expect(requests).toContain(mark);
  }, WAIT);
}

test('换语言：文字换掉，页面不重载，图片和声音不重新下载', async () => {
  // 图片和声音包都取过，才看得出有没有再取一次。
  await vi.waitFor(() => {
    expect(requests.some((path) => path.endsWith('.webp'))).toBe(true);
    expect(requests.some((path) => path.endsWith('.pack'))).toBe(true);
  }, WAIT);
  await requestsRecorded();
  const before = [...requests];
  const title = get('.pd-title-page');

  await click('.pd-lang');
  await click('.pd-languages bdi[lang="de"]');
  await vi.waitFor(() => {
    expect(document.documentElement.lang).toBe('de');
    expect(get('.pd-dashboard-item').textContent).toBe('Spielen');
  }, WAIT);
  await requestsRecorded();

  const after = requests.slice(before.length);
  expect(after, '前提：换语言的下载看得到').toContain('/lang/de.json');
  // 标题音乐等声音包下完才开始下载，可能现在才第一次取，不算。
  expect(after.filter((path) => isMedia(path) && before.includes(path))).toEqual([]);
  // 页面重载的话，原来的标题页就不在了。
  expect(get('.pd-title-page')).toBe(title);
});

type PageNode = Awaited<ReturnType<typeof documentNode>>;
const documentNode = async () =>
  (await cdp().send('DOM.getDocument', { depth: -1, pierce: true })).root;

/** 测试页在一个 iframe 里，找出它的文档。 */
function testDocument(node: PageNode): PageNode | undefined {
  if (node.contentDocument?.documentURL === document.URL) {
    return node.contentDocument;
  }
  for (const child of [...(node.children ?? []), ...(node.contentDocument?.children ?? [])]) {
    const found = testDocument(child);
    if (found !== undefined) {
      return found;
    }
  }
  return undefined;
}

/** 选择器选中的每个元素，画它的字时实际用到的字体。custom 为假的是系统字体。 */
async function fontsUsed(selector: string): Promise<{ font: string; custom: boolean }[][]> {
  const chrome = cdp();
  await chrome.send('DOM.enable');
  await chrome.send('CSS.enable');
  const own = testDocument(await documentNode());
  if (own === undefined) {
    throw new Error('找不到测试页的文档');
  }
  const { nodeIds } = await chrome.send('DOM.querySelectorAll', { nodeId: own.nodeId, selector });
  return Promise.all(
    nodeIds.map(async (nodeId) => {
      const { fonts } = await chrome.send('CSS.getPlatformFontsForNode', { nodeId });
      return fonts.map(({ familyName, isCustomFont }) => ({
        font: familyName,
        custom: isCustomFont,
      }));
    }),
  );
}

test('语言列表里没有哪种语言的名字用了系统字体', async () => {
  await click('.pd-lang');
  await vi.waitFor(() => get('.pd-languages'), WAIT);
  const names = [...document.querySelectorAll('.pd-languages bdi[lang]')];
  expect(names.length, '前提').toBeGreaterThan(20);
  await vi.waitFor(async () => {
    const used = await fontsUsed('.pd-languages bdi[lang]');
    expect(used).toHaveLength(names.length);
    const wrong = used.flatMap((fonts, n) =>
      fonts.length > 0 && fonts.every(({ custom }) => custom)
        ? []
        : [`${names[n]?.textContent}：${fonts.map(({ font }) => font).join('、')}`],
    );
    expect(wrong).toEqual([]);
  }, WAIT);
  await userEvent.keyboard('{Escape}');
  await vi.waitFor(() => {
    expect(document.querySelector('dialog')).toBeNull();
  }, WAIT);
});

test('开新局进地牢后，画布上有画面', async () => {
  await click('.pd-dashboard-item');
  await click('.pd-start-actions button');
  // 第一次玩先看一段故事，关掉它才进地牢。
  await vi.waitFor(() => get('dialog[open] .pd-story'), WAIT);
  await userEvent.keyboard('{Escape}');
  await vi.waitFor(() => {
    get('.pd-hud');
    expect(document.querySelector('.pd-interlevel')).toBeNull();
  }, WAIT);
  const canvas = getCanvas('.game-canvas');
  expect(canvas.width).toBe(window.innerWidth * window.devicePixelRatio);
  // 只清了屏、没画地牢时只有一种颜色。
  await vi.waitFor(async () => {
    expect(await colors(canvas)).toBeGreaterThan(50);
  }, WAIT);
  expect(errors).toEqual([]);
});
