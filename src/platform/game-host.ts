// 把 Game 接到浏览器上：画布尺寸、requestAnimationFrame、页面可见性。
// 代替原版 Game 里的 GLSurfaceView 和安卓的暂停、恢复通知。

import { Game } from './Game';
import { clearKeys } from './input-queue';

interface CanvasSize {
  readonly width: number;
  readonly height: number;
}

// 画布在屏幕上占多少个屏幕像素。浏览器给出准确值时用它，没有给就用页面像素乘密度，可能差一个像素。
// 准确值和算出来的相差超过一个像素时不用它：开发者工具模拟手机屏幕时，Chromium 给出的「准确值」没有乘模拟的密度；
// 密度刚变、浏览器还没有通知新的尺寸时，它也是旧的。
function sizeOf(entry: ResizeObserverEntry, density: number): CanvasSize {
  const width = entry.contentRect.width * density;
  const height = entry.contentRect.height * density;
  const exact = entry.devicePixelContentBoxSize as readonly ResizeObserverSize[] | undefined;
  const box = exact?.[0];
  if (
    box !== undefined &&
    Math.abs(box.inlineSize - width) <= 1 &&
    Math.abs(box.blockSize - height) <= 1
  ) {
    return { width: box.inlineSize, height: box.blockSize };
  }
  return { width: Math.round(width), height: Math.round(height) };
}

function observe(observer: ResizeObserver, canvas: HTMLCanvasElement): void {
  try {
    observer.observe(canvas, { box: 'device-pixel-content-box' });
  } catch {
    // 不认识这个选项的浏览器会抛 TypeError。
    observer.observe(canvas);
  }
}

// 正在运行的游戏，停掉时从这里去掉。
const running = new Set<Game>();

/**
 * 页面要离开时调用：让正在运行的游戏做和切到后台时一样的事，也就是存档。
 * 停掉的不做，包括画面出错停下的：那时游戏的状态可能是坏的。
 */
export function pauseRunningGames(): void {
  for (const game of running) {
    game.onPause();
  }
}

/**
 * 开始每帧调用 game.onDrawFrame，返回停止的函数。
 * 页面在后台时不画；一帧里抛了错就停下，不再画后面的帧，调用 onError，错误照常报给浏览器。
 *
 * 画布在页面上占的宽高必须由 CSS 定，不能让它跟着画布自己的 width、height 走：
 * 这里按显示的大小改那两个属性，密度大于 1 时，改完显示得更大，又会再改，越变越大。
 */
export function runGame(
  game: Game,
  canvas: HTMLCanvasElement,
  onError: (error: unknown) => void = () => {},
): () => void {
  let frame: number | null = null;
  let stopped = false;
  // 浏览器最近一次通知的尺寸，和已经用上的尺寸。
  let latest: ResizeObserverEntry | null = null;
  let applied: CanvasSize | null = null;

  const observer = new ResizeObserver((entries) => {
    latest = entries.at(-1) ?? latest;
  });

  // 还不知道画布多大时返回假。
  // 改画布的宽高会清空画布，所以等到马上要重画时才改，不然会闪一下；没有变就不改。
  // 每帧都重新算：把窗口拖到另一块屏幕上时，可能只有密度变了，浏览器不通知尺寸。
  function applySize(): boolean {
    if (latest === null) {
      return false;
    }
    Game.density = window.devicePixelRatio;
    const size = sizeOf(latest, Game.density);
    if (applied?.width !== size.width || applied.height !== size.height) {
      canvas.width = size.width;
      canvas.height = size.height;
      game.onSurfaceChanged(size.width, size.height);
      applied = size;
    }
    return true;
  }

  function schedule(): void {
    frame = requestAnimationFrame(onFrame);
  }

  function cancel(): void {
    if (frame !== null) {
      cancelAnimationFrame(frame);
      frame = null;
    }
  }

  function stop(): void {
    stopped = true;
    running.delete(game);
    cancel();
    observer.disconnect();
    document.removeEventListener('visibilitychange', onVisibilityChange);
  }

  function onFrame(): void {
    frame = null;
    try {
      // Game 的宽高是全局的，可能是上一次运行留下的，所以等到知道这块画布多大才画。
      if (applySize()) {
        game.onDrawFrame();
      }
    } catch (error) {
      stop();
      onError(error);
      throw error;
    }
    // 这一帧里可能已经调用了停止。
    if (!stopped) {
      schedule();
    }
  }

  function onVisibilityChange(): void {
    cancel();
    // 转到后台时丢掉还没处理的，回来时丢掉在后台期间收到的。
    clearKeys();
    if (document.visibilityState === 'hidden') {
      game.onPause();
    } else {
      game.onResume();
      schedule();
    }
  }

  running.add(game);
  observe(observer, canvas);
  document.addEventListener('visibilitychange', onVisibilityChange);
  if (document.visibilityState !== 'hidden') {
    schedule();
  }
  return stop;
}
