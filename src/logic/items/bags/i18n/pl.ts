// pl 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: 'kółko na klucze',
    info: 'To miedziane kółko pozwala trzymać wszystkie klucze osobno od reszty dobytku.',
  },
  ScrollHolder: {
    name: 'tuba na zwoje',
    info: 'W tym podłużnym pojemniku zmieścisz dowolną liczbę zwojów. Oszczędza miejsce w plecaku i chroni zwoje przed ogniem.',
  },
  SeedPouch: {
    name: 'torba na nasiona',
    info: 'W tym małym aksamitnym woreczku można trzymać dowolną liczbę nasion. Bardzo wygodne.',
  },
  WandHolster: {
    name: 'futerał na różdżki',
    info: 'Ten smukły futerał uszyto ze skóry jakiegoś egzotycznego zwierzęcia. Mieści poręcznie do {size} różdżek.',
  },
} satisfies Translation<typeof en, 'pl'>;
