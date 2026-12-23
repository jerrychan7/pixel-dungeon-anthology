// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: 'Hoď toto semínko na místo, kde má vyrůst rostlina: {plant}.\n\n{desc}',
    seedOf: 'semínko: {plant}',
  },
  Dreamweed: {
    name: 'Snobýl',
    desc: 'Po doteku Snobýl vypustí třpytivý oblak matoucího plynu.',
  },
  Earthroot: {
    name: 'Kořeník',
    desc: 'Když se tvor dotkne Kořeníku, jeho kořeny kolem něj vytvoří jakousi přírodní zbroj.',
  },
  EarthrootArmor: {
    name: 'Rostlinná zbroj',
  },
  Fadeleaf: {
    name: 'Zmizolist',
    desc: 'Dotek kouzelné rostliny Zmizolistu teleportuje jakoukoli bytost na náhodné místo v rámci daného podlaží.',
  },
  Firebloom: {
    name: 'Ohnikvět',
    desc: 'Když se Ohnikvětu něco dotkne, vyšlehne z něj oheň.',
  },
  Icecap: {
    name: 'Leděnka',
    desc: 'Po doteku Leděnka vypustí pyl, který zmrazí všechno v okolí.',
  },
  Rotberry: {
    name: 'Hnilůvka',
    desc: 'Bobule tohoto keře chutnají jako sladká, přesladká smrt.',
    roar: 'Ze semínka se ozývá řev, který se rozléhá celou kobkou!',
  },
  Sorrowmoss: {
    name: 'Jedomech',
    desc: 'Jedomech je květina (nikoli mech) s okvětními plátky ostrými jako břitva, a navíc pokrytými nebezpečným jedem.',
  },
  Sungrass: {
    name: 'Slunná tráva',
    desc: 'Slunná tráva je proslulá léčivými vlastnostmi své mízy.',
  },
  SungrassHealth: {
    name: 'Rostlinné léčení',
  },
} satisfies Translation<typeof en, 'cs'>;
