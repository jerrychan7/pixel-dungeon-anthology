// 地牢页：画布、地牢界面层和窗口。进来按 launch 开新局或读档，离开时停掉循环、监听和窗口。新写的。

import type { Settings } from '@platform/Settings';
import type { ImageStore } from '@render/textures/ImageStore';
import { createSignal, onSettled, Show } from 'solid-js';
import { DungeonHud, type WindowContent } from '../DungeonUi';
import type { Session } from '../game-session';
import { LaunchError, startGame } from '../game-view';
import type { HudState } from '../hud/hud-state';
import { WindowHost } from '../windows/WindowHost';
import type { DungeonExit, Launch } from './pages';

// 每次进地牢都用这一块画布。浏览器同时能开的画图上下文有限，每次新建一块会积到上限。
const canvas = document.createElement('canvas');
canvas.className = 'game-canvas';

export function DungeonPage(props: {
  launch: Launch;
  images: ImageStore<ImageBitmap>;
  settings: Settings;
  onExit: (exit: DungeonExit) => void;
  /** 开局或读档没有成功 */
  onLaunchError: (message: string) => void;
  /** 画面出错，游戏停下了 */
  onError: (message: string, error: unknown) => void;
}) {
  const [session, setSession] = createSignal<Session<WindowContent> | null>(null);
  const [hud, setHud] = createSignal<HudState | null>(null);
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
          props.onError('画面出错，请刷新页面。', error);
        },
        ui: {
          onSession: (next) => {
            setSession(() => next);
          },
          onHud: (next) => {
            setHud(() => next);
          },
          onEnter: (heroClass) => {
            props.settings.setLastClass(heroClass);
          },
          onExit: props.onExit,
        },
      });
    } catch (error) {
      console.error(error);
      if (error instanceof LaunchError) {
        props.onLaunchError(error.message);
      } else {
        props.onError('画面启动失败。', error);
      }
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
            <WindowHost stack={current().stack} />
          </>
        )}
      </Show>
    </>
  );
}
