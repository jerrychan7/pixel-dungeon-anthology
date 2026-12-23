// 在标题页的小画布上把两个火把跑起来。新写的。

import { Game } from '@platform/Game';
import { runGame } from '@platform/game-host';
import { SceneLoop } from '@render/scene-loop';
import { TitleTorches } from '@render/scenes/TitleTorches';
import type { ImageStore } from '@render/textures/ImageStore';
import { createRenderer } from '../game-view';

/** 返回停止的函数。画不起来时抛错。 */
export function startTorches(options: {
  readonly canvas: HTMLCanvasElement;
  readonly images: ImageStore<ImageBitmap>;
  readonly onError: (error: unknown) => void;
}): () => void {
  const renderer = createRenderer(options.canvas, options.images.lookup);
  // 这幅画不接触摸和按键，所以没有要处理的输入。
  const loop = new SceneLoop(renderer, TitleTorches, () => {});
  const stopLoop = runGame(new Game(loop), options.canvas, options.onError);
  return () => {
    stopLoop();
    loop.destroy();
    renderer.destroy();
  };
}
