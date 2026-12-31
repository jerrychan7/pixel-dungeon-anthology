// 对应 [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#Game,width,height,density,timeScale,elapsed,now,step:73-73,onDrawFrame,onSurfaceChanged,onResume,onPause)。
// step()、update()、draw()、switchScene() 里和画面有关的部分在 [scene-loop.ts](/src/render/scene-loop.ts)，
// 平台服务不能 import 画面，所以由外面实现 FrameHandlers 传进来。
// 画布、requestAnimationFrame 和页面可见性在 [game-host.ts](/src/platform/game-host.ts)，这里没有浏览器的东西。

import { SystemTime } from './SystemTime';

/** 每一帧依次调用前三个；页面切到后台时调用 pause。 */
export interface FrameHandlers {
  /** 有换场景的请求就换。在算 Game.elapsed 之前调用，因为换场景会改 Game.timeScale。 */
  switchRequestedScene(): void;
  update(): void;
  draw(): void;
  pause(): void;
}

export class Game {
  /** 画布的像素尺寸。 */
  public static width = 0;
  public static height = 0;

  /** 屏幕密度：一个页面像素等于几个屏幕像素。 */
  public static density = 1;

  public static timeScale = 1;
  /** 这一帧经过的秒数，已经乘过 timeScale。 */
  public static elapsed = 0;

  private readonly handlers: FrameHandlers;

  // 上一帧的毫秒时间戳。0 表示第一帧，刚从后台回来，或者上一帧画布的宽或高是 0。
  private now = 0;

  constructor(handlers: FrameHandlers) {
    this.handlers = handlers;
  }

  onDrawFrame(): void {
    if (Game.width === 0 || Game.height === 0) {
      // 原版没有这一行。网页上画布可以藏起来再显示，这段时间不能算进重新显示后的第一帧。
      this.now = 0;
      return;
    }

    // 时间在换场景之前就记下，所以创建场景花的时间算进下一帧，和原版一样。
    SystemTime.tick();
    const rightNow = SystemTime.now;
    const step = this.now === 0 ? 0 : rightNow - this.now;
    this.now = rightNow;

    this.handlers.switchRequestedScene();
    Game.elapsed = Game.timeScale * step * 0.001;
    this.handlers.update();
    this.handlers.draw();
  }

  /** 页面在后台、由 AI 推进时的一帧：和 onDrawFrame 一样，但不画，经过的秒数由调用方给。 */
  onHiddenFrame(seconds: number): void {
    if (Game.width === 0 || Game.height === 0) {
      return;
    }
    SystemTime.tick();
    this.handlers.switchRequestedScene();
    Game.elapsed = Game.timeScale * seconds;
    this.handlers.update();
  }

  onSurfaceChanged(width: number, height: number): void {
    Game.width = width;
    Game.height = height;
  }

  /** 忘掉上一帧的时间，下一帧的 elapsed 是 0，在后台的时间不算进去。 */
  onResume(): void {
    this.now = 0;
  }

  onPause(): void {
    this.handlers.pause();
  }
}
