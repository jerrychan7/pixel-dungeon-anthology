// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  CorpseDust: {
    name: 'Mrtvolný prach',
    info: 'Chuchvalec mrtvolného prachu se navenek od obyčejného prachu neliší. Nějak ale víš, že je lepší se ho co nejdřív zbavit.',
  },
  DarkGold: {
    name: 'temná zlatá ruda',
    info: 'Tento kov se neoznačuje jako temný kvůli barvě (neliší se od obyčejného zlata), ale protože na denním světle taje, takže je na povrchu k ničemu.',
  },
  DriedRose: {
    name: 'Suchá růže',
    info: 'Růže už dávno uschla, ale nějakým způsobem si uchovala všechny okvětní lístky.',
  },
  DwarfToken: {
    name: 'Trpasličí žeton',
    info: 'Mnoho trpaslíků a některé z jejich větších výtvorů u sebe nosí malý kousek kovu neznámého účelu. Možná je to šperk nebo nějaký způsob prokázání identity. Trpaslíci jsou zvláštní.',
  },
  PhantomFish: {
    name: 'přízračná ryba',
    invisible: 'Ruce ti zmizely před očima!',
    info: 'Tuto maličkou průsvitnou rybku je na vzduchu sotva vidět. Ve vodě je prakticky neviditelná.',
  },
  Pickaxe: {
    noVein: 'Poblíž není žádná žíla temného zlata k těžbě',
    name: 'Krumpáč',
    info: 'Velký a pevný nástroj na rozbíjení skal. Nejspíš se dá použít i jako zbraň.',
  },
  RatSkull: {
    name: 'Lebka obří krysy',
    info: 'Mohla by to být pěkná lovecká trofej, ale na zavěšení na zeď příliš zapáchá.',
  },
} satisfies Translation<typeof en, 'cs'>;
