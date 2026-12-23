// 在一块画布上把画面跑起来：画图实现、字体、场景循环、输入、声音、每帧的回调、地牢场景，
// 和把逻辑的事件、提问接给界面。
//
// 进来按 Launch 开新局或读档。

import type { HeroClass } from '@logic/actors/hero/HeroClass';
import { DungeonSaves } from '@logic/DungeonSaves';
import { GameInput } from '@logic/GameInput';
import { GameQueries } from '@logic/GameQueries';
import { files } from '@logic/outside';
import { type Key, Keys } from '@platform/Keys';
import { Game } from '@platform/Game';
import { listenToKeys, listenToPointers } from '@platform/browser-input';
import { runGame } from '@platform/game-host';
import { clearInput, processInput } from '@platform/input-queue';
import type { ImageStore } from '@render/textures/ImageStore';
import { createFonts } from '@render/scenes/fonts';
import { GameScene } from '@render/scenes/GameScene';
import { SceneLoop } from '@render/scene-loop';
import { createWebGL2Renderer } from '@render/webgl2';
import { playSoundEvent, startAudio } from './audio';
import { windowContent, type WindowContent } from './DungeonUi';
import type { DungeonExit, Launch } from './pages/pages';
import { setAsideDamagedGame } from './damaged-game';
import { reportThrows } from './report-throws';
import { setGameOutput } from './game-output';
import { createSession, type Session } from './game-session';
import { createHud, type HudState } from './hud/hud-state';
import { listenToLog, wipeLog } from './hud/log-store';
import { applyUiScale } from './widgets/scale';

/** 画面跑起来以后交给页面的界面部分。 */
export interface UiSink {
  onSession(session: Session<WindowContent>): void;
  /** 每建一层地牢给一个新的 */
  onHud(hud: HudState): void;
  /** 每建一层地牢调用一次 */
  onEnter(heroClass: HeroClass): void;
  /** 玩家离开地牢。调用时画面已经停掉。 */
  onExit(exit: DungeonExit): void;
}

/** 开局或读档没有成功，消息是原版给玩家看的话。 */
export class LaunchError extends Error {}

const ERR_FILE_NOT_FOUND = 'File not found. For some reason.';
const ERR_GENERIC = 'Something went wrong...';

function launchGame(launch: Launch): void {
  let found = true;
  try {
    if (launch.kind === 'new') {
      setAsideDamagedGame(launch.heroClass);
      GameInput.startGame(launch.heroClass, launch.challenges, launch.skipFirstStory);
    } else {
      found = files.read(DungeonSaves.gameFile(launch.heroClass)) !== null;
      GameInput.loadGame(launch.heroClass);
    }
  } catch (error) {
    console.error(error);
    GameInput.closeLevel();
    throw new LaunchError(found ? ERR_GENERIC : ERR_FILE_NOT_FOUND, { cause: error });
  }
}

interface DungeonOptions {
  readonly images: ImageStore<ImageBitmap>;
  readonly launch: Launch;
  readonly resetScene: () => void;
  /** 停掉画面，再去别的页面 */
  readonly exit: (to: DungeonExit) => void;
  readonly onError: (error: unknown) => void;
  readonly ui: UiSink;
}

/** 接上逻辑的事件和提问，开一局新的，返回地牢场景的类和撤销的办法。 */
function startDungeon({ images, launch, resetScene, exit, onError, ui }: DungeonOptions) {
  let hud: HudState | null = null;
  let stopLog = () => {};
  // 报告推迟一步：停游戏要等点击里的代码走完。
  const report = (error: unknown): void => {
    queueMicrotask(() => {
      onError(error);
    });
  };
  const queries = reportThrows(GameQueries, report);
  const input = reportThrows(GameInput, report);
  // 离开前这一层要先关掉，关掉以后不再存档，所以存档在前面。
  const leaveDungeon = (to: DungeonExit): void => {
    if (to.kind === 'menu') {
      input.saveBeforeQuit();
    }
    input.closeLevel();
    exit(to);
  };
  const session = createSession<WindowContent>({
    queries,
    input,
    exit: leaveDungeon,
    content: windowContent,
    wide: () => window.innerWidth > window.innerHeight,
  });
  const keys = {
    onSignal: (key: Key): void => {
      session.key(key);
    },
  };
  let scene: GameScene | null = null;
  // 收到了 leave，下一帧建新场景之前换层。
  let leaving = false;
  let stopped = false;
  // 走到了还没做的页面，地牢不再推进。
  let halted = false;

  class DungeonScene extends GameScene {
    constructor() {
      super({
        onCell: (cell) => {
          session.cell(cell);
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
      // 每层重新登记，换层后的第一条消息才接在上一段后面。
      stopLog();
      stopLog = listenToLog();
      hud = createHud({
        queries,
        input,
        scene: this,
        random: Math.random,
      });
      super.create();
      ui.onEnter(queries.currentGame().heroClass);
      // 界面的像素和画面默认倍数下的一样大。
      applyUiScale(document.documentElement, this.defaultZoom, window.devicePixelRatio);
      ui.onHud(hud);
    }

    override update(): void {
      if (!halted) {
        super.update();
        hud?.refresh();
      }
    }
  }

  setGameOutput({
    notify: (event) => {
      scene?.handleEvent(event);
      hud?.handle(event);
      session.handle(event);
      if (event.kind === 'sound') {
        playSoundEvent(event);
      }
      if (event.kind !== 'leave') {
        return;
      }
      if (event.to === 'surface' || event.to === 'amulet') {
        halted = true;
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
          exit({ kind: 'menu', notice: '这一步之后的页面还没有做。' });
        });
      } else {
        leaving = true;
        resetScene();
      }
    },
    ask: (question) => {
      session.ask(question);
    },
    withdraw: (question) => {
      session.withdraw(question);
    },
  });

  const stopUi = (): void => {
    setGameOutput();
    stopLog();
    Keys.event.remove(keys);
    session.reset();
  };
  // 窗口开着时它登记的监听者排在后面登记，先收到按键。
  Keys.event.add(keys);
  ui.onSession(session);

  try {
    wipeLog();
    launchGame(launch);
  } catch (error) {
    stopUi();
    throw error;
  }

  return {
    Scene: DungeonScene,
    keyNow: (key: Key): boolean => session.keyNow(key),
    stop: (): void => {
      stopped = true;
      stopUi();
    },
  };
}

export interface GameOptions {
  readonly canvas: HTMLCanvasElement;
  readonly images: ImageStore<ImageBitmap>;
  readonly launch: Launch;
  /** 跑起来以后某一帧抛错时调用 */
  readonly onError: (error: unknown) => void;
  readonly ui: UiSink;
}

/**
 * 返回停止的函数。打不开 WebGL2 时抛错，消息是给玩家看的。
 * 跑起来以后某一帧抛错，画面停下，调用 onError。开局或读档失败时抛 LaunchError。
 */
export function startGame({ canvas, images, launch, onError, ui }: GameOptions): () => void {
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
    const dungeon = startDungeon({
      images,
      launch,
      resetScene: () => {
        loop?.resetScene();
      },
      exit: (to) => {
        stop();
        ui.onExit(to);
      },
      onError: (error) => {
        stop();
        onError(error);
      },
      ui,
    });
    undo.push(dungeon.stop);
    const created = new SceneLoop(renderer, dungeon.Scene, processInput);
    loop = created;
    undo.push(() => {
      created.destroy();
    });
    // 撤销从后往前，所以这一步排在停止接收触摸和按键之后。
    undo.push(clearInput);
    undo.push(listenToPointers(canvas));
    undo.push(listenToKeys(window, dungeon.keyNow));
    undo.push(startAudio(window, document));
    undo.push(runGame(new Game(created), canvas, onError));
  } catch (error) {
    stop();
    throw error;
  }
  return stop;
}
