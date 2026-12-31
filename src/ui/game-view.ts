// 在一块画布上把画面跑起来：画图实现、字体、场景循环、输入、背景音乐、每帧的回调、地牢场景，
// 和把逻辑的事件、提问接给界面。
//
// 进来按 Launch 开新局或读档。

import { flush } from 'solid-js';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import { DungeonSaves } from '@logic/DungeonSaves';
import { GameInput } from '@logic/GameInput';
import { GameQueries } from '@logic/GameQueries';
import { files, type GameOutput } from '@logic/outside';
import { type Key, Keys } from '@platform/Keys';
import { Game } from '@platform/Game';
import { listenToKeys, listenToPointers } from '@platform/browser-input';
import { advanceHidden, runGame } from '@platform/game-host';
import { clearInput, processInput } from '@platform/input-queue';
import type { ImageStore } from '@render/textures/ImageStore';
import { createFonts, useCanvasFonts } from '@render/scenes/fonts';
import { rasterizer } from '@platform/browser-glyphs';
import { pixelFontFamily } from '@shared/pixel-font';
import { GameScene } from '@render/scenes/GameScene';
import { Scene } from '@render/noosa/Scene';
import { SceneLoop } from '@render/scene-loop';
import { createWebGL2Renderer } from '@render/webgl2';
import type { DungeonAgent, PauseControl } from './agent/bridge';
import type { Background } from './agent/port';
import { agentHost } from './agent/host';
import { appSettings } from './app-settings';
import { playSceneMusic, playSoundEvent } from './audio';
import { windowContent, type WindowContent } from './DungeonUi';
import type { DungeonExit, Launch } from './pages/pages';
import {
  ERR_FILE_NOT_FOUND,
  ERR_GENERIC,
  fadesMusic,
  type InterlevelMode,
} from './pages/scene-data';
import { setAsideDamagedGame } from './damaged-game';
import { createDiagnostics } from './dungeon-diagnostics';
import { reportThrows } from './report-throws';
import { setGameOutput } from './game-output';
import { closeForTravel, createSurfaceBadge } from './leave-dungeon';
import { createSession, type Session } from './game-session';
import { type SettingsGame, setSettingsGame } from './windows/settings-game';
import { createHud, type HudState } from './hud/hud-state';
import { listenToLog, retellLog, wipeLog } from './hud/log-store';
import { applyUiFonts } from './bitmap-font-css';
import { onLanguageSwitched } from './language-session';
import { fontLanguage } from './font-language';
import { applyUiScale } from './widgets/scale';

/** 画面跑起来以后交给页面的界面部分。 */
export interface UiSink {
  /** 这一局接了 AI 时给一次，用来画暂停按钮 */
  onAgent?(pause: PauseControl): void;
  onSession(session: Session<WindowContent>): void;
  /** 每建一层地牢给一个新的 */
  onHud(hud: HudState): void;
  /** 每建一层地牢调用一次 */
  onEnter(heroClass: HeroClass): void;
  /** 要换层、开局或读档：显示过场页。新画面建好以后调用 onHud。 */
  onTravel(travel: Travel): void;
  /** 玩家离开地牢。调用时画面已经停掉。 */
  onExit(exit: DungeonExit): void;
}

/** 过场页要做的事，按 run、done 的次序调用；run 抛错时改为调用 abort。 */
export interface Travel {
  readonly mode: InterlevelMode;
  /** 换层、开局或读档。抛错时消息是原版给玩家看的话，或者别的错误。 */
  run(): void;
  /** run 之后问 */
  fadesMusic(): boolean;
  /** 淡出完了，下一帧建地牢画面 */
  done(): void;
  /** 错误窗口关掉了，离开地牢 */
  abort(): void;
}

function launchGame(launch: Launch, failed?: () => void): void {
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
    failed?.();
    throw new Error(found ? ERR_GENERIC : ERR_FILE_NOT_FOUND, { cause: error });
  }
}

// 界面件的字号跟着地牢画面的默认倍数和界面语言。
function applyDungeonFonts(zoom: number): void {
  applyUiFonts(document.documentElement, zoom, window.devicePixelRatio, fontLanguage());
}

// 只放一次的动画直接到结束的样子。界面件拆掉重建以后，淡入、闪白这些不该再放一遍。
function finishAnimations(): void {
  for (const animation of document.getAnimations()) {
    if (animation.effect?.getComputedTiming().iterations !== Infinity) {
      animation.finish();
    }
  }
}

// 画布上用哪种字体按界面语言定。启动画面时和换语言时各调用一次。
function useFontsForLanguage(): void {
  useCanvasFonts(fontLanguage(), (size, side) => rasterizer(pixelFontFamily(size), size, side));
}

interface DungeonOptions {
  readonly images: ImageStore<ImageBitmap>;
  readonly launch: Launch;
  readonly switchScene: (scene: new () => Scene) => void;
  /** 停掉画面，再去别的页面 */
  readonly exit: (to: DungeonExit) => void;
  readonly onError: (error: unknown) => void;
  readonly ui: UiSink;
  /** 页面在后台时 AI 用它推进这个画面 */
  readonly background: () => Background;
}

// AI 在后台推进时一帧算经过多少秒，和每秒 60 帧的屏幕一样。
const HIDDEN_FRAME_SECONDS = 1 / 60;

// AI 第一次调用以后才造。loop 建好以后才有，advance 和 save 调用时才取。
function backgroundOf(loop: () => Game | null): () => Background {
  return () => ({
    advance: () => {
      const game = loop();
      return game === null || advanceHidden(game, HIDDEN_FRAME_SECONDS);
    },
    save: () => {
      loop()?.onPause();
    },
  });
}

// 过场页盖着的时候用的空场景。
class BlankScene extends Scene {}

// 界面里点按钮调用规则代码抛错时：记下现场，停掉游戏。
function guardedLogic(
  diagnostics: ReturnType<typeof createDiagnostics>,
  onError: (error: unknown) => void,
) {
  // 报告推迟一步：停游戏要等点击里的代码走完。
  const report = (error: unknown): void => {
    diagnostics.report('界面调用', error);
    queueMicrotask(() => {
      onError(error);
    });
  };
  const queries = reportThrows(GameQueries, report);
  const input = reportThrows(GameInput, report);
  return { queries, input };
}

// 把这个地牢画面接给 AI。第一次调用工具以前只是登记一下。
function attachAgent(
  input: typeof GameInput,
  frozen: () => boolean,
  session: () => Session<WindowContent>,
  leave: (to: DungeonExit) => void,
  { launch, background }: Pick<DungeonOptions, 'launch' | 'background'>,
) {
  // 界面拿着这一份。AI 接上来以后，里面的方法换成记下真人操作的。
  const ui = { ...input };
  const bridge = agentHost.attach({
    input,
    ui,
    frozen,
    background,
    run: launch.heroClass,
    fresh: launch.kind === 'new',
    withdrawWindow: (question) => {
      session().withdraw(question);
    },
    closeAnswerless: () => {
      session().stack.closeAnswerless();
    },
    leave: () => {
      leave({ kind: 'menu' });
    },
  });
  return { bridge, ui };
}

// 走到地面或带着护身符离开地牢。
function leaveUpward(
  to: DungeonExit,
  stopped: () => boolean,
  input: typeof GameInput,
  surfaceBadge: ReturnType<typeof createSurfaceBadge>,
  exit: (to: DungeonExit) => void,
): void {
  // notify 执行期间不能调用 GameInput。存档逻辑在发事件之前已经处理好了。
  queueMicrotask(() => {
    if (stopped()) {
      return;
    }
    // 徽章的事件要在关掉这一层以前发。
    const left = to.kind === 'surface' ? { ...to, badge: surfaceBadge.reach(input) } : to;
    input.closeLevel();
    exit(left);
  });
}

// 过场页盖着时画面是空场景，AI 那边照样要一帧一帧地等。
function waitingScene(tick: () => void): new () => Scene {
  return class extends BlankScene {
    override update(): void {
      super.update();
      tick();
    }
  };
}

// 逻辑的事件和提问在界面处理完以后再告诉 AI。
function tellAgent(output: GameOutput, agent: DungeonAgent): GameOutput {
  return {
    notify: (event) => {
      output.notify(event);
      agent.notify(event);
    },
    ask: (question) => {
      output.ask(question);
      agent.ask(question);
    },
    withdraw: (question) => {
      output.withdraw(question);
      agent.withdraw(question);
    },
  };
}

// 换了语言以后把地牢里的字换掉。过场页盖着时 scene 是 null。
function retranslateDungeon(
  session: Session<WindowContent>,
  scene: GameScene | null,
  hud: HudState | null,
  ui: UiSink,
): void {
  useFontsForLanguage();
  // 打开着的窗口里是旧语言拼好的字。规则代码正等着回答的窗口留着。
  session.stack.closeAnswerless();
  // 过场页盖着时不用管，新一层建好时界面件会重新做。
  if (scene !== null && hud !== null) {
    applyDungeonFonts(scene.defaultZoom);
    hud.retranslate();
    // 交一个新对象，界面件拆掉重建，里面固定的文字才会重新取。
    ui.onHud({ ...hud });
    // 先让界面件建出来，它们的动画才找得到。
    flush();
    finishAnimations();
  }
  // 放在换字体和重建界面件以后：行数要按新字体量。过场页盖着时也要重写。
  retellLog();
}

// 地牢在推进时按键交给会话。
function keysFor(session: Session<WindowContent>, running: () => boolean) {
  return {
    onSignal: (key: Key): void => {
      if (running()) {
        session.key(key);
      }
    },
  };
}

// 设置窗口在地牢里要用的东西。
function settingsFor(
  scene: GameScene,
  queries: typeof GameQueries,
  input: typeof GameInput,
  view: { reloadQuickslots: () => void; setFrozen: (on: boolean) => void },
): SettingsGame {
  return {
    zoom: () => scene.zoom,
    minZoom: () => scene.minZoom,
    maxZoom: () => scene.maxZoom,
    defaultZoom: () => scene.defaultZoom,
    setZoom: (value) => {
      scene.setZoom(value);
    },
    setBrightness: (on) => {
      scene.setBrightness(on);
    },
    secondQuickslot: () => queries.quickslots().secondShown,
    setSecondQuickslot: (shownNow) => {
      input.showSecondQuickslot(shownNow);
      view.reloadQuickslots();
    },
    setFrozen: view.setFrozen,
  };
}

/** 接上逻辑的事件和提问，开一局新的，返回地牢场景的类和撤销的办法。 */
function startDungeon(options: DungeonOptions) {
  const { images, launch, switchScene, exit, onError, ui } = options;
  let hud: HudState | null = null;
  let stopLog = () => {};
  const diagnostics = createDiagnostics(launch.kind, () => ({ halted, leaving }));
  const { queries, input: guarded } = guardedLogic(diagnostics, onError);
  const { bridge, ui: input } = attachAgent(
    guarded,
    () => halted || frozen,
    () => session,
    leaveDungeon,
    options,
  );
  // 离开前这一层要先关掉，关掉以后不再存档，所以存档在前面。
  function leaveDungeon(to: DungeonExit): void {
    if (to.kind === 'menu') {
      input.saveBeforeQuit();
    }
    input.closeLevel();
    exit(to);
  }
  const session = createSession<WindowContent>({
    queries,
    input,
    exit: leaveDungeon,
    content: windowContent,
    wide: () => window.innerWidth > window.innerHeight,
  });
  const keys = keysFor(session, () => !halted && !frozen);
  let scene: GameScene | null = null;
  // 收到了要换层的 leave，记着最后一次的去向。
  let leaving: InterlevelMode = 'descend';
  const surfaceBadge = createSurfaceBadge();
  let stopped = false;
  // 正在离开这一层或者还没进去：地牢不推进，按键不起作用。
  let halted = true;
  // 换语言时等存档写完：地牢停住，存下的档才和画面上的一样。
  let frozen = false;

  class DungeonScene extends GameScene {
    constructor() {
      super({
        onCell: (cell) => {
          if (!frozen) {
            session.cell(cell);
          }
        },
        onZoomChanged: (offset) => {
          appSettings.setZoom(offset);
        },
        zoomOffset: appSettings.zoom(),
        scaleUp: appSettings.scaleUp(),
        brightness: appSettings.brightness(),
        bitmap: images.bitmap,
      });
    }

    override create(): void {
      halted = false;
      // create 的最后会调用 enterLevel，它马上发事件，要先接上。
      // oxlint-disable-next-line typescript/no-this-alias -- 事件要交给现在的场景，场景由 SceneLoop 建，外面拿不到
      scene = this;
      diagnostics.scene = 'DungeonScene';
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
      diagnostics.depth = queries.hud().depth;
      playSceneMusic('game');
      setSettingsGame(
        settingsFor(this, queries, input, {
          reloadQuickslots: () => {
            hud?.reloadQuickslots();
          },
          setFrozen: (on) => {
            frozen = on;
          },
        }),
      );
      ui.onEnter(queries.currentGame().heroClass);
      // 界面的像素和画面默认倍数下的一样大。
      applyUiScale(document.documentElement, this.defaultZoom, window.devicePixelRatio);
      applyDungeonFonts(this.defaultZoom);
      ui.onHud(hud);
      bridge.enter();
    }

    override update(): void {
      // 没停下时一定进过 create，hud 已经建好。
      if (!halted && !frozen && hud !== null) {
        hud.frame(() => {
          super.update();
        });
        bridge.frame();
      }
      bridge.tick();
    }
  }

  const travel = (mode: InterlevelMode, run: () => void): void => {
    diagnostics.scene = 'travel';
    ui.onTravel({
      mode,
      run,
      fadesMusic: () => fadesMusic(mode, queries.hud().depth),
      done: () => {
        switchScene(DungeonScene);
      },
      abort: () => {
        // 这一层已经关掉，不会再存档。
        exit({ kind: 'start' });
      },
    });
  };

  const WaitingScene = waitingScene(() => {
    bridge.tick();
  });

  // 下一帧开头建这个场景时关掉旧的一层，再开过场页。
  class LeavingScene extends WaitingScene {
    constructor() {
      super();
      closeForTravel(GameInput);
      travel(leaving, () => {
        GameInput.changeLevel();
      });
    }
  }

  const output: GameOutput = {
    notify: (event) => {
      diagnostics.record(event);
      scene?.handleEvent(event);
      hud?.handle(event);
      session.handle(event);
      surfaceBadge.handle(event);
      if (event.kind === 'sound') {
        playSoundEvent(event);
      }
      if (event.kind !== 'leave') {
        return;
      }
      halted = true;
      if (event.to === 'surface' || event.to === 'amulet') {
        const { heroClass, nightMode: night } = queries.currentGame();
        const to: DungeonExit =
          event.to === 'amulet'
            ? { kind: 'amulet', heroClass, noText: event.noText }
            : { kind: 'surface', heroClass, night, badge: null };
        leaveUpward(to, () => stopped, input, surfaceBadge, exit);
      } else {
        leaving = event.to;
        switchScene(LeavingScene);
      }
    },
    ask: (question) => {
      session.ask(question);
    },
    withdraw: (question) => {
      session.withdraw(question);
    },
  };
  setGameOutput(tellAgent(output, bridge));

  // 换了语言只把界面上的字换掉。这一层、行动者和画面都不动：规则代码里的名字是用到时才按当前语言取的。
  const stopLanguage = onLanguageSwitched(() => {
    retranslateDungeon(session, halted ? null : scene, hud, ui);
  });

  const stopUi = (): void => {
    stopLanguage();
    setGameOutput();
    setSettingsGame(null);
    stopLog();
    Keys.event.remove(keys);
    session.reset();
    bridge.dispose();
  };
  // 窗口开着时它登记的监听者排在后面登记，先收到按键。
  Keys.event.add(keys);
  ui.onSession(session);
  ui.onAgent?.(bridge.pause);

  return {
    Scene: WaitingScene,
    diagnostics,
    /** 场景循环建好以后调用：过场页盖上，开新局或读档。 */
    begin: (): void => {
      travel(launch.kind === 'new' ? 'descend' : 'continue', () => {
        wipeLog();
        launchGame(launch, bridge.failed);
      });
    },
    // 停住时按键在这里吃掉，打开着的窗口也收不到。
    keyNow: (key: Key): boolean => frozen || session.keyNow(key),
    stop: (): void => {
      stopped = true;
      stopUi();
    },
  };
}

/** 只有这个文件引用画图实现，别的页面要画布时从这里取。打不开 WebGL2 时抛错。 */
export const createRenderer = createWebGL2Renderer;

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
 * 跑起来以后某一帧抛错，画面停下，调用 onError。开局、读档和换层在过场页里做，见 Travel。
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
    useFontsForLanguage();
    let loop: SceneLoop | null = null;
    let running: Game | null = null;
    const dungeon = startDungeon({
      background: backgroundOf(() => running),
      images,
      launch,
      switchScene: (scene) => {
        loop?.switchScene(scene);
      },
      exit: (to) => {
        stop();
        // 重新开局马上又进地牢，不换曲子。
        if (to.kind === 'menu') {
          playSceneMusic('title');
        }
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
    running = new Game(created);
    undo.push(
      runGame(running, canvas, (error) => {
        dungeon.diagnostics.report('游戏帧', error);
        onError(error);
      }),
    );
    dungeon.begin();
  } catch (error) {
    stop();
    throw error;
  }
  return stop;
}
