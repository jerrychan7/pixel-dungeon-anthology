// 启动失败页上的话。状态里存的是函数，显示时才取词：失败可能发生在语言文件载到以前。新写的。

import { UnsupportedBrowserError } from '@platform/SaveOpener';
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

/** 错误说明。玩家能照着做点什么的几种换成当前语言，其余是开发时看的原样消息。 */
export function errorDetail(error: unknown): Text | string | null {
  if (error instanceof UnsupportedBrowserError) {
    return () => t('Failure.unsupportedDetail');
  }
  if (error instanceof RendererUnavailableError) {
    return () => t('Failure.webgl2');
  }
  if (error instanceof ImageLoadError) {
    const { failed } = error;
    return () =>
      t('Failure.imagesDetail', {
        count: failed.length,
        names: failed.join(t('Failure.listSeparator')),
      });
  }
  return error instanceof Error ? error.message : null;
}
