// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: 'kulcskarika',
    info: 'Ez egy réz kulcskarika, amelyen a kulcsaidat a többi holmidtól külön tarthatod.',
  },
  ScrollHolder: {
    name: 'tekercstartó',
    info: 'Bármennyi tekercset bele tudsz tenni ebbe a hengeres tartóba. Sok helyet spórolhatsz meg vele és a tűztől is óvja a pergameneket.',
  },
  SeedPouch: {
    name: 'magtarisznya',
    info: 'Ebben a kis bársonyzacskóban bármennyi magot tárolhatsz. Nagyon kényelmes.',
  },
  WandHolster: {
    name: 'pálcatok',
    info: 'Ez a karcsú tok valamilyen egzotikus állat bőréből készült. Legfeljebb {size} pálcát lehet benne kompaktan hordani.',
  },
} satisfies Translation<typeof en, 'hu'>;
