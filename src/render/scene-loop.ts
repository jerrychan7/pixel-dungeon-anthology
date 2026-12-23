// 对应 [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#scene:62-62,requestedScene,requestedReset,sceneClass,resetScene,switchScene,scene:252-254,step:256-269,update,draw,destroyGame) 里和画面有关的部分，其余在 [Game.ts](/src/platform/Game.ts)。
// 对应 [Game.java](/pd.ignore/original/PD-classes/com/watabou/noosa/Game.java#onDrawFrame:206-209)：清屏的几行换成画图接口的 beginFrame。
// 原版的这些字段和方法有的是全局的，这里都是实例的，由界面拿着这个对象。

import { Game, type FrameHandlers } from '@platform/Game';
import type { Renderer } from './Renderer';
import { Camera } from './noosa/Camera';
import type { Scene } from './noosa/Scene';

export class SceneLoop implements FrameHandlers {
  private readonly renderer: Renderer;
  private readonly processInput: () => void;

  private sceneClass: new () => Scene;
  private requestedReset = true;
  private current: Scene | null = null;
  private destroyed = false;

  // 现在这个场景是按什么样的画布建的，变了要通知它。原版没有。
  private fitted = { width: 0, height: 0, density: 0 };

  /**
   * 第一帧就换到 sceneClass。
   * processInput 处理这一帧之前攒下的触摸和按键，在换场景之后、场景更新之前调用，见 [input-queue.ts](/src/platform/input-queue.ts)。
   */
  constructor(renderer: Renderer, sceneClass: new () => Scene, processInput: () => void) {
    this.renderer = renderer;
    this.sceneClass = sceneClass;
    this.processInput = processInput;
  }

  /** 现在的场景。第一帧之前、销毁以后是 null。 */
  get scene(): Scene | null {
    return this.current;
  }

  /** 请求换场景。这一帧剩下的更新和绘制照常做完，下一帧开头才换。 */
  switchScene(c: new () => Scene): void {
    this.sceneClass = c;
    this.requestedReset = true;
  }

  /** 请求重建现在这个场景。 */
  resetScene(): void {
    this.switchScene(this.sceneClass);
  }

  // 原版新建或创建失败时打印错误，接着更新旧的或者只建了一半的场景；这里让错误直接抛出。
  switchRequestedScene(): void {
    if (this.destroyed || !this.requestedReset) {
      return;
    }
    this.requestedReset = false;

    const requested = new this.sceneClass();
    // 构造场景时也可能调用了 destroy。
    if (this.isDestroyed()) {
      return;
    }
    Camera.reset();
    this.current?.destroy();
    this.current = requested;
    this.fitted = { width: Game.width, height: Game.height, density: Game.density };
    requested.create();

    Game.elapsed = 0;
    Game.timeScale = 1;
  }

  // 镜头最后更新，它跟随的是目标在这一帧移动以后的位置。
  update(): void {
    if (this.activeScene() === null) {
      return;
    }
    // 要在处理输入之前：点到哪一格按新的镜头算。
    this.fitScene();
    this.processInput();
    this.activeScene()?.update();
    Camera.updateAll();
  }

  // 宽或高是 0 时不通知：画布藏起来了，按 0 算不出镜头。
  private fitScene(): void {
    const { width, height, density } = Game;
    const { fitted } = this;
    if (
      width === 0 ||
      height === 0 ||
      (width === fitted.width && height === fitted.height && density === fitted.density)
    ) {
      return;
    }
    this.fitted = { width, height, density };
    this.current?.fitCanvas();
  }

  draw(): void {
    const scene = this.activeScene();
    if (scene === null) {
      return;
    }
    this.renderer.beginFrame(Game.width, Game.height);
    scene.draw(this.renderer);
    this.renderer.endFrame();
  }

  pause(): void {
    this.current?.pause();
  }

  /**
   * 离开画布时调用，另外要停掉每帧的循环。
   * 可以在一帧途中调用，例如在处理触摸或者更新场景时；这一帧剩下的更新和绘制什么也不做。
   */
  destroy(): void {
    this.destroyed = true;
    this.current?.destroy();
    this.current = null;
  }

  // 写成方法，是因为类型检查看不出别的代码会在两次读取之间改 destroyed。
  private isDestroyed(): boolean {
    return this.destroyed;
  }

  // 已经销毁时返回 null；还没有换过场景就更新或者绘制，是调用的先后错了，抛错。
  private activeScene(): Scene | null {
    if (this.current === null && !this.destroyed) {
      throw new Error('SceneLoop：没有场景。');
    }
    return this.current;
  }
}
