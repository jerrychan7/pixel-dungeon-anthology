// 接收浏览器的指针事件和键盘事件，换成原版的触摸和按键，放进 input-queue.ts。这里不通知任何监听者。

import { queueKey, queueTouch } from './input-queue';
import { Key, type KeyCode, Keys } from './Keys';

/** 浏览器的按键名对应原版的哪个按键。没有列出的键游戏不接。 */
export const KEY_CODES: ReadonlyMap<string, KeyCode> = new Map([
  ['Escape', Keys.BACK],
  ['ContextMenu', Keys.MENU],
]);

// 事件里的位置以页面像素计，相对窗口；画布的像素尺寸和它在页面上占的大小可以不同。
// 画布在页面上占的宽或高是 0 时算不出位置，返回 null。
function toCanvasPixels(
  canvas: HTMLCanvasElement,
  event: PointerEvent,
): { x: number; y: number } | null {
  const box = canvas.getBoundingClientRect();
  if (box.width === 0 || box.height === 0) {
    return null;
  }
  return {
    x: ((event.clientX - box.left) * canvas.width) / box.width,
    y: ((event.clientY - box.top) * canvas.height) / box.height,
  };
}

// 左键在 buttons 里的那一位。手指按着时也是这一位。
const LEFT_BUTTON = 1;

/**
 * 开始接收画布上的触摸和鼠标。画布不能有边框和内边距，否则位置会偏。返回的函数停止接收，
 * 还按着的手指当成取消。
 */
export function listenToPointers(canvas: HTMLCanvasElement): () => void {
  const controller = new AbortController();
  const { signal } = controller;

  // 已经放进列表、还没有抬起的手指。
  const held = new Set<number>();
  // 每个指针上一次事件时按着哪些键。指针离开画布就忘掉，因为它在外面按了什么键这里看不到。
  const lastButtons = new Map<number, number>();

  // macOS 上按住 Ctrl 点左键是打开右键菜单。别的系统上 Ctrl 加左键就是普通的左键。
  const mac = navigator.userAgent.includes('Macintosh');

  const release = (id: number, kind: 'up' | 'cancel'): void => {
    if (held.delete(id)) {
      queueTouch({ kind, id });
    }
  };

  const press = (event: PointerEvent): void => {
    // 没有在真机上核对过各浏览器发出哪些事件。
    if (mac && event.pointerType === 'mouse' && event.ctrlKey) {
      return;
    }
    const id = event.pointerId;
    // 同一个编号还按着，说明它的抬起丢了。
    release(id, 'cancel');
    const position = toCanvasPixels(canvas, event);
    if (position === null) {
      return;
    }
    held.add(id);
    // 先放进列表再捕获：捕获失败时，按下不能丢。
    queueTouch({ kind: 'down', id, ...position });
    try {
      // 捕获以后，拖到画布外面再松开也收得到。
      canvas.setPointerCapture(id);
    } catch (error) {
      // 处理这个事件时指针已经不在了，浏览器会抛 NotFoundError。别的错误照常抛出。
      if (!(error instanceof DOMException && error.name === 'NotFoundError')) {
        throw error;
      }
    }
  };

  // 不关掉的话，手指一拖动浏览器就当成滚动或缩放页面，随即取消这次触摸。
  canvas.style.touchAction = 'none';

  canvas.addEventListener(
    'pointerdown',
    (event) => {
      lastButtons.set(event.pointerId, event.buttons);
      // 手指和鼠标左键都是 0。鼠标的其他键不算触摸。
      if (event.button === 0) {
        press(event);
      }
    },
    { signal },
  );
  canvas.addEventListener(
    'pointermove',
    (event) => {
      const id = event.pointerId;
      const before = lastButtons.get(id) ?? 0;
      lastButtons.set(id, event.buttons);
      const left = (event.buttons & LEFT_BUTTON) !== 0;

      // 鼠标已经按着一个键时，再按下或松开别的键，浏览器只发 pointermove，不发 pointerdown 和 pointerup。
      if (held.has(id)) {
        // 一个键都没按着，说明抬起丢了。不知道是在哪里松开的，不能当成点击。
        if (event.buttons === 0) {
          release(id, 'cancel');
          return;
        }
        const position = toCanvasPixels(canvas, event);
        if (position !== null) {
          queueTouch({ kind: 'move', id, ...position });
        }
        if (!left) {
          release(id, 'up');
        }
      } else if (left && before !== 0 && (before & LEFT_BUTTON) === 0) {
        // 原来一个键都没按着的不算：那是在画布外面按下左键，再移进来的。
        press(event);
      }
    },
    { signal },
  );
  canvas.addEventListener(
    'pointerup',
    (event) => {
      lastButtons.delete(event.pointerId);
      release(event.pointerId, 'up');
    },
    { signal },
  );
  canvas.addEventListener(
    'pointercancel',
    (event) => {
      lastButtons.delete(event.pointerId);
      release(event.pointerId, 'cancel');
    },
    { signal },
  );
  canvas.addEventListener(
    'pointerleave',
    (event) => {
      lastButtons.delete(event.pointerId);
    },
    { signal },
  );
  // 失去捕获以后，在画布外面抬起就收不到了，所以当成取消。正常抬起以后也会来这个事件，那时手指已经不在 held 里。
  canvas.addEventListener(
    'lostpointercapture',
    (event) => {
      release(event.pointerId, 'cancel');
    },
    { signal },
  );
  // 右键和 macOS 的 Ctrl 加左键会打开浏览器的菜单，盖住画布。
  canvas.addEventListener(
    'contextmenu',
    (event) => {
      event.preventDefault();
    },
    { signal },
  );

  return () => {
    controller.abort();
    for (const id of held) {
      release(id, 'cancel');
    }
  };
}

// 这些 input 不是用来打字的，焦点在它们上面时 Esc 仍然是返回。
const NOT_TYPED_INPUTS: ReadonlySet<unknown> = new Set([
  'button',
  'checkbox',
  'color',
  'file',
  'image',
  'radio',
  'range',
  'reset',
  'submit',
]);

// 焦点是不是在能打字的地方。按键事件的 target 就是有焦点的元素。
function isTyping(target: EventTarget | null): boolean {
  if (target === null || !('tagName' in target)) {
    return false;
  }
  if (target.tagName === 'INPUT') {
    return !('type' in target && NOT_TYPED_INPUTS.has(target.type));
  }
  return (
    target.tagName === 'TEXTAREA' ||
    ('isContentEditable' in target && target.isContentEditable === true)
  );
}

// 输入法正在用的按键。Safari 结束输入时先把 isComposing 变成假再发出按键，只能靠 keyCode 是 229 认出来。
function isImeKey(event: KeyboardEvent): boolean {
  // oxlint-disable-next-line typescript/no-deprecated -- 没有别的办法认出 Safari 的这种按键
  return event.isComposing || event.keyCode === 229;
}

/**
 * 开始接收键盘，一般传 window。没有对应关系的键留给浏览器处理。返回的函数停止接收。
 * handleNow 返回真表示这个按键它已经处理掉了，不再放进队列。
 */
export function listenToKeys(
  target: Window,
  handleNow: (key: Key) => boolean = () => false,
): () => void {
  const controller = new AbortController();
  const { signal } = controller;

  const receive = (event: KeyboardEvent, pressed: boolean): void => {
    const code = KEY_CODES.get(event.key);
    // 用输入法打字时，按 Esc 是取消输入，不是返回；在输入框里打字时，按键归输入框。
    // 页面上别的代码已经处理过的按键（defaultPrevented）也不再处理，免得按一次关掉两层窗口。
    if (code === undefined || event.defaultPrevented || isImeKey(event) || isTyping(event.target)) {
      return;
    }
    event.preventDefault();
    // 一直按着时浏览器会反复发出按下，只取第一次，否则会一口气关掉好几层窗口。
    if (!event.repeat) {
      const key = new Key(code, pressed);
      if (!handleNow(key)) {
        queueKey(key);
      }
    }
  };

  target.addEventListener(
    'keydown',
    (event) => {
      receive(event, true);
    },
    { signal },
  );
  target.addEventListener(
    'keyup',
    (event) => {
      receive(event, false);
    },
    { signal },
  );

  return () => {
    controller.abort();
  };
}
