// pl 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: 'Rzuć to nasiono tam, gdzie ma wyrosnąć roślina: {plant}.\n\n{desc}',
    seedOf: 'nasiono: {plant}',
  },
  Dreamweed: {
    name: 'sennoziele',
    desc: 'Dotknięte sennoziele wydziela migoczącą chmurę dezorientującego gazu.',
  },
  Earthroot: {
    name: 'ziemiokorzeń',
    desc: 'Gdy istota dotknie ziemiokorzenia, jego korzenie tworzą wokół niej rodzaj naturalnego pancerza.',
  },
  EarthrootArmor: {
    name: 'zielna zbroja',
  },
  Fadeleaf: {
    name: 'znikoliść',
    desc: 'Dotknięcie znikoliścia przeteleportuje dowolną istotę do losowego miejsca na obecnym piętrze.',
  },
  Firebloom: {
    name: 'ogniokwiat',
    desc: 'Gdy tylko coś dotknie ogniokwiatu, od razu staje w płomieniach.',
  },
  Icecap: {
    name: 'szronogłówka',
    desc: 'Dotknięta szronogłówka wydziela pyłek, który zamraża wszystko w pobliżu.',
  },
  Rotberry: {
    name: 'gnilojagoda',
    desc: 'Jagody tego krzewu smakują jak słodka, słodziutka śmierć.',
    roar: 'Nasiono wydaje ryk, który niesie się echem po lochach!',
  },
  Sorrowmoss: {
    name: 'jadomech',
    desc: 'Jadomech jest kwiatem (nie mchem) z ostrymi jak brzytwa płatkami, pokrytymi zabójczym jadem.',
  },
  Sungrass: {
    name: 'słoneczna trawa',
    desc: 'Słoneczna trawa słynie z leczniczych właściwości swojego soku.',
  },
  SungrassHealth: {
    name: 'roślinne leczenie',
  },
} satisfies Translation<typeof en, 'pl'>;
