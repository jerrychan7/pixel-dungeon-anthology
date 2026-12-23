// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  GoldenKey: {
    name: 'gyllene nyckel',
    info: 'Skårorna på den här gyllene nyckeln är små och invecklade. Kanske öppnar den någon kista?',
  },
  IronKey: {
    fromDepth: 'järnnyckel från våning {depth}',
    name: 'järnnyckel',
    info: 'Skårorna på den här urgamla järnnyckeln är väl slitna; dess läderband är slitet av ålder. Vilken dörr kan den öppna?',
  },
  SkeletonKey: {
    name: 'skelettnyckel',
    info: 'Den här nyckeln ser allvarlig ut: dess huvud har formen av en dödskalle. Antagligen öppnar den någon allvarlig dörr.',
  },
} satisfies Translation<typeof en, 'sv'>;
