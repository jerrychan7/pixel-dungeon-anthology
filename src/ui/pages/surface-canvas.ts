// 在结局页的小画布上把那幅画跑起来。新写的。

import type { HeroClass } from '@logic/actors/hero/HeroClass';
import { Game } from '@platform/Game';
import { runGame } from '@platform/game-host';
import { SceneLoop } from '@render/scene-loop';
import { surfacePicture, SurfacePicture } from '@render/scenes/SurfacePicture';
import type { ImageStore } from '@render/textures/ImageStore';
import { createRenderer } from '../game-view';

export interface SurfaceHandle {
  /** 让宠物跳一下 */
  jump(): void;
  stop(): void;
}

export function startSurface(options: {
  readonly canvas: HTMLCanvasElement;
  readonly images: ImageStore<ImageBitmap>;
  readonly heroClass: HeroClass;
  readonly night: boolean;
  readonly onError: (error: unknown) => void;
}): SurfaceHandle {
  const renderer = createRenderer(options.canvas, options.images.lookup);
  // 这幅画不接触摸和按键，所以没有要处理的输入。
  const loop = new SceneLoop(renderer, surfacePicture(options.heroClass, options.night), () => {});
  const stopLoop = runGame(new Game(loop), options.canvas, options.onError);
  return {
    jump: () => {
      if (loop.scene instanceof SurfacePicture) {
        loop.scene.jump();
      }
    },
    stop: () => {
      stopLoop();
      loop.destroy();
      renderer.destroy();
    },
  };
}
