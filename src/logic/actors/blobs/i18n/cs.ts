// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: 'Víří zde oblak matoucího plynu.',
  },
  Fire: {
    tileDesc: 'Zuří zde oheň.',
  },
  Foliage: {
    tileDesc: 'Paprsky světla pronikají šerem podzemní zahrady.',
  },
  ParalyticGas: {
    tileDesc: 'Víří zde oblak paralyzujícího plynu.',
  },
  SacrificialFire: {
    worthy: '„Tvá oběť je důstojná...“ ',
    unworthy: '„Tvá oběť není důstojná...“ ',
    reward: '„Tvá oběť je důstojná a ty rovněž!“ ',
    tileDesc:
      'Hoří zde obětní oheň. Každý tvor, kterého se tento oheň dotkne, je označen jako oběť pro duchy kobky.',
  },
  Marked: {
    name: 'Označení k oběti',
  },
  ToxicGas: {
    tileDesc: 'Víří zde zelenavý oblak toxického plynu.',
    died: 'Zabil tě toxický plyn...',
  },
  WaterOfAwareness: {
    procced:
      'Jakmile se napiješ, cítíš, jak ti do mysli proudí vědění. Teď víš všechno o svém vybavení. Také vnímáš všechny předměty na podlaží a znáš všechna jeho tajemství.',
    tileDesc:
      'Z vody této studny vyzařuje síla vědění. Napij se z ní a odhalíš všechna tajemství svého vybavení.',
  },
  WaterOfHealth: {
    procced: 'Během toho, co piješ, cítíš, jak se všechny tvé rány zcela hojí.',
    tileDesc:
      'Z vody této studny vyzařuje síla zdraví. Napij se z ní, zahojíš si rány a utišíš hlad.',
  },
  WaterOfTransmutation: {
    procced: 'Během toho, co piješ, cítíš, jak se v tobě něco mění.',
    tileDesc:
      'Z vody této studny vyzařuje síla proměny. Vhoď do studny předmět a promění se v něco jiného.',
  },
  Web: {
    tileDesc: 'Všechno je tu pokryto hustou pavučinou.',
  },
} satisfies Translation<typeof en, 'cs'>;
