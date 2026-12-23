// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: 'Getta questo seme dove vuoi far crescere questa pianta: {plant}.\n\n{desc}',
    seedOf: 'seme di {plant}',
  },
  Dreamweed: {
    name: 'Erbasogno',
    desc: "Quando la si tocca, l'erbasogno secerne una scintillante nube di gas che confonde.",
  },
  Earthroot: {
    name: 'Radicaterra',
    desc: 'Quando una creatura tocca una radicaterra, le radici le creano attorno una sorta di armatura naturale.',
  },
  EarthrootArmor: {
    name: 'armatura vegetale',
  },
  Fadeleaf: {
    name: 'Fiocafoglia',
    desc: 'Toccare una fiocafoglia teletrasporterà qualunque creatura in un posto a caso nel piano attuale.',
  },
  Firebloom: {
    name: 'Fuocofiore',
    desc: 'Quando qualcosa tocca un fuocofiore, scoppia in fiamme.',
  },
  Icecap: {
    name: 'Calotta glaciale',
    desc: 'Quando la si tocca, la calotta glaciale emette un polline che congela tutto ciò che ha vicino.',
  },
  Rotberry: {
    name: 'Baccamarcia',
    desc: 'Le bacche di questo arbusto hanno il sapore di una dolce, dolce morte.',
    roar: 'Il seme emette un boato che risuona per tutto il dungeon!',
  },
  Sorrowmoss: {
    name: 'Tristemuschio',
    desc: 'Un tristemuschio è un fiore (non un muschio) con petali taglienti come rasoi, ricoperti da un veleno mortale.',
  },
  Sungrass: {
    name: 'Erbasole',
    desc: "L'erbasole è rinomata per le proprietà curative della sua linfa. !errori grammaticali",
  },
  SungrassHealth: {
    name: 'guarigione erboristica',
  },
} satisfies Translation<typeof en, 'it'>;
