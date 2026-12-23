// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: 'Kasta detta frö dit du vill att växten ska gro: {plant}.\n\n{desc}',
    seedOf: 'frö från {plant}',
  },
  Dreamweed: {
    name: 'drömört',
    desc: 'Den som rör vid en drömört får en glittrande sky av förvirrande gas över sig.',
  },
  Earthroot: {
    name: 'jordrot',
    desc: 'När en varelse vidrör en jordrot skapar dess rötter en slags naturlig rustning runt om den.',
  },
  EarthrootArmor: {
    name: 'växtrustning',
  },
  Fadeleaf: {
    name: 'flyktlöv',
    desc: 'Alla varelser som rör ett flyktlöv teleporteras till en slumpmässig plats på den aktuella nivån.',
  },
  Firebloom: {
    name: 'eldblomma',
    desc: 'När något vidrör en eldblomma sätts det i lågor.',
  },
  Icecap: {
    name: 'ishatt',
    desc: 'Den som rör vid en ishatt får den att släppa ifrån sig ett pollen som fryser allt i närheten.',
  },
  Rotberry: {
    name: 'rötbär',
    desc: 'Bären på denna buske smakar som den ljuva, ljuva döden.',
    roar: 'Fröet avger ett vrål som ekar genom hela fängelsehålan!',
  },
  Sorrowmoss: {
    name: 'vemossa',
    desc: 'Vemossa är en blomma (inte en mossa) med knivskarpa kronblad, täckta med ett dödligt gift.',
  },
  Sungrass: {
    name: 'solgräs',
    desc: 'Solgräs är berömt för sin savs läkande egenskaper.',
  },
  SungrassHealth: {
    name: 'örtläkande',
  },
} satisfies Translation<typeof en, 'sv'>;
