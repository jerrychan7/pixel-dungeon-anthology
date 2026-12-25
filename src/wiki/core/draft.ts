// 各分类共用的标签。词条在 i18n/；分类自己的文字在各自目录的 i18n/。

import { wikiTexts } from './translations';
import { en } from './i18n/en';

/**
 * 共用句子里固定的数，ctx.common 自动填：句子里不直接写数字。第 21 层商店的层数见
 * LastShopLevel.ts；抽样误差见 docs/operations/writing-wiki.md。
 */
export const COMMON_NUMBERS = { impShopDepth: 21, samplingError: 3 } as const;

export const common = wikiTexts('wiki/core', en);

export type CommonKey = keyof typeof common;
