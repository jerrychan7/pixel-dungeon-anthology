import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { Game } from './Game';
import { advanceHidden, pauseRunningGames, runGame } from './game-host';
import { processInput, queueKey } from './input-queue';
import { Key, Keys } from './Keys';

// 测试在 Node 里跑，没有浏览器，这里只做出用到的那几样。
type ObserverCallback = (entries: readonly Partial<ResizeObserverEntry>[]) => void;

let frames: Map<number, () => void>;
let resized: ObserverCallback;
let observeCalls: unknown[][];
let disconnected: boolean;
let page: EventTarget & { visibilityState: string };
let log: string[];
let canvas: HTMLCanvasElement;
let onUpdate: () => void;
let supportsDeviceBox: boolean;

beforeEach(() => {
  frames = new Map();
  observeCalls = [];
  disconnected = false;
  supportsDeviceBox = true;
  log = [];
  onUpdate = () => {};
  page = Object.assign(new EventTarget(), { visibilityState: 'visible' });
  let nextId = 0;
  vi.stubGlobal('document', page);
  vi.stubGlobal('window', { devicePixelRatio: 2 });
  vi.stubGlobal('requestAnimationFrame', (callback: () => void) => {
    nextId += 1;
    frames.set(nextId, callback);
    return nextId;
  });
  vi.stubGlobal('cancelAnimationFrame', (id: number) => {
    frames.delete(id);
  });
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(callback: ObserverCallback) {
        resized = callback;
      }
      observe(...args: unknown[]): void {
        observeCalls.push(args);
        if (args.length > 1 && !supportsDeviceBox) {
          throw new TypeError('不认识的 box');
        }
      }
      disconnect(): void {
        disconnected = true;
      }
    },
  );
  const fake: Partial<HTMLCanvasElement> = { width: 300, height: 150 };
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- runGame 只读写画布的宽高
  canvas = fake as HTMLCanvasElement;
  Game.width = 0;
  Game.height = 0;
  Game.density = 1;
});

afterEach(() => {
  vi.unstubAllGlobals();
});

function start(onError?: (error: unknown) => void, made?: (game: Game) => void): () => void {
  const game = new Game({
    switchRequestedScene: () => {},
    update: () => {
      log.push('update');
      onUpdate();
    },
    draw: () => {
      log.push('draw');
    },
    pause: () => {
      log.push('pause');
    },
  });
  const resume = game.onResume.bind(game);
  vi.spyOn(game, 'onResume').mockImplementation(() => {
    log.push('resume');
    resume();
  });
  made?.(game);
  return runGame(game, canvas, onError);
}

function runFrame(): void {
  expect(frames.size).toBe(1);
  const callbacks = [...frames.values()];
  frames.clear();
  for (const callback of callbacks) {
    callback();
  }
}

// 密度是 2。页面像素默认正好是屏幕像素的一半。
function giveSize(
  inlineSize: number,
  blockSize: number,
  width = inlineSize / 2,
  height = blockSize / 2,
): void {
  const contentRect: Partial<DOMRectReadOnly> = { width, height };
  resized([
    {
      devicePixelContentBoxSize: [{ inlineSize, blockSize }],
      // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- 只用到宽高
      contentRect: contentRect as DOMRectReadOnly,
    },
  ]);
}

function setVisibility(state: 'visible' | 'hidden'): void {
  page.visibilityState = state;
  page.dispatchEvent(new Event('visibilitychange'));
}

test('尺寸变了以后，到下一帧开头才改画布和 Game 的尺寸', () => {
  start();
  expect(observeCalls).toEqual([[canvas, { box: 'device-pixel-content-box' }]]);
  runFrame();
  expect(log).toEqual([]);
  giveSize(801, 601);
  expect([canvas.width, canvas.height, Game.width]).toEqual([300, 150, 0]);
  runFrame();
  expect([canvas.width, canvas.height]).toEqual([801, 601]);
  expect([Game.width, Game.height, Game.density]).toEqual([801, 601, 2]);
  expect(log).toEqual(['update', 'draw']);
});

test('Game 里留着上一次运行的尺寸时，也要等到这块画布的尺寸来了才画', () => {
  Game.width = 640;
  Game.height = 480;
  start();
  runFrame();
  expect(log).toEqual([]);
  giveSize(30, 40);
  runFrame();
  expect(log).toEqual(['update', 'draw']);
  expect([Game.width, Game.height]).toEqual([30, 40]);
});

test('准确值和页面像素乘密度差不到一个像素时，用准确值', () => {
  start();
  // 乘出来是 801 和 599，四舍五入都不会得到 800 和 600。
  giveSize(800, 600, 400.5, 299.5);
  runFrame();
  expect([canvas.width, canvas.height]).toEqual([800, 600]);
});

test.each([
  { name: '宽', exact: [100, 80], css: [100, 40] },
  { name: '高', exact: [200, 40], css: [100, 40] },
  { name: '宽和高', exact: [100, 40], css: [100, 40] },
])('准确值的$name没有乘密度时不用它', ({ exact, css }) => {
  start();
  const [inline = 0, block = 0] = exact;
  giveSize(inline, block, css[0], css[1]);
  runFrame();
  expect([canvas.width, canvas.height]).toEqual([200, 80]);
});

test('只有密度变了、浏览器还没有通知新尺寸时，按新的密度算', () => {
  start();
  giveSize(10, 20);
  runFrame();
  vi.stubGlobal('window', { devicePixelRatio: 3 });
  runFrame();
  expect([canvas.width, canvas.height]).toEqual([15, 30]);
  expect([Game.width, Game.height, Game.density]).toEqual([15, 30, 3]);
});

test('只有宽或者只有高变了，也重设画布', () => {
  start();
  giveSize(10, 20);
  runFrame();
  giveSize(11, 20);
  runFrame();
  expect([canvas.width, canvas.height, Game.width]).toEqual([11, 20, 11]);
  giveSize(11, 21);
  runFrame();
  expect([canvas.width, canvas.height, Game.height]).toEqual([11, 21, 21]);
});

test('尺寸没变时不重设画布，否则每帧都会清空它', () => {
  start();
  giveSize(10, 20);
  runFrame();
  canvas.width = 77;
  runFrame();
  expect(canvas.width).toBe(77);
});

test('浏览器不给准确的屏幕像素时，用页面像素乘密度', () => {
  supportsDeviceBox = false;
  start();
  expect(observeCalls.at(-1)).toEqual([canvas]);
  const contentRect: Partial<DOMRectReadOnly> = { width: 100.3, height: 50.2 };
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- 只用到宽高
  resized([{ contentRect: contentRect as DOMRectReadOnly }]);
  runFrame();
  expect([canvas.width, canvas.height]).toEqual([201, 100]);
  // 密度变了，浏览器没有通知尺寸，也要重算。
  vi.stubGlobal('window', { devicePixelRatio: 1 });
  runFrame();
  expect([canvas.width, canvas.height]).toEqual([100, 50]);
  expect([Game.width, Game.height, Game.density]).toEqual([100, 50, 1]);
});

test('切到后台时暂停并停止画，回来时恢复并接着画', () => {
  start();
  giveSize(1, 1);
  runFrame();
  log = [];
  setVisibility('hidden');
  expect(log).toEqual(['pause']);
  expect(frames.size).toBe(0);
  setVisibility('visible');
  expect(log).toEqual(['pause', 'resume']);
  runFrame();
  expect(log).toEqual(['pause', 'resume', 'update', 'draw']);
  setVisibility('visible');
  expect(frames.size).toBe(1);
});

test('开始时页面就在后台，等到看得见才画', () => {
  page.visibilityState = 'hidden';
  start();
  expect(frames.size).toBe(0);
  setVisibility('visible');
  expect(frames.size).toBe(1);
});

test('停止以后不再画，也不再听通知', () => {
  const stop = start();
  stop();
  expect(frames.size).toBe(0);
  expect(disconnected).toBe(true);
  setVisibility('hidden');
  setVisibility('visible');
  expect(log).toEqual([]);
  expect(frames.size).toBe(0);
});

test('在一帧里调用停止，后面不再画', () => {
  const stop = start();
  giveSize(1, 1);
  onUpdate = stop;
  runFrame();
  expect(frames.size).toBe(0);
});

test('一帧里抛了错就停下，告诉调用方，错误照常抛出', () => {
  const onError = vi.fn<(error: unknown) => void>();
  start(onError);
  giveSize(1, 1);
  const broken = new Error('坏的');
  onUpdate = () => {
    throw broken;
  };
  expect(() => {
    runFrame();
  }).toThrow('坏的');
  expect(onError).toHaveBeenCalledExactlyOnceWith(broken);
  expect(frames.size).toBe(0);
  expect(disconnected).toBe(true);
  setVisibility('visible');
  expect(frames.size).toBe(0);
});

test('页面转到后台和回来时丢掉还没处理的按键', () => {
  const seen: string[] = [];
  Keys.event.replace({
    onSignal({ code }) {
      seen.push(code);
    },
  });
  const stop = start();
  queueKey(new Key(Keys.BACK, true));
  setVisibility('hidden');
  processInput();
  queueKey(new Key(Keys.BACK, true));
  setVisibility('visible');
  processInput();
  stop();
  expect(seen).toEqual([]);
});

test('页面要离开时只让还在运行的游戏暂停；停掉的和出错停下的不做', () => {
  let paused = 0;
  let broken = false;
  const run = (): (() => void) =>
    runGame(
      new Game({
        switchRequestedScene: () => {},
        update: () => {
          if (broken) {
            throw new Error('坏了');
          }
        },
        draw: () => {},
        pause: () => {
          paused += 1;
        },
      }),
      canvas,
    );

  const stop = run();
  pauseRunningGames();
  expect(paused).toBe(1);
  stop();
  pauseRunningGames();
  expect(paused).toBe(1);

  run();
  const contentRect: Partial<DOMRectReadOnly> = { width: 10, height: 10 };
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- 只用到宽高
  resized([{ contentRect: contentRect as DOMRectReadOnly }]);
  broken = true;
  expect(runFrame).toThrow('坏了');
  pauseRunningGames();
  expect(paused).toBe(1);
});

test('从来没到过前台的页面也能推进，不画，画布大小直接量；停掉以后不能推进', () => {
  page.visibilityState = 'hidden';
  let game: Game | undefined;
  const stop = start(undefined, (made) => {
    game = made;
  });
  if (game === undefined) {
    throw new Error('没有建出 Game');
  }
  expect(advanceHidden(game, 1 / 60)).toBe(true);
  expect(log).toEqual(['update']);
  expect(Game.elapsed).toBeCloseTo(1 / 60);
  expect([Game.width, Game.height]).toEqual([780, 1688]);
  stop();
  expect(advanceHidden(game, 1 / 60)).toBe(false);
});
