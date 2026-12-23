// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: 'Dobd ezt a magot oda, ahol ezt a növényt szeretnéd termeszteni: {plant}.\n\n{desc}',
    seedOf: '{plant} magja',
  },
  Dreamweed: {
    name: 'álomfű',
    desc: 'Ha valami hozzáér az álomfűhöz, az zavaró gáz csillogó felhőjét bocsátja ki.',
  },
  Earthroot: {
    name: 'földgyökér',
    desc: 'Amikor egy lény hozzáér a földgyökérhez, annak gyökerei egyfajta természetes páncélt képeznek körülötte.',
  },
  EarthrootArmor: {
    name: 'gyógynövénypáncél',
  },
  Fadeleaf: {
    name: 'illólevél',
    desc: 'Bármely lényt, amely megérinti az illólevelet, az adott emelet egy véletlenszerű pontjára teleportálja.',
  },
  Firebloom: {
    name: 'tűzvirág',
    desc: 'Ami hozzáér a tűzvirághoz, az lángra lobban.',
  },
  Icecap: {
    name: 'jégsüveg',
    desc: 'Érintésre a jégsüveg virágport bocsát ki, amely mindent megfagyaszt a közelében.',
  },
  Rotberry: {
    name: 'mállóbogyó',
    desc: 'Ennek a bokornak a bogyói édesek, édesek, mint a halál.',
    roar: 'A mag üvöltést hallat, amely az egész kazamatában visszhangzik!',
  },
  Sorrowmoss: {
    name: 'szomorúmoha',
    desc: 'A szomorúmoha valójában egy virág (nem moha), halálos méreggel borított, borotvaéles szirmokkal.',
  },
  Sungrass: {
    name: 'napfű',
    desc: 'A napfű ismert a nedvének gyógyító tulajdonságáról.',
  },
  SungrassHealth: {
    name: 'növényi gyógyulás',
  },
} satisfies Translation<typeof en, 'hu'>;
