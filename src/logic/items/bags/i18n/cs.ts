// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: 'kroužek na klíče',
    info: 'Měděný kroužek, na kterém můžeš mít všechny klíče odděleně od ostatních věcí.',
  },
  ScrollHolder: {
    name: 'Tuba na svitky',
    info: 'Do tohoto válcového pouzdra se vejde libovolný počet svitků. Šetří místo v batohu a chrání svitky před ohněm.',
  },
  SeedPouch: {
    name: 'váček na semínka',
    info: 'Do tohoto malého sametového váčku se vejde libovolný počet semínek. Velmi praktické.',
  },
  WandHolster: {
    name: 'pouzdro na hůlky',
    info: 'Toto štíhlé pouzdro je z kůže nějakého exotického zvířete. Vejde se do něj úsporně až {size} hůlek.',
  },
} satisfies Translation<typeof en, 'cs'>;
