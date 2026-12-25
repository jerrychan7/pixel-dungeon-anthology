// wiki 讲操作的那一页写了触摸、鼠标、键盘各怎样做。这里打开整个应用开一局，表里的每一行
// 按它写的做法真的做一次，看结果。应用整个页面只能打开一次，用例接着上一个往下走。新写的。
//
// 开局后把第一层改成手写的空房间：随机生成的层里，头几步可能踩上告示牌、陷阱或高草。

import { cdp, commands, userEvent } from 'vitest/browser';
import { afterAll, beforeAll, expect, test, vi } from 'vitest';
import { Actor } from '@logic/actors/Actor';
import { Dungeon } from '@logic/Dungeon';
import { Terrain } from '@logic/levels/Terrain';
import { GameInput } from '@logic/GameInput';
import { LevelGrid } from '@logic/levels/LevelGrid';
import { Camera } from '@render/noosa/Camera';
import { t as hud } from '@ui/hud/i18n';
import { t } from '@ui/windows/i18n';
import { at, present } from '@shared/at';
import { setViewport } from './set-viewport';

const WAIT = { timeout: 20_000, interval: 50 };

// 这个文件由 wiki 的快照测试写。
// oxlint-disable-next-line typescript/no-unsafe-assignment
const stored: { readonly operations: readonly string[] } = JSON.parse(
  await commands.readFile('src/wiki/interface/data.txt'),
);

const find = (selector: string): HTMLElement | null =>
  document.querySelector<HTMLElement>(selector);
const get = (selector: string): HTMLElement => {
  const element = find(selector);
  if (element === null) {
    throw new Error(`页面上没有 ${selector}`);
  }
  return element;
};
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const dialogs = () => document.querySelectorAll('dialog[open]').length;
const opened = () =>
  vi.waitFor(() => {
    expect(dialogs()).toBeGreaterThan(0);
  }, WAIT);
const closed = () =>
  vi.waitFor(() => {
    expect(dialogs()).toBe(0);
  }, WAIT);
const idle = () =>
  vi.waitFor(() => {
    expect(Dungeon.hero.ready).toBe(true);
  }, WAIT);
/** 当前窗口里某个名字的按钮。 */
const button = (name: string): HTMLElement => {
  const found = [...document.querySelectorAll<HTMLElement>('dialog[open] button')].find(
    (one) => (one.getAttribute('aria-label') ?? one.textContent) === name,
  );
  if (found === undefined) {
    throw new Error(`窗口里没有“${name}”`);
  }
  return found;
};

// CDP 的坐标按最外层页面算，测试页面在它的一个框里。
function outside(x: number, y: number): { x: number; y: number } {
  const frame = window.frameElement?.getBoundingClientRect();
  const scale = frame === undefined ? 1 : frame.width / window.innerWidth;
  return { x: (frame?.left ?? 0) + x * scale, y: (frame?.top ?? 0) + y * scale };
}

interface Point {
  readonly x: number;
  readonly y: number;
}

const middle = (element: HTMLElement): Point => {
  const rect = element.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
};

async function touches(type: 'touchStart' | 'touchMove' | 'touchEnd', points: readonly Point[]) {
  await cdp().send('Input.dispatchTouchEvent', {
    type,
    touchPoints: points.map((point, id) => ({ ...outside(point.x, point.y), id })),
  });
}
/**
 * 按住 held 毫秒再松开。轻点时不等待：机器忙时等出来的时间可能超过长按的时长。
 */
async function tap(point: Point, held = 0) {
  await touches('touchStart', [point]);
  if (held > 0) {
    await wait(held);
  }
  await touches('touchEnd', []);
}
async function mouse(
  type: 'mousePressed' | 'mouseReleased' | 'mouseMoved',
  point: Point,
  which: 'left' | 'right' = 'left',
) {
  await cdp().send('Input.dispatchMouseEvent', {
    type,
    ...outside(point.x, point.y),
    button: which,
    buttons: type === 'mouseReleased' ? 0 : which === 'left' ? 1 : 2,
    clickCount: 1,
  });
}
async function clickAt(point: Point, held = 0, which: 'left' | 'right' = 'left') {
  await mouse('mouseMoved', point, which);
  await mouse('mousePressed', point, which);
  if (held > 0) {
    await wait(held);
  }
  await mouse('mouseReleased', point, which);
}
/** 按下、分几步移过去、抬起。 */
async function drag(kind: 'touch' | 'mouse', from: Point, by: Point) {
  const steps = [1, 2, 3, 4].map((n) => ({
    x: from.x + (by.x * n) / 4,
    y: from.y + (by.y * n) / 4,
  }));
  if (kind === 'touch') {
    await touches('touchStart', [from]);
    for (const step of steps) {
      await wait(30);
      await touches('touchMove', [step]);
    }
    await wait(30);
    await touches('touchEnd', []);
  } else {
    await mouse('mouseMoved', from);
    await mouse('mousePressed', from);
    for (const step of steps) {
      await wait(30);
      await mouse('mouseMoved', step);
    }
    await mouse('mouseReleased', steps.at(-1) ?? from);
  }
}

const cellAt = (x: number, y: number): number => x + y * LevelGrid.WIDTH;
/** 房间从第 1 格到这一格，英雄从靠一角的地方起步，走到对角有二十几步。 */
const LAST = 30;
const START = cellAt(6, 6);

/** 把这一层改成空房间：四周是墙，里面只有地板，没有告示牌、陷阱、门、高草、物品和怪物。 */
function emptyRoom(): void {
  const { level, hero } = Dungeon;
  for (let cell = 0; cell < level.map.length; cell += 1) {
    const x = cell % LevelGrid.WIDTH;
    const y = Math.floor(cell / LevelGrid.WIDTH);
    const inside = x >= 1 && x <= LAST && y >= 1 && y <= LAST;
    level.set(cell, inside ? Terrain.EMPTY : Terrain.WALL);
  }
  level.entrance = cellAt(0, 0);
  level.exit = cellAt(0, 0);
  level.heaps.clear();
  level.plants.clear();
  level.blobs.clear();
  level.visited.fill(true);
  level.mapped.fill(true);
  hero.pos = START;
  hero.sprite.place(START);
  removeMobs();
  Dungeon.observe();
}

/** 怪物走过来会打断英雄，挡住要走的格子；过一阵还会刷出新的。 */
function removeMobs(): void {
  for (const mob of Dungeon.level.mobs) {
    Dungeon.level.mobs.delete(mob);
    Actor.remove(mob);
  }
}

/** 每个用例开头：没有窗口，整个网页没被放大，英雄闲着。上一个用例留下的问题在这里报出来。 */
async function fresh(): Promise<void> {
  expect(dialogs(), '前提：没有开着的窗口').toBe(0);
  expect(window.visualViewport?.scale, '前提：页面没被放大').toBe(1);
  expect(window.top?.visualViewport?.scale, '前提：页面没被放大').toBe(1);
  await idle();
  removeMobs();
}

/** 等画面重新跟着英雄、停在他身上：差不到半格。 */
const followed = () =>
  vi.waitFor(() => {
    const camera = Camera.orMain(null);
    const target = present(camera.target, '镜头跟着的英雄');
    const dx = camera.scroll.x + camera.width / 2 - (target.x + target.width / 2);
    const dy = camera.scroll.y + camera.height / 2 - (target.y + target.height / 2);
    expect(Math.hypot(dx, dy)).toBeLessThan(8);
  }, WAIT);

/** 地图中间。镜头跟着英雄时他在这里。 */
const centre = (): Point => ({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
/** 窗口外面的一处。窄屏上窗口和屏幕一样宽，要取在它上边以上。 */
const corner: Point = { x: 6, y: 120 };
const zoom = () => Camera.orMain(null).zoom;
const scroll = () => {
  const camera = Camera.orMain(null);
  return `${camera.scroll.x},${camera.scroll.y}`;
};

/** 英雄旁边一个走得过去的空格，连同它在屏幕上的位置。 */
function neighbour(): { cell: number; point: Point } {
  const { pos } = Dungeon.hero;
  for (const [dx, dy] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ] as const) {
    const cell = pos + dx + dy * LevelGrid.WIDTH;
    if (at(LevelGrid.passable, cell)) {
      // 一格在屏幕上的边长。窗口的密度是一。
      const size = zoom() * 16;
      return { cell, point: { x: centre().x + dx * size, y: centre().y + dy * size } };
    }
  }
  throw new Error('英雄旁边没有空格。');
}

/** 让英雄开始走远路：离他最远的走得到的一格。 */
function walkFar(): number {
  const seen = new Set([Dungeon.hero.pos]);
  const open = (cell: number) => at(LevelGrid.passable, cell) && !seen.has(cell);
  let edge = [Dungeon.hero.pos];
  let far = Dungeon.hero.pos;
  while (edge.length > 0) {
    far = edge.at(-1) ?? far;
    const next = edge
      .flatMap((cell) => [-1, 1, -LevelGrid.WIDTH, LevelGrid.WIDTH].map((step) => cell + step))
      .filter(open);
    edge = [...new Set(next)];
    for (const cell of edge) {
      seen.add(cell);
    }
  }
  GameInput.tapCell(far);
  expect(Dungeon.hero.ready, '前提：英雄在走').toBe(false);
  return far;
}

/** 走远路时做 act，英雄停在半路。 */
async function stops(act: () => Promise<unknown>) {
  await idle();
  Dungeon.hero.lastAction = null;
  const target = walkFar();
  await act();
  await idle();
  expect(Dungeon.hero.pos, '没走到终点').not.toBe(target);
  expect(Dungeon.hero.curAction).toBeNull();
  // 被游戏打断时才记下没做完的事。
  expect(Dungeon.hero.lastAction).toBeNull();
  await followed();
}

/** 打开菜单里的设置，按放大。 */
async function zoomIn(
  open: () => Promise<unknown>,
  press: (element: HTMLElement) => Promise<unknown>,
) {
  await open();
  await opened();
  await press(button(t('WndGame.settings')));
  await vi.waitFor(() => button(t('WndSettings.zoomIn')), WAIT);
  // 前一个用例可能已经放大过。
  await press(button(t('WndSettings.defaultZoom')));
  const before = zoom();
  await press(button(t('WndSettings.zoomIn')));
  await vi.waitFor(() => {
    expect(zoom()).toBeGreaterThan(before);
  }, WAIT);
  await press(button(t('WndSettings.defaultZoom')));
  await userEvent.keyboard('{Escape}');
  await closed();
}

/** 让焦点离开按钮，按键交给游戏。 */
function blur(): void {
  if (document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }
}

const enter = async (element: HTMLElement) => {
  element.focus();
  await userEvent.keyboard('{Enter}');
};
const menuButton = () => get('.pd-menu');
const tool = (name: string) => get(`.pd-toolbar button[aria-label="${name}"]`);
const bagButton = () => tool(hud('Toolbar.inventory'));

async function walks(act: (point: Point) => Promise<unknown>) {
  await idle();
  const { cell, point } = neighbour();
  await act(point);
  await vi.waitFor(() => {
    expect(Dungeon.hero.pos).toBe(cell);
  }, WAIT);
}

async function pans(kind: 'touch' | 'mouse') {
  await idle();
  const before = scroll();
  const pos = Dungeon.hero.pos;
  await drag(kind, centre(), { x: -90, y: -60 });
  await vi.waitFor(() => {
    expect(scroll()).not.toBe(before);
  }, WAIT);
  expect(Dungeon.hero.pos).toBe(pos);
  // 走一步画面就跟回来，后面的用例按英雄在中间算。
  GameInput.tapCell(neighbour().cell);
  await idle();
  await followed();
}

/** 做完以后打开的窗口里有 shown 找的东西。 */
async function opens(act: () => Promise<unknown>, shown: () => void) {
  await idle();
  await act();
  await opened();
  await vi.waitFor(shown, WAIT);
  await userEvent.keyboard('{Escape}');
  await closed();
}

const has = (text: () => string) => () => {
  expect(get('dialog[open]').textContent).toContain(text());
};
const catalogueTitle = has(() => t('WndCatalogus.title'));
const menuText = has(() => t('WndGame.mainMenu'));
const bagTitle = () => {
  get('dialog[open] .pd-bag');
};

/** 等窗口的位置不再变。 */
async function steady(): Promise<void> {
  let last = '';
  await vi.waitFor(
    () => {
      const now = JSON.stringify(get('dialog[open] > *').getBoundingClientRect());
      const before = last;
      last = now;
      expect(now).toBe(before);
    },
    { timeout: WAIT.timeout, interval: 100 },
  );
}

async function closes(act: () => Promise<unknown>) {
  await idle();
  await userEvent.click(menuButton());
  await opened();
  await steady();
  await act();
  await closed();
}

const CASES: Readonly<Record<string, () => Promise<void>>> = {
  'touch-walk': () => walks((point) => tap(point)),
  'touch-pan': () => pans('touch'),
  'touch-zoom': async () => {
    await idle();
    const before = zoom();
    const { x, y } = centre();
    const spread = (d: number) => [
      { x: x - d, y },
      { x: x + d, y },
    ];
    await touches('touchStart', spread(30));
    for (const d of [50, 80, 110]) {
      await wait(30);
      await touches('touchMove', spread(d));
    }
    await touches('touchEnd', []);
    await vi.waitFor(() => {
      expect(zoom()).toBeGreaterThan(before);
    }, WAIT);
    Camera.orMain(null).setZoom(before);
  },
  'touch-hold': () => opens(() => tap(middle(bagButton()), 1300), catalogueTitle),
  'touch-stop': () => stops(() => tap(centre())),
  'touch-close': () => closes(() => tap(corner)),
  'touch-menu': () => opens(() => tap(middle(menuButton())), menuText),
  'touch-bag': () => opens(() => tap(middle(bagButton())), bagTitle),
  'mouse-walk': () => walks((point) => clickAt(point)),
  'mouse-pan': () => pans('mouse'),
  'mouse-zoom': () =>
    zoomIn(
      () => clickAt(middle(menuButton())),
      (element) => userEvent.click(element),
    ),
  'mouse-hold': async () => {
    await opens(() => clickAt(middle(bagButton()), 1300), catalogueTitle);
    await opens(() => clickAt(middle(bagButton()), 0, 'right'), catalogueTitle);
  },
  'mouse-stop': () => stops(() => clickAt(centre())),
  'mouse-close': () => closes(() => clickAt(corner)),
  'mouse-menu': () => opens(() => clickAt(middle(menuButton())), menuText),
  'mouse-bag': () => opens(() => clickAt(middle(bagButton())), bagTitle),
  'key-walk': async () => {
    await idle();
    const pos = Dungeon.hero.pos;
    blur();
    await userEvent.keyboard('{ArrowUp}{ArrowDown}{ArrowLeft}{ArrowRight}wasd8624');
    await wait(500);
    expect(Dungeon.hero.pos).toBe(pos);
  },
  'key-zoom': () =>
    zoomIn(async () => {
      blur();
      await userEvent.keyboard('{Escape}');
    }, enter),
  'key-hold': () =>
    opens(async () => {
      bagButton().focus();
      await userEvent.keyboard('{Shift>}{Enter}{/Shift}');
    }, catalogueTitle),
  'key-stop': () => stops(() => userEvent.keyboard('{Escape}')),
  'key-close': () => closes(() => userEvent.keyboard('{Escape}')),
  'key-menu': () =>
    opens(async () => {
      blur();
      await userEvent.keyboard('{Escape}');
    }, menuText),
  'key-bag': async () => {
    await idle();
    await userEvent.keyboard('{ContextMenu}');
    await opened();
    await steady();
    await userEvent.keyboard('{ContextMenu}');
    await closed();
  },
  'key-focus': async () => {
    await idle();
    tool(hud('Toolbar.wait')).focus();
    const first = document.activeElement;
    await userEvent.keyboard('{Tab}');
    expect(document.activeElement).not.toBe(first);
    await userEvent.keyboard('{Shift>}{Tab}{/Shift}');
    expect(document.activeElement).toBe(first);
    // 英雄窗口有两个标签页。
    get('.pd-avatar').focus();
    await userEvent.keyboard(' ');
    await opened();
    const selected = () => get('dialog[open] [role="tab"][aria-selected="true"]').textContent;
    get('dialog[open] [role="tab"][aria-selected="true"]').focus();
    const stats = selected();
    for (const key of ['{ArrowRight}', '{ArrowLeft}', '{End}', '{Home}']) {
      const before = selected();
      await userEvent.keyboard(key);
      await vi.waitFor(() => {
        expect(selected()).not.toBe(before);
      }, WAIT);
    }
    expect(selected()).toBe(stats);
    await userEvent.keyboard('{Escape}');
    await closed();
  },
};

beforeAll(async () => {
  localStorage.clear();
  await setViewport({ width: 390, height: 844, density: 1 });
  const root = document.createElement('div');
  root.id = 'app';
  document.body.append(root);
  await import('../main');
  const click = async (selector: string) => {
    await vi.waitFor(() => get(selector), WAIT);
    await userEvent.click(get(selector));
  };
  await click('.pd-dashboard-item');
  await click('.pd-start-actions button');
  await vi.waitFor(() => get('dialog[open] .pd-story'), WAIT);
  await userEvent.keyboard('{Escape}');
  await vi.waitFor(() => {
    get('.pd-hud');
    expect(document.querySelector('.pd-interlevel')).toBeNull();
  }, WAIT);
  // 第一层还有一段本章的故事，可能晚一点才出现。
  await opened();
  await userEvent.keyboard('{Escape}');
  await closed();
  await idle();
  emptyRoom();
  await followed();
}, 180_000);

afterAll(() => {
  localStorage.clear();
});

test('表里的每一行都有用例', () => {
  const sorted = (ids: readonly string[]) => ids.toSorted((a, b) => a.localeCompare(b));
  expect(sorted(Object.keys(CASES))).toEqual(sorted(stored.operations));
});

test.each(stored.operations)(
  '%s',
  async (id) => {
    await fresh();
    await CASES[id]?.();
  },
  60_000,
);
