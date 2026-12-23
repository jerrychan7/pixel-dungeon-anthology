// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Weapon: {
    identify:
      'Nu känner du ditt föremål ({item}) tillräckligt väl för att identifiera det. Det är: {result}.',
    incompatible:
      'Interaktion av olika typer av magi har upphävt förtrollningen på det här vapnet!',
    broken: '{item} (sönder) :{str}',
  },
} satisfies Translation<typeof en, 'sv'>;
