// 启动失败页上的话。状态里存的是函数，显示时才取词：失败可能发生在语言文件载到以前。新写的。

import { AtlasError, PixelsUnavailableError } from '@platform/atlas-images';
import { UnsupportedBrowserError } from '@platform/SaveOpener';
import { SaveOpenError, SaveSlowError } from '@platform/SaveStorage';
import { RendererUnavailableError } from '@render/Renderer';
import { ImageLoadError } from '@render/textures/ImageStore';
import { t } from './i18n';

export type Text = () => string;

export const FAILURE = {
  start: () => t('Failure.startFailed'),
  unsupported: () => t('Failure.unsupported'),
  readSaves: () => t('Failure.readSaves'),
  openElsewhere: () => t('Failure.openElsewhere'),
  images: () => t('Failure.images'),
  crashed: () => t('Failure.crashed'),
  screen: () => t('Failure.screen'),
  screenStart: () => t('Failure.screenStart'),
  endRun: () => t('Failure.endRun'),
} as const satisfies Record<string, Text>;

// 写成一个函数常量：两次失败状态要能比出相等。
const seeConsole = () => t('Failure.seeConsole');

/**
 * 错误说明，用当前语言。认得出的几种各说各的；其余的原样消息是开发时看的，只写进控制台，
 * 界面上是通用的一句。
 */
export function errorDetail(error: unknown): Text | null {
  if (error instanceof UnsupportedBrowserError) {
    return () => t('Failure.unsupportedDetail');
  }
  if (error instanceof RendererUnavailableError) {
    return () => t('Failure.webgl2');
  }
  // 打不开 WebGL2 时图片这一步就读不了，说的话和画面打不开时一样。
  if (error instanceof ImageLoadError && error.cause instanceof PixelsUnavailableError) {
    return () => t('Failure.webgl2');
  }
  // 坐标表或大图取不到时每张图都载不了，写明网址和状态，不列文件名。
  if (error instanceof ImageLoadError && error.cause instanceof AtlasError) {
    const { message } = error.cause;
    return () => message;
  }
  if (error instanceof ImageLoadError) {
    const { failed } = error;
    return () =>
      t('Failure.imagesDetail', {
        count: failed.length,
        names: failed.join(t('Failure.listSeparator')),
      });
  }
  if (error instanceof SaveOpenError) {
    return () => t('Failure.openSavesDetail');
  }
  if (error instanceof SaveSlowError) {
    return () => t('Failure.saveSlowDetail');
  }
  if (error === null || error === undefined) {
    return null;
  }
  console.error(error);
  return seeConsole;
}
