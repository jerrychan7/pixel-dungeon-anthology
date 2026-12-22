// 在一块画布上把画面跑起来：画图实现、字体、场景循环、输入、声音、每帧的回调。

import { Game } from '@platform/Game';
import { listenToKeys, listenToPointers } from '@platform/browser-input';
import { runGame } from '@platform/game-host';
import { processInput } from '@platform/input-queue';
import type { ImageStore } from '@render/textures/ImageStore';
import { createFonts } from '@render/scenes/fonts';
import { PlaceholderScene } from '@render/scenes/PlaceholderScene';
import { SceneLoop } from '@render/scene-loop';
import { createWebGL2Renderer } from '@render/webgl2';
import { startAudio } from './audio';

/**
 * 返回停止的函数。打不开 WebGL2 时抛错，消息是给玩家看的。
 * 跑起来以后某一帧抛错，画面停下，调用 onError。
 */
export function startGame(
  canvas: HTMLCanvasElement,
  images: ImageStore<ImageBitmap>,
  onError: (error: unknown) => void,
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
    // 地牢场景写好以后换掉这里的占位场景。
    const loop = new SceneLoop(renderer, PlaceholderScene, processInput);
    undo.push(() => {
      loop.destroy();
    });
    undo.push(listenToPointers(canvas));
    undo.push(listenToKeys(window));
    undo.push(startAudio(window, document));
    undo.push(runGame(new Game(loop), canvas, onError));
  } catch (error) {
    stop();
    throw error;
  }
  return stop;
}
