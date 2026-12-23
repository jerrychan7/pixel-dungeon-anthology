// pl 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: 'bumerang',
    info: 'Ten płaski, wygięty drewniany pocisk rzucony we wroga wraca do rąk rzucającego.',
  },
  CurareDart: {
    name: 'rzutka z kurarą',
    info: 'Te małe, wredne rzutki nie zadają wielkich obrażeń, ale mogą sparaliżować cel, który na pewien czas staje się bezbronny i nieruchomy.',
  },
  Dart: {
    name: 'strzałka',
    info: 'Te proste metalowe kolce są wyważone tak, by leciały prosto i kłuły ofiarę po jednym ruchu nadgarstka.',
  },
  IncendiaryDart: {
    name: 'rzutka zapalająca',
    info: 'Kolec każdej z tych rzutek ma wbić się w cel, a przytroczone do niej niestabilne związki wybuchają wtedy jasnym płomieniem.',
  },
  Javelin: {
    name: 'oszczep',
    info: 'Ten kawałek metalu wyważono tak, by w locie ostrze pozostawało z przodu.',
  },
  MissileWeapon: {
    title: 'Broń dystansowa',
    yes: 'Tak, wiem, co robię.',
    no: 'Nie, rozmyśliłem się',
    sure: 'Na pewno używać tego jako broni białej?',
    average: '\n\nŚrednie obrażenia tej broni to {damage} punktów na cios. ',
    encumbered: 'Masz za mało siły, więc celność i szybkość ataku tą bronią ({name}) są mniejsze.',
    strong: 'Dzięki nadmiarowi siły atak tą bronią ({name}) zadaje większe obrażenia.',
    held: '\n\nTrzymasz w pogotowiu: {name}.',
  },
  Shuriken: {
    name: 'shuriken',
    info: 'Metalowe gwiazdki o ostrych jak brzytwa ramionach zadają spore obrażenia. Można nimi rzucać bardzo szybko.',
  },
  Tamahawk: {
    name: 'tomahawk',
    info: 'Ten toporek do rzucania nie jest aż tak ciężki, ale do skutecznego użycia i tak trzeba sporej siły.',
  },
} satisfies Translation<typeof en, 'pl'>;
