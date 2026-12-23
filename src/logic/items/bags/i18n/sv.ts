// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: 'nyckelring',
    info: 'En nyckelring av koppar där du kan förvara alla nycklar skilda från dina övriga tillhörigheter.',
  },
  ScrollHolder: {
    name: 'skriftrullehållare',
    info: 'I denna rörformiga behållare får hur många skriftrullar som helst plats. Den sparar plats i ryggsäcken och skyddar skriftrullarna mot eld.',
  },
  SeedPouch: {
    name: 'fröpåse',
    info: 'I denna lilla sammetspåse kan du förvara hur många frön som helst. Mycket praktiskt.',
  },
  WandHolster: {
    name: 'trollstavsfodral',
    info: 'Detta smala fodral är gjort av läder från något exotiskt djur. Det rymmer upp till {size} trollstavar på liten plats.',
  },
} satisfies Translation<typeof en, 'sv'>;
