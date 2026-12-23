import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { listenToKeys, listenToPointers } from './browser-input';
import { processInput } from './input-queue';
import { Keys } from './Keys';
import { Touchscreen } from './Touchscreen';

// 画布有 400×300 个像素，在页面上占 200×100，左上角在 (10, 20)。
class FakeCanvas extends EventTarget {
  readonly width = 400;
  readonly height = 300;
  readonly style = { touchAction: '' };
  readonly captured: number[] = [];
  /** 每次添加监听时记下事件名和用来去掉它的信号。 */
  readonly listeners: [string, AbortSignal | undefined][] = [];
  box = { left: 10, top: 20, width: 200, height: 100 };
  /** 不是 null 时，捕获抛出它。 */
  captureError: Error | null = null;

  override addEventListener(
    type: string,
    listener: EventListenerOrEventListenerObject | null,
    options?: AddEventListenerOptions | boolean,
  ): void {
    // 字段在 super() 里还没有初始化，但那时不会添加监听。
    this.listeners.push([type, typeof options === 'object' ? options.signal : undefined]);
    super.addEventListener(type, listener, options);
  }

  getBoundingClientRect(): { left: number; top: number; width: number; height: number } {
    return this.box;
  }

  setPointerCapture(id: number): void {
    if (this.captureError !== null) {
      throw this.captureError;
    }
    this.captured.push(id);
  }
}

function send(target: EventTarget, type: string, fields: object): Event {
  const event = Object.assign(new Event(type, { cancelable: true }), fields);
  target.dispatchEvent(event);
  return event;
}

function pointer(type: string, clientX = 0, clientY = 0, more: object = {}): void {
  // 默认是一根手指：按着时 buttons 是 1，移动时 button 是 -1。
  const down = type === 'pointerdown' || type === 'pointermove';
  send(canvas, type, {
    pointerId: 5,
    pointerType: 'touch',
    clientX,
    clientY,
    button: type === 'pointermove' ? -1 : 0,
    buttons: down ? 1 : 0,
    ctrlKey: false,
    ...more,
  });
}

// 鼠标：button 是这次变化的键，buttons 是现在按着的键（左 1、右 2）。
function mouse(type: string, button: number, buttons: number, more: object = {}): void {
  pointer(type, 60, 70, { pointerType: 'mouse', button, buttons, ...more });
}

function key(type: string, name: string, more: object = {}): boolean {
  return send(keyboard, type, { key: name, isComposing: false, repeat: false, ...more })
    .defaultPrevented;
}

let canvas = new FakeCanvas();
let keyboard = new EventTarget();
let stops: (() => void)[] = [];
let touches: string[] = [];
let keys: string[] = [];

const MAC = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)';
const WINDOWS = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)';

beforeEach(() => {
  vi.stubGlobal('navigator', { userAgent: MAC });
  canvas = new FakeCanvas();
  keyboard = new EventTarget();
  touches = [];
  keys = [];
  Touchscreen.pointers.clear();
  Touchscreen.event.replace({
    onSignal(touch) {
      const shown = touch ?? Touchscreen.pointers.get(5);
      const kind = touch === null ? '移动' : touch.down ? '按下' : touch.canceled ? '取消' : '抬起';
      touches.push(`${kind} ${shown?.current.x},${shown?.current.y}`);
    },
  });
  Keys.event.replace({
    onSignal({ code, pressed }) {
      keys.push(`${code} ${pressed ? '按下' : '松开'}`);
    },
  });
  stops = [
    // oxlint-disable-next-line eslint-js/no-restricted-syntax, typescript/no-unsafe-type-assertion -- Node 里没有画布，用只有几个成员的假对象代替
    listenToPointers(canvas as unknown as HTMLCanvasElement),
    // oxlint-disable-next-line eslint-js/no-restricted-syntax, typescript/no-unsafe-type-assertion -- Node 里没有 window，它在这里只当事件的来源
    listenToKeys(keyboard as unknown as Window),
  ];
});

afterEach(() => {
  for (const stop of stops) {
    stop();
  }
  processInput();
  vi.unstubAllGlobals();
});

test('指针事件换成触摸，位置换算成画布像素，到处理时才通知', () => {
  pointer('pointerdown', 60, 70);
  pointer('pointermove', 110, 45);
  pointer('pointerup', 210, 120);
  expect(touches).toEqual([]);
  processInput();
  expect(touches).toEqual(['按下 100,150', '移动 200,75', '抬起 200,75']);
});

test('按下时捕获指针，并关掉浏览器自己的拖动手势', () => {
  expect(canvas.style.touchAction).toBe('none');
  pointer('pointerdown', 60, 70);
  expect(canvas.captured).toEqual([5]);
});

test('浏览器取消的触摸带着标记', () => {
  pointer('pointerdown', 60, 70);
  pointer('pointercancel');
  processInput();
  expect(touches).toEqual(['按下 100,150', '取消 100,150']);
});

test('几根手指交错按下、移动、抬起、取消，各算各的', () => {
  const log: string[] = [];
  Touchscreen.event.replace({
    onSignal(touch) {
      const all = [...Touchscreen.pointers].map(([id, t]) => `${id}:${t.current.x},${t.current.y}`);
      const what = touch === null ? '移动' : touch.down ? '按下' : touch.canceled ? '取消' : '抬起';
      log.push(`${what} ${touch?.start.x ?? ''} 剩 ${all.join(' ')}`);
    },
  });
  pointer('pointerdown', 10, 20, { pointerId: 1 });
  pointer('pointerdown', 60, 70, { pointerId: 2 });
  pointer('pointermove', 20, 20, { pointerId: 1 });
  pointer('pointermove', 110, 45, { pointerId: 2 });
  pointer('pointerup', 20, 20, { pointerId: 1 });
  pointer('pointermove', 60, 45, { pointerId: 2 });
  pointer('pointercancel', 0, 0, { pointerId: 2 });
  processInput();
  expect(log).toEqual([
    '按下 0 剩 1:0,0',
    '按下 100 剩 1:0,0 2:100,150',
    '移动  剩 1:20,0 2:100,150',
    '移动  剩 1:20,0 2:200,75',
    '抬起 0 剩 2:200,75',
    '移动  剩 2:100,75',
    '取消 100 剩 ',
  ]);
  expect(canvas.captured).toEqual([1, 2]);
});

test('失去捕获当成取消；正常抬起以后再来的不管', () => {
  pointer('pointerdown', 60, 70);
  pointer('lostpointercapture');
  processInput();
  expect(touches).toEqual(['按下 100,150', '取消 100,150']);

  touches = [];
  pointer('pointerdown', 60, 70);
  pointer('pointerup');
  pointer('lostpointercapture');
  processInput();
  expect(touches).toEqual(['按下 100,150', '抬起 100,150']);
});

test('捕获时指针已经不在了，按下不会丢', () => {
  canvas.captureError = new DOMException('没有这个指针', 'NotFoundError');
  pointer('pointerdown', 60, 70);
  pointer('pointerup');
  processInput();
  expect(touches).toEqual(['按下 100,150', '抬起 100,150']);
});

test('只按鼠标右键不算触摸，也不捕获', () => {
  mouse('pointerdown', 2, 2);
  mouse('pointermove', -1, 2);
  mouse('pointerup', 2, 0);
  processInput();
  expect(touches).toEqual([]);
  expect(canvas.captured).toEqual([]);
});

test('先按右键再按左键，左键算按下；左键先松开就算抬起', () => {
  mouse('pointerdown', 2, 2);
  mouse('pointermove', 0, 3);
  mouse('pointermove', -1, 3);
  mouse('pointermove', 0, 2);
  mouse('pointermove', -1, 2);
  mouse('pointerup', 2, 0);
  processInput();
  expect(touches.map((line) => line.split(' ')[0])).toEqual(['按下', '移动', '移动', '抬起']);
  expect(canvas.captured).toEqual([5]);
});

test('先按左键再按右键，右键松开不影响，左键松开才算抬起', () => {
  mouse('pointerdown', 0, 1);
  mouse('pointermove', 2, 3);
  mouse('pointermove', 2, 1);
  mouse('pointerup', 0, 0);
  processInput();
  expect(touches.map((line) => line.split(' ')[0])).toEqual(['按下', '移动', '移动', '抬起']);
});

test('左键正常点过一次以后，再先右键后左键，仍然算按下', () => {
  mouse('pointerdown', 0, 1);
  mouse('pointerup', 0, 0);
  mouse('pointerdown', 2, 2);
  mouse('pointermove', 0, 3);
  processInput();
  expect(touches.map((line) => line.split(' ')[0])).toEqual(['按下', '抬起', '按下']);
});

test('按着右键时用 Ctrl 加左键，之后松开 Ctrl 再移动，不算按下', () => {
  mouse('pointerdown', 2, 2);
  mouse('pointermove', 0, 3, { ctrlKey: true });
  mouse('pointermove', -1, 3);
  processInput();
  expect(touches).toEqual([]);
});

test('在画布外面按下左键再移进来，不算按下', () => {
  mouse('pointermove', -1, 0);
  mouse('pointermove', -1, 1);
  // 右键在画布上按下，移出去以后才按左键。
  mouse('pointerdown', 2, 2);
  mouse('pointerleave', -1, 2);
  mouse('pointermove', -1, 3);
  processInput();
  expect(touches).toEqual([]);
});

test('按着时收到一个键都没按着的移动，当成取消，不发这次移动', () => {
  pointer('pointerdown', 60, 70);
  pointer('pointermove', 110, 45, { buttons: 0 });
  pointer('pointerup', 110, 45);
  processInput();
  expect(touches).toEqual(['按下 100,150', '取消 100,150']);
});

test('左键松开时别的键还按着，仍然算抬起', () => {
  mouse('pointerdown', 0, 1);
  mouse('pointermove', 2, 3);
  mouse('pointermove', 0, 2);
  processInput();
  expect(touches.map((line) => line.split(' ')[0])).toEqual(['按下', '移动', '移动', '抬起']);
});

test('按下时同一个编号还按着，先放一个取消', () => {
  pointer('pointerdown', 60, 70);
  pointer('pointerdown', 110, 45);
  processInput();
  expect(touches).toEqual(['按下 100,150', '取消 100,150', '按下 200,75']);
});

test.each([
  { left: 10, top: 20, width: 0, height: 100 },
  { left: 10, top: 20, width: 200, height: 0 },
])('画布占 %o 时丢掉按下和移动，抬起照收', (box) => {
  const shown = canvas.box;
  canvas.box = box;
  pointer('pointerdown', 60, 70);
  pointer('pointermove', 110, 45);
  pointer('pointerup', 110, 45);
  processInput();
  expect(touches).toEqual([]);
  expect(canvas.captured).toEqual([]);

  canvas.box = shown;
  pointer('pointerdown', 60, 70);
  canvas.box = box;
  pointer('pointermove', 110, 45);
  pointer('pointerup', 110, 45);
  processInput();
  expect(touches).toEqual(['按下 100,150', '抬起 100,150']);
});

test('不是 macOS 时，Ctrl 加左键就是普通的左键', () => {
  for (const stop of stops.splice(0)) {
    stop();
  }
  vi.stubGlobal('navigator', { userAgent: WINDOWS });
  // oxlint-disable-next-line eslint-js/no-restricted-syntax, typescript/no-unsafe-type-assertion -- 同上
  stops.push(listenToPointers(canvas as unknown as HTMLCanvasElement));
  mouse('pointerdown', 0, 1, { ctrlKey: true });
  processInput();
  expect(touches).toEqual(['按下 100,150']);
});

test('按住 Ctrl 的鼠标左键不算触摸，菜单也不打开；手指不受 Ctrl 影响', () => {
  mouse('pointerdown', 0, 1, { ctrlKey: true });
  mouse('pointermove', -1, 1);
  mouse('pointerup', 0, 0);
  expect(send(canvas, 'contextmenu', {}).defaultPrevented).toBe(true);
  processInput();
  expect(touches).toEqual([]);

  pointer('pointerdown', 60, 70, { ctrlKey: true });
  processInput();
  expect(touches).toEqual(['按下 100,150']);
});

test('Esc 是返回键，菜单键是菜单键，并且不再交给浏览器', () => {
  expect(key('keydown', 'Escape')).toBe(true);
  expect(key('keyup', 'Escape')).toBe(true);
  expect(key('keydown', 'ContextMenu')).toBe(true);
  expect(keys).toEqual([]);
  processInput();
  expect(keys).toEqual(['back 按下', 'back 松开', 'menu 按下']);
});

test('一直按着只算一次', () => {
  key('keydown', 'Escape');
  expect(key('keydown', 'Escape', { repeat: true })).toBe(true);
  processInput();
  expect(keys).toEqual(['back 按下']);
});

test('别的键和输入法正在用的键留给浏览器', () => {
  expect(key('keydown', 'a')).toBe(false);
  expect(key('keydown', 'Escape', { isComposing: true })).toBe(false);
  expect(key('keydown', 'Escape', { keyCode: 229 })).toBe(false);
  processInput();
  expect(keys).toEqual([]);
});

test('页面上别的代码处理过的键不再接收', () => {
  keyboard = new EventTarget();
  keyboard.addEventListener('keydown', (event) => {
    event.preventDefault();
  });
  // oxlint-disable-next-line eslint-js/no-restricted-syntax, typescript/no-unsafe-type-assertion -- 同上
  stops.push(listenToKeys(keyboard as unknown as Window));
  key('keydown', 'Escape');
  processInput();
  expect(keys).toEqual([]);
});

test.each([
  [{ tagName: 'INPUT', type: 'text' }, 0],
  [{ tagName: 'TEXTAREA' }, 0],
  [{ tagName: 'DIV', isContentEditable: true }, 0],
  [{ tagName: 'INPUT', type: 'checkbox' }, 1],
  [{ tagName: 'DIV', isContentEditable: false }, 1],
])('焦点在 %o 上时，按 Esc 收到 %d 次', (element, times) => {
  Object.assign(keyboard, element);
  key('keydown', 'Escape');
  processInput();
  expect(keys).toHaveLength(times);
});

test('停止以后不再接收，还按着的手指当成取消', () => {
  pointer('pointerdown', 60, 70, { pointerId: 1 });
  pointer('pointerdown', 60, 70, { pointerId: 2 });
  pointer('pointerdown', 60, 70, { pointerId: 3 });
  pointer('pointerup', 60, 70, { pointerId: 2 });
  processInput();
  touches = [];
  for (const stop of stops) {
    stop();
  }
  processInput();
  expect(touches).toEqual(['取消 100,150', '取消 100,150']);
  // lostpointercapture 和 pointerleave 去没去掉，从行为上看不出来，看添加时给的信号。
  const types = ['contextmenu', 'lostpointercapture', 'pointerleave'];
  for (const type of types) {
    const signals = canvas.listeners.filter(([name]) => name === type).map(([, s]) => s?.aborted);
    expect([type, signals]).toEqual([type, [true]]);
  }
  expect(send(canvas, 'contextmenu', {}).defaultPrevented).toBe(false);
  expect(Touchscreen.pointers.size).toBe(0);

  touches = [];
  for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel']) {
    pointer(type, 60, 70);
  }
  key('keydown', 'Escape');
  key('keyup', 'Escape');
  processInput();
  expect(touches).toEqual([]);
  expect(keys).toEqual([]);
  expect(Touchscreen.pointers.size).toBe(0);
});

test('当场处理掉的按键不进队列', () => {
  const target = new EventTarget();
  const now: boolean[] = [];
  // oxlint-disable-next-line eslint-js/no-restricted-syntax, typescript/no-unsafe-type-assertion -- 只当事件的来源
  const stop = listenToKeys(target as unknown as Window, ({ pressed }) => {
    now.push(pressed);
    return true;
  });
  send(target, 'keydown', { key: 'Escape', isComposing: false, repeat: false });
  processInput();
  stop();
  expect(now).toEqual([true]);
  expect(keys).toEqual([]);
});
