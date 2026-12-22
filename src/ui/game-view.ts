// 在一块画布上把画面跑起来：画图实现、字体、场景循环、输入、声音、每帧的回调，和地牢场景。
//
// HTML 界面还没接上，这里先用最简单的办法顶着：进来就接着玩战士的存档，没有存档才开新局；
// 提问在控制台里提示并自动回答；界面类事件里只处理离开这一层。

import { DungeonSaves } from '@logic/DungeonSaves';
import { GameInput } from '@logic/GameInput';
import { files } from '@logic/outside';
import type { Answer, Question } from '@logic/questions';
import { Game } from '@platform/Game';
import { listenToKeys, listenToPointers } from '@platform/browser-input';
import { runGame } from '@platform/game-host';
import { processInput } from '@platform/input-queue';
import type { ImageStore } from '@render/textures/ImageStore';
import { createFonts } from '@render/scenes/fonts';
import { GameScene } from '@render/scenes/GameScene';
import { SceneLoop } from '@render/scene-loop';
import { createWebGL2Renderer } from '@render/webgl2';
import { playSoundEvent, startAudio } from './audio';
import { setGameOutput } from './game-output';

// 同一类问题在这么久以内又来，算作上一次的回答没让它结束。
const REPEAT_MS = 500;
const MAX_REPEATS = 3;

// 复活的问题不能直接关掉，选最后一个按钮「不」。别的问题一律当作没有选。
// 同一类问题连续用这个办法答了 3 次还回来，对话框改选另一头的按钮。
function simplestAnswer(question: Question, repeats: number): Answer {
  if (question.kind !== 'dialog') {
    return null;
  }
  const usual = question.closable ? null : { option: question.options.length - 1 };
  if (repeats < MAX_REPEATS) {
    return usual;
  }
  return { option: usual === null ? question.options.length - 1 : 0 };
}

/** 接上逻辑的事件和提问，开一局新的，返回地牢场景的类和撤销的办法。 */
function startDungeon(
  images: ImageStore<ImageBitmap>,
  resetScene: () => void,
  onError: (error: unknown) => void,
  onNotice: (message: string) => void,
) {
  let scene: GameScene | null = null;
  // 收到了 leave，下一帧建新场景之前换层。
  let leaving = false;
  let stopped = false;
  // 走到了还没做的页面，地牢不再推进。
  let halted = false;
  let asked = { kind: '', at: 0, repeats: 0 };

  class DungeonScene extends GameScene {
    constructor() {
      super({
        onCell: (cell) => {
          GameInput.tapCell(cell);
        },
        // 设置还没接，缩放不保存。
        onZoomChanged: () => {},
        zoomOffset: 0,
        scaleUp: false,
        brightness: false,
        bitmap: images.bitmap,
      });
      if (leaving) {
        leaving = false;
        GameInput.closeLevel();
        GameInput.changeLevel();
      }
    }

    override create(): void {
      // create 的最后会调用 enterLevel，它马上发事件，要先接上。
      // oxlint-disable-next-line typescript/no-this-alias -- 事件要交给现在的场景，场景由 SceneLoop 建，外面拿不到
      scene = this;
      super.create();
    }

    override update(): void {
      if (!halted) {
        super.update();
      }
    }
  }

  setGameOutput({
    notify: (event) => {
      scene?.handleEvent(event);
      if (event.kind === 'sound') {
        playSoundEvent(event);
      }
      if (event.kind !== 'leave') {
        return;
      }
      if (event.to === 'surface' || event.to === 'amulet') {
        halted = true;
        onNotice('这一步之后的页面还没有做，游戏停在这里。可以刷新页面。');
        const { to } = event;
        // notify 执行期间不能调用 GameInput。存档逻辑在发事件之前已经处理好了。
        queueMicrotask(() => {
          if (stopped) {
            return;
          }
          if (to === 'surface') {
            GameInput.reachSurface();
          }
          GameInput.closeLevel();
        });
      } else {
        leaving = true;
        resetScene();
      }
    },
    ask: (question) => {
      console.warn('提问的界面还没做，自动回答：', question);
      const now = performance.now();
      const again = question.kind === asked.kind && now - asked.at < REPEAT_MS;
      const repeats = again ? asked.repeats + 1 : 0;
      asked = { kind: question.kind, at: now, repeats };
      // ask 执行期间不能调用 GameInput。隔一帧再答：问题马上又回来时页面不会卡死。
      requestAnimationFrame(() => {
        if (stopped) {
          return;
        }
        asked.at = performance.now();
        try {
          GameInput.answer(question.id, simplestAnswer(question, repeats));
        } catch (error) {
          onError(error);
          throw error;
        }
      });
    },
    withdraw: () => {},
  });

  try {
    // 只有文件不存在时 read 返回 null；内容坏了时抛错，不能开新局盖掉它。
    if (files.read(DungeonSaves.gameFile('WARRIOR')) === null) {
      GameInput.startGame('WARRIOR', 0, true);
    } else {
      GameInput.loadGame('WARRIOR');
    }
  } catch (error) {
    setGameOutput();
    throw error;
  }

  return {
    Scene: DungeonScene,
    stop: (): void => {
      stopped = true;
      setGameOutput();
    },
  };
}

/**
 * 返回停止的函数。打不开 WebGL2 时抛错，消息是给玩家看的。
 * 跑起来以后某一帧抛错，画面停下，调用 onError。
 * 读档失败时也抛错。onNotice 给出要一直显示给玩家的话。
 */
export function startGame(
  canvas: HTMLCanvasElement,
  images: ImageStore<ImageBitmap>,
  onError: (error: unknown) => void,
  onNotice: (message: string) => void,
): () => void {
  const renderer = createWebGL2Renderer(canvas, images.lookup);
  // 启动到一半抛错时，已经做了的也要撤掉，所以每做一步记一个撤销的办法，撤销时从后往前。
  const undo = [
    () => {
      renderer.destroy();
    },
  ];
  const stop = () => {
    for (const step of undo.splice(0).toReversed()) {
      step();
    }
  };

  try {
    createFonts(images.bitmap);
    let loop: SceneLoop | null = null;
    const dungeon = startDungeon(
      images,
      () => {
        loop?.resetScene();
      },
      (error) => {
        stop();
        onError(error);
      },
      onNotice,
    );
    undo.push(dungeon.stop);
    const created = new SceneLoop(renderer, dungeon.Scene, processInput);
    loop = created;
    undo.push(() => {
      created.destroy();
    });
    undo.push(listenToPointers(canvas));
    undo.push(listenToKeys(window));
    undo.push(startAudio(window, document));
    undo.push(runGame(new Game(created), canvas, onError));
  } catch (error) {
    stop();
    throw error;
  }
  return stop;
}
