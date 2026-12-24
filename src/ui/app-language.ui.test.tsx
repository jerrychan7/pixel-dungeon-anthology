// 整个应用里换语言：页面不刷新、图片和画图的东西不重做；换几轮以后界面和直接用英文启动的一样；
// 标题页不重建；地牢里换语言前后这一局和没有换过一样，换的途中取消、失败、切到后台、按返回都不碍事。新写的。
// 元素找不到时让测试抛错就行。
/* oxlint-disable typescript/no-non-null-assertion */

import { render } from '@solidjs/web';
import { flush } from 'solid-js';
import { expect, test, vi } from 'vitest';
import { GameQueries } from '@logic/GameQueries';
import { GameInput } from '@logic/GameInput';
import { files } from '@logic/outside';
import { Dungeon } from '@logic/Dungeon';
import { GameScene } from '@logic/GameScene';
import { Undead } from '@logic/actors/mobs/King';
import { Yog } from '@logic/actors/mobs/Yog';
import { IronKey } from '@logic/items/keys/IronKey';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Terrain } from '@logic/levels/Terrain';
import { Statistics } from '@logic/Statistics';
import type { Game } from '@platform/Game';
import { Bundle } from '@platform/Bundle';
import { language } from '@shared/i18n';
import { Actor } from '@logic/actors/Actor';
import { processInput } from '@platform/input-queue';
import { isLanguageCode, type LanguageCode } from '@shared/languages';
import { GlyphFont } from '@render/noosa/GlyphFont';
import { chooseFont } from '@render/scenes/fonts';
import App from './App';
import { appSettings } from './app-settings';
import { listenToBackGesture } from './back-gesture';
import { startLanguage } from './language-session';
import { press, settle } from './testing/env';
import { setViewport } from './testing/set-viewport';
import { testMessages } from './testing/messages';
import '@logic/reset';
import './styles.css';
import './widgets/widgets.css';
import './pages/pages.css';
import './windows/windows.css';

const counts = vi.hoisted(() => ({ decode: 0, renderer: 0 }));
// 地牢的主循环：paused 时不推帧。
const host = vi.hoisted(() => ({ paused: false, game: null as Game | null }));

// 真的刷新会把测试页一起刷掉。
const reload = vi.hoisted(() => vi.fn(() => Promise.resolve()));
vi.mock('./language-session', async (original) => ({
  ...(await original<typeof import('./language-session')>()),
  reloadPage: reload,
}));
vi.mock('@platform/browser-saves', async () => {
  const { SaveStorage } = await import('@platform/SaveStorage');
  const storage = new SaveStorage({
    loadAll: () => Promise.resolve(new Map()),
    leave: () => {},
    commit: () => Promise.resolve(),
  });
  const loaded = storage.loadAll();
  return { openBrowserSaves: () => loaded.then(() => storage) };
});
vi.mock('@platform/atlas-images', async (original) => ({
  ...(await original<typeof import('@platform/atlas-images')>()),
  AtlasImages: class {
    url(): string {
      return 'data:image/png;base64,iVBORw0KGgo=';
    }
    readonly decode = () => {
      counts.decode += 1;
      return Promise.resolve({ width: 512, height: 512, close: () => {} });
    };
    release(): void {}
  },
}));
vi.mock('@platform/browser-images', () => ({
  browserAtlas: {},
  readPixels: ({ width, height }: { width: number; height: number }) => ({
    width,
    height,
    data: new Uint8Array(width * height * 4),
  }),
}));
vi.mock('./widgets/chrome', async (original) => ({
  ...(await original<typeof import('./widgets/chrome')>()),
  installChrome: () => Promise.resolve(),
}));
vi.mock('@render/webgl2', async () => {
  const { RecordingRenderer } = await import('@render/recording-renderer');
  return {
    createWebGL2Renderer: () => {
      counts.renderer += 1;
      return new RecordingRenderer();
    },
  };
});

// 不接真的画布，自己按固定的大小推帧，测试才能停住和放开主循环。
vi.mock('@platform/game-host', async () => {
  const { Game } = await import('@platform/Game');
  return {
    runGame: (game: InstanceType<typeof Game>) => {
      Game.density = 2;
      game.onSurfaceChanged(720, 1280);
      host.game = game;
      const timer = setInterval(() => {
        if (!host.paused) {
          game.onDrawFrame();
        }
      }, 16);
      return () => {
        clearInterval(timer);
      };
    },
  };
});

class Face {
  load(): Promise<Face> {
    return Promise.resolve(this);
  }
}

const requests: string[] = [];
// 语言文件怎样答复：照常、返回 500、返回 404、压着不给（release 放行）。
let network: 'ok' | 'broken' | 'held' | 'gone' = 'ok';
let held: (() => void)[] = [];
const release = () => {
  for (const go of held.splice(0)) {
    go();
  }
};

function serve(url: string, init?: { signal?: AbortSignal | null }): Promise<Response> {
  requests.push(url);
  if (url.includes('lang/') && network === 'broken') {
    return Promise.resolve(new Response('', { status: 500 }));
  }
  if (url.includes('lang/') && network === 'gone') {
    return Promise.resolve(new Response('', { status: 404 }));
  }
  if (url.includes('lang/') && network === 'held') {
    return new Promise((resolve, reject) => {
      held.push(() => {
        resolve(answer(url));
      });
      init?.signal?.addEventListener('abort', () => {
        reject(new Error('中止了'));
      });
    });
  }
  return answer(url);
}

async function answer(url: string): Promise<Response> {
  const code = /lang\/(.+)\.json$/.exec(url)?.[1];
  return code === undefined
    ? new Response(new ArrayBuffer(8))
    : Response.json(await testMessages(isLanguageCode(code) ? code : 'en'));
}

const find = (selector: string) => document.querySelector<HTMLElement>(selector);
const get = (selector: string) => {
  const element = find(selector);
  if (element === null) {
    throw new Error(`页面上没有 ${selector}`);
  }
  return element;
};

async function until(check: () => void): Promise<void> {
  await vi.waitFor(() => {
    flush();
    check();
  }, 10_000);
  await settle();
}

async function click(selector: string): Promise<void> {
  await until(() => {
    get(selector);
  });
  press(get(selector));
  await settle();
}

async function choose(code: LanguageCode): Promise<void> {
  press(get(`.pd-languages bdi[lang="${code}"]`).closest('button')!);
  await until(() => {
    expect(language()).toBe(code);
    expect(find('.pd-languages')).toBeNull();
  });
}

// 安卓的返回手势，照 back-gesture.ui.test.tsx 里的做法换一个假的。
let watchers: FakeCloseWatcher[] = [];
class FakeCloseWatcher extends EventTarget {
  constructor() {
    super();
    watchers.push(this);
  }
  destroy(): void {
    watchers = watchers.filter((one) => one !== this);
  }
}

/** 返回假表示网页没有接，浏览器会离开网页。 */
async function goBack(): Promise<boolean> {
  const watcher = watchers.at(-1);
  watcher?.destroy();
  watcher?.dispatchEvent(new Event('close'));
  await settle();
  return watcher !== undefined;
}

const press2 = async (selector: string) => {
  press(get(selector));
  await settle();
};

const button = (code: LanguageCode) => get(`.pd-languages bdi[lang="${code}"]`).closest('button')!;

async function openDungeonList(): Promise<void> {
  await click('.pd-menu');
  await click('dialog button');
  await click('.pd-settings > button:last-child');
  await until(() => {
    get('.pd-languages');
  });
}

const ready = () =>
  until(() => {
    expect(GameQueries.hud().ready).toBe(true);
  });

const logLines = () =>
  [...document.querySelectorAll<HTMLElement>('.pd-log p:not(.pd-log-probe)')].map(
    (line) => `${line.lang} ${line.querySelector('bdi')!.dir} ${line.textContent}`,
  );

// 旁边能走过去、走到了不会弹出窗口的一格。地图是随机的：告示牌就在开局的房间里，走上去会弹出提示；
// 第一层点入口的楼梯是上楼，也弹窗口；点有物品的格子是捡或开。
function plainNeighbour(): number {
  const { hero, level } = Dungeon;
  return LevelGrid.NEIGHBOURS4.map((offset) => hero.pos + offset).find(
    (cell) =>
      LevelGrid.passable[cell] === true &&
      Actor.findChar(cell) === null &&
      level.map[cell] !== Terrain.SIGN &&
      cell !== level.entrance &&
      level.heaps.get(cell) === null,
  )!;
}

/** 走到旁边一格。 */
async function step(): Promise<void> {
  await ready();
  const to = plainNeighbour();
  GameInput.tapCell(to);
  await until(() => {
    expect([Dungeon.hero.pos, GameQueries.hud().ready]).toEqual([to, true]);
  });
}

/** 这一局现在的状态，直接从内存里读，不存档。 */
function state() {
  const bundle = files.newBundle();
  bundle.put('hero', Dungeon.hero);
  bundle.put('level', Dungeon.level);
  if (!(bundle instanceof Bundle)) {
    throw new Error('没有存档');
  }
  return {
    run: Bundle.write(bundle),
    duration: Statistics.duration,
    rest: {
      statistics: Object.entries(Statistics).filter(([name]) => name !== 'duration'),
      gold: Dungeon.gold,
      depth: Dungeon.depth,
      undead: Undead.count,
      ironKeys: IronKey.curDepthQuantity,
    },
  };
}

// 换之前那次存档和切到后台时的一样：所有行动者的时间一起减掉同一个数，游戏时长加上它。
// 除此以外什么都不该变。
function expectOnlyClockMoved(before: ReturnType<typeof state>, after: ReturnType<typeof state>) {
  const time = /"time":(-?[\d.e+-]+)/g;
  const times = (run: string) => [...run.matchAll(time)].map((match) => Number(match[1]));
  const shift = after.duration - before.duration;
  expect(shift).toBeGreaterThanOrEqual(0);
  expect(times(after.run)).toEqual(times(before.run).map((value) => value - shift));
  expect(after.run.replace(time, '"time":0')).toBe(before.run.replace(time, '"time":0'));
  expect(after.rest).toEqual(before.rest);
}

/** 尤格挨 80 点伤害实际掉多少血。两只拳头活着时是四分之一。 */
function hurt(yog: Yog): number {
  const before = yog.HP;
  yog.damage(80, {});
  const lost = before - yog.HP;
  yog.HP = before;
  return lost;
}

/** 在离英雄远的空地上放一只带两只拳头的尤格。 */
function addYog(): Yog {
  const open = (cell: number) => LevelGrid.passable[cell] === true && Actor.findChar(cell) === null;
  const hero = Dungeon.hero.pos;
  const cells = Array.from({ length: LevelGrid.LENGTH }, (_, cell) => cell).filter(
    (cell) => open(cell) && LevelGrid.NEIGHBOURS8.filter((ofs) => open(cell + ofs)).length >= 3,
  );
  const yog = new Yog();
  yog.pos = cells.toSorted((a, b) => Math.abs(b - hero) - Math.abs(a - hero))[0]!;
  GameScene.addMob(yog);
  yog.spawnFists();
  return yog;
}

/** 页面上和语言有关的东西。 */
function shown() {
  const root = document.documentElement;
  return {
    title: document.title,
    lang: root.lang,
    dir: root.dir,
    text: document.body.textContent,
    labels: [...document.querySelectorAll('[aria-label]')].map((e) => e.getAttribute('aria-label')),
    fonts: [6, 7, 8, 9, '1x'].map((size) => root.style.getPropertyValue(`--font-${size}`)),
  };
}

// 英文 → 简中 → 希伯来语 → 阿拉伯语 → 英文，再在加载中按返回。
async function titlePage(english: ReturnType<typeof shown>, decoded: number): Promise<void> {
  // 页面和火把不重建，淡入不重放。
  const titlePage = get('.pd-title-page');
  const torches = get('.pd-logo').lastElementChild;
  for (const code of ['zh-Hans', 'he', 'ar', 'en'] as const) {
    await click('.pd-lang');
    requests.length = 0;
    await choose(code);
    expect(requests.every((url) => /lang\/|fonts\//.test(url))).toBe(true);
    expect(get('.pd-title-page')).toBe(titlePage);
    expect(get('.pd-logo').lastElementChild).toBe(torches);
    // 字号跟着语言换：中文用像素字体，阿拉伯语的行比英文的高。
    if (code === 'zh-Hans') {
      expect(
        shown()
          .fonts.slice(0, 4)
          .every((font) => font.includes('pd-pixel')),
      ).toBe(true);
    }
    // 希伯来语只有 9 像素一种字号，换走以后不再用它。
    expect(
      shown()
        .fonts.slice(0, 4)
        .some((font) => font.includes('pd-pixel-9')),
    ).toBe(code === 'he');
    if (code === 'ar') {
      expect([document.documentElement.dir, shown().text === english.text]).toEqual(['rtl', false]);
      expect(
        shown()
          .fonts.slice(0, 4)
          .every((font) => font.includes('pd-pixel-10')),
      ).toBe(true);
      expect(shown().fonts.slice(0, 4)).not.toEqual(english.fonts.slice(0, 4));
    }
  }
  expect(shown()).toEqual(english);
  expect(counts.decode).toBe(decoded);

  // 标题页加载中按返回：窗口关不掉，也不离开网页。
  await click('.pd-lang');
  network = 'held';
  await press2('.pd-languages bdi[lang="de"]');
  expect(await goBack()).toBe(true);
  expect(await goBack()).toBe(true);
  expect(find('.pd-languages')).not.toBeNull();
  await press2('dialog .pd-scroll + .pd-button');
  network = 'ok';
  await press2('dialog .pd-scroll + .pd-button');
  await until(() => {
    expect(find('dialog')).toBeNull();
  });
}

// 进地牢，放一只尤格。
async function enterDungeon(): Promise<Yog> {
  await click('.pd-dashboard-item');
  await until(() => {
    get('.pd-start');
  });
  await click('.pd-shield');
  await click('.pd-start-actions button');
  await until(() => {
    get('.pd-status');
    expect(GameQueries.hud().ready).toBe(true);
  });
  // 第一层先放开场故事。
  await click('.pd-story');
  await ready();
  const yog = addYog();
  expect(hurt(yog)).toBe(20);
  await step();
  return yog;
}

const SCRIPTS = { 'zh-Hans': /[一-鿿]/, he: /[\u0590-\u05FF]/, ar: /[\u0600-\u06FF]/ };

// 走过一步以后换三次语言，前后这一局一样。
async function switchTwice(yog: Yog, decoded: number, renderers: number): Promise<void> {
  const canvas = get('canvas.game-canvas');
  const { hero, level } = Dungeon;
  const mobs = [...level.mobs];
  const calls = [
    vi.spyOn(GameInput, 'loadGame'),
    vi.spyOn(GameInput, 'closeLevel'),
    vi.spyOn(GameInput, 'enterLevel'),
  ];
  for (const code of ['zh-Hans', 'he', 'ar'] as const) {
    await openDungeonList();
    const before = state();
    requests.length = 0;
    const lines = logLines();
    expect(lines.length).toBeGreaterThan(0);
    await choose(code);
    await ready();
    // 日志里已经写下的句子换成新语言，语言和方向跟着换。
    const retold = logLines();
    expect(retold).not.toEqual(lines);
    const marks = code === 'zh-Hans' ? 'zh-Hans ltr ' : `${code} rtl `;
    expect(retold.filter((line) => !line.startsWith(marks))).toEqual([]);
    expect(retold.map((line) => line.slice(marks.length)).join()).toMatch(SCRIPTS[code]);
    expectOnlyClockMoved(before, state());
    expect(find('dialog')).toBeNull();
    expect(requests.every((url) => /lang\/|fonts\//.test(url))).toBe(true);
    expect(hurt(yog)).toBe(20);
    // 重建出来的界面件不再放一遍淡入和闪白。
    expect(
      document
        .getAnimations()
        .filter((one) => one.effect?.getComputedTiming().iterations !== Infinity)
        .filter((one) => one.playState === 'running'),
    ).toEqual([]);
    // 界面件上的字全是新语言的。
    const labels = shown().labels.join();
    // 建出来以后不再变的那些也换了。
    expect(labels).not.toMatch(/Menu|Toolbar/);
    expect(labels).toMatch(SCRIPTS[code]);
    if (code !== 'zh-Hans') {
      expect(labels).not.toMatch(SCRIPTS['zh-Hans']);
    }
    // 画布上的字也换了：三种语言都现画，只有中文逐字画。
    const drawn = chooseFont(9, 2).font;
    expect(drawn).toBeInstanceOf(GlyphFont);
    expect(drawn.pieces('12')).toEqual(code === 'zh-Hans' ? ['1', '2'] : ['12']);
  }
  expect([Dungeon.hero === hero, Dungeon.level === level]).toEqual([true, true]);
  expect([...level.mobs].every((mob, index) => mob === mobs[index])).toBe(true);
  for (const call of calls) {
    expect(call).not.toHaveBeenCalled();
  }
  expect(get('canvas.game-canvas')).toBe(canvas);
  expect([counts.renderer, counts.decode]).toEqual([renderers, decoded]);
}

// 走到一半（动画没放完）时换语言，加载中切到后台、按返回。
async function switchMidStep(): Promise<void> {
  const next = plainNeighbour();
  GameInput.tapCell(next);
  host.paused = true;
  expect(GameQueries.hud().ready).toBe(false);
  await openDungeonList();
  network = 'held';
  await press2('.pd-languages bdi[lang="zh-Hans"]');
  // 加载中切到后台再回来，按返回也关不掉。
  host.game!.onPause();
  host.game!.onResume();
  host.paused = false;
  expect(await goBack()).toBe(true);
  expect(await goBack()).toBe(true);
  expect(find('.pd-languages')).not.toBeNull();
  network = 'ok';
  release();
  await until(() => {
    expect(language()).toBe('zh-Hans');
    expect(find('dialog')).toBeNull();
    expect([Dungeon.hero.pos, GameQueries.hud().ready]).toEqual([next, true]);
  });
}

// 取消和失败以后接着走。
async function cancelAndFail(): Promise<void> {
  await openDungeonList();
  network = 'held';
  await press2('.pd-languages bdi[lang="de"]');
  await press2('dialog .pd-scroll + .pd-button');
  await until(() => {
    expect(button('de').getAttribute('aria-busy')).toBeNull();
  });
  network = 'broken';
  await press2('.pd-languages bdi[lang="de"]');
  await until(() => {
    expect(document.querySelectorAll('dialog')).toHaveLength(2);
  });
  const failure = [...document.querySelectorAll('dialog')].at(-1)!;
  const described = document.getElementById(failure.getAttribute('aria-describedby')!);
  expect(described!.textContent).toContain('Deutsch');
  press([...failure.querySelectorAll('button')].at(-1)!);
  network = 'ok';
  await until(() => {
    expect(document.querySelectorAll('dialog')).toHaveLength(1);
  });
  expect(language()).toBe('zh-Hans');
  while (find('dialog') !== null) {
    await goBack();
    processInput();
    await settle();
  }
  await step();
  await step();
}

// 游戏结束时换语言。
async function switchAtGameOver(): Promise<void> {
  // 横幅放完淡入以后换语言：横幅和重新开局的按钮留着，不重新淡入。
  GameScene.gameOver();
  await until(() => {
    get('.pd-banner-gameOver');
  });
  await openDungeonList();
  await choose('de');
  const fade = get('.pd-banner-gameOver').getAnimations();
  expect(fade.map((one) => one.playState)).toEqual(['finished']);
  expect(find('.pd-restart')).not.toBeNull();
}

// 文件不在了（404）时点刷新页面：刷新以前再存一次，地牢停住。
async function reloadWhenStale(): Promise<void> {
  await openDungeonList();
  network = 'gone';
  await press2('.pd-languages bdi[lang="zh-Hans"]');
  await until(() => {
    expect(document.querySelectorAll('dialog')).toHaveLength(2);
  });
  const save = vi.spyOn(GameInput, 'save');
  press([...document.querySelectorAll('dialog')].at(-1)!.querySelector('button')!);
  await until(() => {
    expect(reload).toHaveBeenCalled();
  });
  expect(save).toHaveBeenCalledOnce();
  expect(save.mock.invocationCallOrder[0]).toBeLessThan(reload.mock.invocationCallOrder[0]!);
}

test('换语言不刷新页面，图片和画图的东西只做一次', async () => {
  vi.stubGlobal('fetch', serve);
  vi.stubGlobal('FontFace', Face);
  Object.defineProperty(window, 'CloseWatcher', { configurable: true, value: FakeCloseWatcher });
  Object.defineProperty(HTMLDialogElement.prototype, 'closedBy', {
    configurable: true,
    value: 'none',
  });
  listenToBackGesture(window);
  Object.defineProperty(document, 'fonts', {
    configurable: true,
    value: Object.assign(new Set(), { addEventListener: () => {} }),
  });
  await setViewport({ width: 360, height: 640, density: 2 });
  appSettings.setLanguage('en');
  appSettings.setIntro(false);
  startLanguage('', []);
  const root = document.createElement('div');
  root.id = 'app';
  document.body.append(root);
  render(() => <App />, root);
  await until(() => {
    get('.pd-title-page');
  });
  const english = shown();
  const decoded = counts.decode;
  expect(decoded).toBeGreaterThan(0);

  await titlePage(english, decoded);
  const yog = await enterDungeon();
  await switchTwice(yog, decoded, counts.renderer);
  await switchMidStep();
  await cancelAndFail();
  await switchAtGameOver();
  await reloadWhenStale();
});
