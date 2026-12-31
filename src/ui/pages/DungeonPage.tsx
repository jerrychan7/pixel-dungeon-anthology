// 地牢页：画布、地牢界面层和窗口。进来按 launch 开新局或读档，离开时停掉循环、监听和窗口。新写的。

import { FAILURE, type Text } from '../failure-messages';
import type { Settings } from '@platform/Settings';
import type { ImageStore } from '@render/textures/ImageStore';
import { createSignal, onSettled, Show } from 'solid-js';
import { music } from '../audio';
import { DungeonHud, type WindowContent } from '../DungeonUi';
import type { Session } from '../game-session';
import { startGame, type Travel } from '../game-view';
import { PauseButton } from '../agent/PauseButton';
import type { PauseControl } from '../agent/bridge';
import { t as agentText } from '../agent/i18n';
import { isTrial } from '../trial';
import '../agent/agent.css';
import type { HudState } from '../hud/hud-state';
import { WindowHost } from '../windows/WindowHost';
import { InterlevelScene } from './InterlevelScene';
import type { DungeonExit, Launch } from './pages';

// 每次进地牢都用这一块画布。浏览器同时能开的画图上下文有限，每次新建一块会积到上限。
const canvas = document.createElement('canvas');
canvas.className = 'game-canvas';

export function DungeonPage(props: {
  launch: Launch;
  images: ImageStore<ImageBitmap>;
  settings: Settings;
  onExit: (exit: DungeonExit) => void;
  /** 画面出错，游戏停下了 */
  onError: (message: Text, error: unknown) => void;
}) {
  const [session, setSession] = createSignal<Session<WindowContent> | null>(null);
  const [hud, setHud] = createSignal<HudState | null>(null);
  const [travel, setTravel] = createSignal<Travel | null>(null);
  const [pause, setPause] = createSignal<PauseControl | null>(null);
  const [paused, setPaused] = createSignal(false);
  const [pauseShown, setPauseShown] = createSignal(false);
  // AI 动过游戏或者暂停着时才有。窗口开着时要在窗口里另画一份。
  const pauseButton = () => (
    <Show when={pauseShown() ? pause() : null} keyed>
      {(control) => (
        <PauseButton
          paused={paused()}
          onChange={(next) => {
            control.set(next);
          }}
        />
      )}
    </Show>
  );
  let host: HTMLDivElement | undefined;

  onSettled(() => {
    host?.append(canvas);
    try {
      // 运行中的错误由 runGame 照常抛给浏览器，控制台里有，这里不再打印。
      return startGame({
        canvas,
        images: props.images,
        launch: props.launch,
        onError: (error) => {
          music.mute();
          props.onError(FAILURE.screen, error);
        },
        ui: {
          onAgent: (control) => {
            setPause(() => control);
            control.subscribe((nextPaused, nextShown) => {
              setPaused(nextPaused);
              setPauseShown(nextShown);
            });
          },
          onSession: (next) => {
            setSession(() => next);
          },
          onHud: (next) => {
            setTravel(null);
            setHud(() => next);
          },
          onEnter: (heroClass) => {
            props.settings.setLastClass(heroClass);
          },
          onTravel: (next) => {
            setTravel(() => next);
          },
          onExit: props.onExit,
        },
      });
    } catch (error) {
      console.error(error);
      props.onError(FAILURE.screenStart, error);
      return undefined;
    }
  });

  return (
    <>
      <div
        ref={(element: HTMLDivElement) => {
          host = element;
        }}
      />
      <Show when={session()}>
        {(current) => (
          <>
            <Show when={hud()} keyed>
              {(state) => (
                <DungeonHud session={current()} hud={state} sheetSize={props.images.lookup} />
              )}
            </Show>
            <WindowHost stack={current().stack} overlay={pauseButton} />
          </>
        )}
      </Show>
      {pauseButton()}
      <Show when={isTrial && hud() !== null}>
        <span class="pd-trial-marker">{agentText('Agent.trial')}</span>
      </Show>
      <Show when={travel()} keyed>
        {(current) => (
          <InterlevelScene
            mode={current.mode}
            run={() => {
              current.run();
            }}
            fadesMusic={() => current.fadesMusic()}
            onDone={() => {
              current.done();
            }}
            onError={() => {
              current.abort();
            }}
          />
        )}
      </Show>
    </>
  );
}
