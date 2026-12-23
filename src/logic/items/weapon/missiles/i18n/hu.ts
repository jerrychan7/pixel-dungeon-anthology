// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: 'bumeráng',
    info: 'Miután megdobsz egy ellenséget ezzel a lapos, ívelt fa hajítószerszámmal, az visszatér a kezedbe.',
  },
  CurareDart: {
    name: 'kurárés dárda',
    info: 'Ezek a gonosz kis dárdák nem sebeznek nagyot, de megbéníthatják a célpontot, amely egy ideig tehetetlen és mozdulatlan lesz.',
  },
  Dart: {
    name: 'dárda',
    info: 'Ezek az egyszerű fémtüskék úgy vannak kisúlyozva, hogy egyenesen repüljenek, és egy csuklómozdulattal megszúrják a prédát.',
  },
  IncendiaryDart: {
    name: 'gyújtódárda',
    info: 'E dárdák tüskéje arra való, hogy a célpontba fúródjon, miközben a szárukra szíjazott instabil vegyületek ragyogó lángra lobbannak.',
  },
  Javelin: {
    name: 'gerely',
    info: 'Ez a fémrúd úgy van kisúlyozva, hogy repülés közben a hegyén lévő tüske maradjon elöl.',
  },
  MissileWeapon: {
    title: 'Hajítófegyver',
    yes: 'Igen, tudom, mit csinálok',
    no: 'Nem, meggondoltam magam',
    sure: 'Tényleg közelharci fegyverként akarod a kezedbe venni?',
    average: '\n\nEnnek a fegyvernek az átlagos sebzése {damage} pont ütésenként. ',
    encumbered:
      'A kevés erőd miatt ezzel a fegyverrel ({name}) pontatlanabbul és lassabban támadsz.',
    strong: 'A fölös erődnek köszönhetően ezzel a fegyverrel ({name}) nagyobbat sebzel.',
    held: '\n\nKészenlétben tartod ezt a fegyvert: {name}.',
  },
  Shuriken: {
    name: 'shuriken',
    info: 'Csillag alakú, borotvaéles pengéjű fémdarabok, amelyek találatkor jelentős sebzést okoznak. Nagyon gyorsan lehet őket hajigálni.',
  },
  Tamahawk: {
    name: 'tomahawk',
    info: 'Ez a dobóbárd nem olyan nehéz, de a hatékony használatához így is jelentős erő kell.',
  },
} satisfies Translation<typeof en, 'hu'>;
