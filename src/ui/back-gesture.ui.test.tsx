// 安卓的返回手势等同于 Esc。新写的。
//
// 测试里发不出安卓的返回手势，触发不了浏览器自己的 CloseWatcher，这里换成一个照 Chrome 做法写的：每个打开的对话框也占一个，浏览器认
// closedby="none" 时它什么都不做，不认时它会关掉对话框。返回只交给最后一组，组里从新到旧每个都触发。
// 分组默认按每个另起一组，grouped 为真时全部并进一组。

import { processInput } from '@platform/input-queue';
import { listenToKeys } from '@platform/browser-input';
import { type Key, Keys } from '@platform/Keys';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { appSettings } from './app-settings';
import { listenToBackGesture } from './back-gesture';
import { AboutScene } from './pages/AboutScene';
import { AmuletScene } from './pages/AmuletScene';
import { BadgesScene } from './pages/BadgesScene';
import { DungeonPage } from './pages/DungeonPage';
import { InterlevelScene } from './pages/InterlevelScene';
import { IntroScene } from './pages/IntroScene';
import { RankingsScene } from './pages/RankingsScene';
import { StartScene } from './pages/StartScene';
import { SurfaceScene } from './pages/SurfaceScene';
import { TitleScene } from './pages/TitleScene';
import { onCleanUp, press, setUp, settle, show, showHud, startGame } from './testing/env';

// 画布上画什么这里查不了。
vi.mock('./pages/torch-canvas', () => ({ startTorches: () => () => {} }));
vi.mock('./pages/surface-canvas', () => ({ startSurface: () => ({ stop() {} }) }));
vi.mock('./game-view', () => ({ startGame: () => () => {} }));

/** 从旧到新。对话框的那一项是对话框自己，它关掉以后不再算。 */
let watchers: (FakeCloseWatcher | HTMLDialogElement)[] = [];
let grouped = false;

const dialogPrototype = HTMLDialogElement.prototype;
const ownClosedBy = Object.getOwnPropertyDescriptor(dialogPrototype, 'closedBy');

/** 让浏览器认或不认 closedby。 */
function supportClosedBy(supported: boolean): void {
  Reflect.deleteProperty(dialogPrototype, 'closedBy');
  if (supported) {
    Object.defineProperty(dialogPrototype, 'closedBy', { value: 'none', configurable: true });
  }
}

class FakeCloseWatcher extends EventTarget {
  constructor() {
    super();
    watchers.push(this);
  }
  destroy(): void {
    watchers = watchers.filter((one) => one !== this);
  }
}

/** 浏览器收到一次返回。返回假表示网页没有接，浏览器会离开网页。 */
function goBack(): boolean {
  watchers = watchers.filter((one) => one instanceof FakeCloseWatcher || one.open);
  if (!watchers.some((one) => one instanceof FakeCloseWatcher)) {
    return false;
  }
  // 处理途中新建的不算在这一次里，所以先复制一份。
  for (const one of (grouped ? [...watchers] : watchers.slice(-1)).toReversed()) {
    if (one instanceof FakeCloseWatcher) {
      one.destroy();
      one.dispatchEvent(new Event('close'));
    } else if (!('closedBy' in dialogPrototype)) {
      one.close();
    }
  }
  return true;
}

async function back(): Promise<boolean> {
  const handled = goBack();
  await settle();
  processInput();
  await settle();
  return handled;
}

/** 电脑上按 Esc：网页没有取消 keydown 时，浏览器接着把它当成一次返回。 */
async function escapeKey(): Promise<void> {
  const event = new KeyboardEvent('keydown', { key: 'Escape', cancelable: true });
  window.dispatchEvent(event);
  if (!event.defaultPrevented) {
    goBack();
  }
  await settle();
  processInput();
  await settle();
}

const none = () => {};
// 页面只把图片交给画布。
// oxlint-disable-next-line typescript/consistent-type-assertions, typescript/no-unsafe-type-assertion
const images = {} as Parameters<typeof TitleScene>[0]['images'];
const dialogs = () => document.querySelectorAll('dialog').length;

function listen(): void {
  vi.stubGlobal('CloseWatcher', FakeCloseWatcher);
  onCleanUp(listenToBackGesture(window));
}

beforeEach(async () => {
  watchers = [];
  grouped = false;
  supportClosedBy(true);
  // oxlint-disable-next-line typescript/unbound-method -- 下面用 call 调用
  const { showModal } = HTMLDialogElement.prototype;
  vi.spyOn(HTMLDialogElement.prototype, 'showModal').mockImplementation(function (
    this: HTMLDialogElement,
  ) {
    watchers.push(this);
    showModal.call(this);
  });
  await setUp({ width: 320, height: 568, density: 2 }, 'en');
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  Reflect.deleteProperty(dialogPrototype, 'closedBy');
  if (ownClosedBy !== undefined) {
    Object.defineProperty(dialogPrototype, 'closedBy', ownClosedBy);
  }
});

async function click(selector: string): Promise<void> {
  const button = document.querySelector<HTMLElement>(selector);
  if (button === null) {
    throw new Error(`页面上没有 ${selector}`);
  }
  press(button);
  await settle();
}

test('没开窗口的标题页不接返回；开了窗口时返回只关窗口', async () => {
  listen();
  show(() => <TitleScene images={images} onOpen={none} />);
  await settle();
  expect(await back()).toBe(false);
  await click('.pd-prefs');
  expect(dialogs()).toBe(1);
  expect(await back()).toBe(true);
  expect(dialogs()).toBe(0);
  expect(await back()).toBe(false);
});

test('关于页：一次返回关一层窗口，关完以后回标题页，中间不用碰页面', async () => {
  vi.stubGlobal('fetch', () => new Promise(() => {}));
  listen();
  const onBack = vi.fn<() => void>();
  show(() => <AboutScene onBack={onBack} />);
  await settle();
  await click('.pd-about-licenses');
  await click('.pd-licenses .pd-button');
  expect(dialogs()).toBe(2);
  await back();
  expect(dialogs()).toBe(1);
  await back();
  expect(dialogs()).toBe(0);
  expect(onBack).not.toHaveBeenCalled();
  await back();
  expect(onBack).toHaveBeenCalledOnce();
});

test.each([
  ['排行榜页', (onBack: () => void) => <RankingsScene onBack={onBack} />],
  ['徽章页', (onBack: () => void) => <BadgesScene onBack={onBack} />],
  [
    '选职业页',
    (onBack: () => void) => (
      <StartScene
        settings={appSettings}
        error={null}
        onLaunch={none}
        onIntro={none}
        onBack={onBack}
      />
    ),
  ],
  ['介绍页', (onDone: () => void) => <IntroScene onDone={onDone} />],
  ['护身符页', (onStay: () => void) => <AmuletScene noText onExit={none} onStay={onStay} />],
])('%s：返回做的事和按 Esc 一样', async (_name, page) => {
  startGame();
  await setUp({ width: 320, height: 568, density: 2 }, 'en');
  listen();
  const act = vi.fn<() => void>();
  show(() => page(act));
  await settle();
  expect(await back()).toBe(true);
  expect(act).toHaveBeenCalledOnce();
});

test('电脑上按一次 Esc 只算一次', async () => {
  listen();
  const onBack = vi.fn<() => void>();
  show(() => <AboutScene onBack={onBack} />);
  await settle();
  await escapeKey();
  expect(onBack).toHaveBeenCalledOnce();
});

test('结局页按返回什么也不发生，也不离开网页', async () => {
  listen();
  const onGameOver = vi.fn<() => void>();
  show(() => (
    <SurfaceScene
      heroClass="WARRIOR"
      night={false}
      badge={null}
      images={images}
      onGameOver={onGameOver}
      onError={none}
    />
  ));
  await settle();
  expect(await back()).toBe(true);
  expect(await back()).toBe(true);
  expect(onGameOver).not.toHaveBeenCalled();
});

test('换层过场按返回什么也不发生，也不离开网页', async () => {
  listen();
  const onDone = vi.fn<() => void>();
  show(() => (
    <InterlevelScene
      mode="descend"
      run={none}
      fadesMusic={() => false}
      onDone={onDone}
      onError={none}
    />
  ));
  await settle();
  expect(await back()).toBe(true);
  expect(await back()).toBe(true);
  expect(dialogs()).toBe(1);
});

test('地牢页接返回', async () => {
  listen();
  show(() => (
    <DungeonPage
      launch={{ kind: 'continue', heroClass: 'WARRIOR' }}
      images={images}
      settings={appSettings}
      onExit={none}
      onError={none}
    />
  ));
  await settle();
  expect(await back()).toBe(true);
});

async function dungeon() {
  const game = startGame();
  await setUp({ width: 320, height: 568, density: 2 }, 'en');
  // 和地牢页一样：画布、键盘和没有窗口时的按键。
  const canvas = document.createElement('canvas');
  canvas.className = 'game-canvas';
  document.body.append(canvas);
  const keys = {
    onSignal: (key: Key) => {
      game.session.key(key);
    },
  };
  Keys.event.add(keys);
  const stopKeys = listenToKeys(window, (key) => game.session.keyNow(key));
  onCleanUp(() => {
    stopKeys();
    Keys.event.remove(keys);
    game.session.reset();
    canvas.remove();
  });
  listen();
  showHud(game.hud, { windows: game.session.stack });
  await settle();
  return game;
}

test('地牢里：有正在查看时返回先结束它，再按打开菜单，再按关掉菜单', async () => {
  const { session } = await dungeon();
  session.examine();
  await back();
  expect(dialogs()).toBe(0);
  await back();
  expect(dialogs()).toBe(1);
  await back();
  expect(dialogs()).toBe(0);
  await back();
  expect(dialogs()).toBe(1);
});

test('不许关的窗口按几次返回都不关，也不离开网页', async () => {
  const { session } = await dungeon();
  session.stack.open({ label: '不许关', closable: false, content: () => <p /> });
  await settle();
  expect(await back()).toBe(true);
  expect(await back()).toBe(true);
  expect(dialogs()).toBe(1);
});

test('对话框和网页的 CloseWatcher 分在一组时，不许关的窗口也不关', async () => {
  grouped = true;
  const { session } = await dungeon();
  session.stack.open({ label: '不许关', closable: false, content: () => <p /> });
  await settle();
  expect(await back()).toBe(true);
  expect(await back()).toBe(true);
  expect(document.querySelector('dialog')?.open).toBe(true);
});

test('浏览器不认 closedby 时不建 CloseWatcher', async () => {
  supportClosedBy(false);
  grouped = true;
  const { session } = await dungeon();
  session.stack.open({ label: '不许关', closable: false, content: () => <p /> });
  await settle();
  expect(watchers.filter((one) => one instanceof FakeCloseWatcher)).toEqual([]);
});

test('关掉后要接着处理的窗口照常接着处理', async () => {
  const { session } = await dungeon();
  const next = () => {
    session.stack.open({ label: '接着开的', content: () => <p /> });
  };
  session.stack.open({ label: '先开的', content: () => <p />, onDismiss: next });
  await settle();
  await back();
  expect(document.querySelector('dialog')?.getAttribute('aria-label')).toBe('接着开的');
  await back();
  expect(dialogs()).toBe(0);
});

test('浏览器没有 CloseWatcher 时什么也不做', () => {
  vi.stubGlobal('CloseWatcher', undefined);
  Reflect.deleteProperty(window, 'CloseWatcher');
  expect(() => {
    listenToBackGesture(window)();
  }).not.toThrow();
});
