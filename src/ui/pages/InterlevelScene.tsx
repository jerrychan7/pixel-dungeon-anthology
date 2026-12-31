// 换层过场。盖住整个页面的模态 <dialog>，动画期间下面的东西点不到、按不到。
// 出错时弹错误窗口，关掉以后调用 onError。这一页自己不存档。
// 对应 [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#TIME_TO_FADE,create,update,onBackPressed)。
// 对应 [InterlevelScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/InterlevelScene.java#InterlevelScene,Phase,FADE_OUT,STATIC,FADE_IN,phase,timeLeft,message,error)。

import { t as windowText } from '@ui/windows/i18n';
import type { JSX } from '@solidjs/web';
import { onSettled } from 'solid-js';
import { unlessBackground } from '../agent/background';
import { music } from '../audio';
import { WindowStack } from '../windows/window-stack';
import { WindowHost } from '../windows/WindowHost';
import { WndError } from '../windows/WndError';
import {
  interlevelText,
  interlevelErrorText,
  type InterlevelMode,
  runInterlevel,
} from './scene-data';
import '../widgets/widgets.css';
import './scenes.css';

const FADE_MS = 300;

const nextFrame = () =>
  new Promise((resolve) => {
    requestAnimationFrame(resolve);
  });

export function InterlevelScene(props: {
  mode: InterlevelMode;
  /** 换层、开新局或读档，失败时抛错 */
  run: () => void;
  /** 淡出时音乐要不要跟着变小，在 run 之后问 */
  fadesMusic: () => boolean;
  /** 淡出完了，可以建地牢画面 */
  onDone: () => void;
  onError: () => void;
}) {
  const stack = new WindowStack<() => JSX.Element>(() => {});
  let dialog: HTMLDialogElement | undefined;
  let message: HTMLParagraphElement | undefined;

  onSettled(() => {
    let gone = false;
    dialog?.showModal();
    const fade = (from: number, to: number) =>
      message?.animate([{ opacity: from }, { opacity: to }], {
        duration: FADE_MS,
        fill: 'forwards',
      }).finished ?? Promise.resolve();
    // 淡出时每帧按剩下的比例调音量。
    const fadeMusicOut = () => {
      const start = performance.now();
      const step = () => {
        const p = 1 - (performance.now() - start) / FADE_MS;
        if (!gone && p > 0) {
          music.volume(p);
          requestAnimationFrame(step);
        }
      };
      step();
    };
    void runInterlevel({
      fadeIn: () => unlessBackground(() => fade(0, 1)),
      painted: () => unlessBackground(() => nextFrame().then(nextFrame)),
      run: () => {
        props.run();
      },
      fadeOut: () =>
        unlessBackground(() => {
          if (props.fadesMusic()) {
            fadeMusicOut();
          }
          return fade(1, 0);
        }),
      cancelled: () => gone,
    }).then((result) => {
      if (result.kind === 'done') {
        props.onDone();
      } else if (result.kind === 'error') {
        console.error(result.error);
        stack.open({
          label: windowText('WndError.title'),
          onDismiss: () => {
            props.onError();
          },
          content: () => <WndError message={interlevelErrorText(result.error)} />,
        });
      }
    });
    return () => {
      gone = true;
      stack.clear();
      dialog?.close();
    };
  });

  return (
    <>
      <dialog
        class="pd-interlevel"
        closedby="none"
        aria-label={interlevelText(props.mode)}
        ref={(element) => {
          dialog = element;
        }}
        onCancel={(event) => {
          event.preventDefault();
        }}
      >
        <p
          role="status"
          ref={(element) => {
            message = element;
          }}
        >
          {interlevelText(props.mode)}
        </p>
      </dialog>
      <WindowHost stack={stack} />
    </>
  );
}
