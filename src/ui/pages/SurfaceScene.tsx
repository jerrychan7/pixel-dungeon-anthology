// 走到地面的结局页：带框的小画布和「Game Over」按钮。点整片天空，宠物会跳。返回键没有作用。
// 画布里画什么在 [SurfacePicture.ts](/src/render/scenes/SurfacePicture.ts)。
// 对应 [SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#FRAME_WIDTH,FRAME_HEIGHT,BUTTON_HEIGHT,create,onBackPressed)。
// 进这一页以前要先调用 GameInput.reachSurface()，走出地牢的徽章由它给。
// 对应 [SurfaceScene.java](/pd.ignore/original/pixel-dungeon/src/com/watabou/pixeldungeon/scenes/SurfaceScene.java#SurfaceScene)。

import { FAILURE, type Text } from '../failure-messages';
import { t } from '@ui/pages/i18n';
import type { HeroClass } from '@logic/actors/hero/HeroClass';
import type { ImageStore } from '@render/textures/ImageStore';
import { onSettled } from 'solid-js';
import { playSceneMusic } from '../audio';
import { BadgeBanner } from '../hud/BadgeBanner';
import { badgeShown } from '../hud/hud-state';
import { Button } from '../widgets/Button';
import { fitScale, focusPage } from './page-frame';
import { startSurface, type SurfaceHandle } from './surface-canvas';
import '../widgets/widgets.css';
import './pages.css';
import './scenes.css';

// 和地牢页一样，每次都用同一块画布。
const canvas = document.createElement('canvas');
canvas.className = 'pd-surface-canvas';
canvas.setAttribute('aria-hidden', 'true');

export function SurfaceScene(props: {
  heroClass: HeroClass;
  night: boolean;
  /** 走到地面这一步得到的徽章的名字 */
  badge: string | null;
  images: ImageStore<ImageBitmap>;
  onGameOver: () => void;
  onError: (message: Text, error: unknown) => void;
}) {
  let host: HTMLSpanElement | undefined;
  let surface: SurfaceHandle | null = null;

  onSettled(() => {
    playSceneMusic('surface');
    const stopScale = fitScale();
    host?.prepend(canvas);
    try {
      surface = startSurface({
        canvas,
        images: props.images,
        heroClass: props.heroClass,
        night: props.night,
        onError: (error) => {
          props.onError(FAILURE.screen, error);
        },
      });
    } catch (error) {
      console.error(error);
      props.onError(FAILURE.screenStart, error);
    }
    focusPage();
    return () => {
      stopScale();
      surface?.stop();
      surface = null;
    };
  });

  return (
    <div class="pd-page pd-surface-page">
      <span
        class="pd-surface"
        ref={(element) => {
          host = element;
        }}
      >
        <button
          type="button"
          class="pd-surface-sky"
          aria-label={t('SurfaceScene.pet')}
          onClick={() => {
            surface?.jump();
          }}
        />
      </span>
      <div class="pd-surface-over">
        <Button
          onClick={() => {
            props.onGameOver();
          }}
        >
          {t('SurfaceScene.gameOver')}
        </Button>
      </div>
      <BadgeBanner badge={props.badge === null ? null : badgeShown(props.badge)} />
    </div>
  );
}
