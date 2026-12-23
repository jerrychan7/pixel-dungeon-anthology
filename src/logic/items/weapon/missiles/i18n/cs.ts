// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: 'Bumerang',
    info: 'Po hození na nepřítele se tato plochá zahnutá dřevěná zbraň vrátí do rukou tomu, kdo ji hodil.',
  },
  CurareDart: {
    name: 'šipka s kurare',
    info: 'Tyto zákeřné šipky nezpůsobí velké poškození, ale mohou cíl paralyzovat, takže zůstane nějaký čas bezmocný a nehybný.',
  },
  Dart: {
    name: 'Šipka',
    info: 'Jednoduché kovové hroty vyvážené tak, aby letěly rovně a jedním švihnutím zápěstí bodly kořist.',
  },
  IncendiaryDart: {
    name: 'Zápalná šipka',
    info: 'Hrot každé z těchto šipek se zabodne do cíle, zatímco nestabilní směs připevněná podél ní vzplane jasným plamenem.',
  },
  Javelin: {
    name: 'Vrhací oštěp',
    info: 'Tento kus kovu je vyvážený tak, aby při letu vzduchem směřoval hrot stále dopředu.',
  },
  MissileWeapon: {
    title: 'Střelná zbraň',
    yes: 'Ano, vím, co dělám',
    no: 'Ne, rozmýšlím si to',
    sure: 'Opravdu si to chceš nasadit jako zbraň na blízko?',
    average: '\n\nPrůměrné poškození této zbraně je {damage} bodů za zásah. ',
    encumbered:
      'Protože nemáš dost síly, máš s touto zbraní ({name}) sníženou přesnost i rychlost útoku.',
    strong: 'Díky přebytečné síle máš s touto zbraní ({name}) zvýšené poškození.',
    held: '\n\n{name}: držíš tuto zbraň v pohotovosti.',
  },
  Shuriken: {
    name: 'Shuriken',
    info: 'Kusy kovu ve tvaru hvězdy s ostřím jako břitva způsobí při zásahu značné poškození. Dají se vrhat velmi rychle po sobě.',
  },
  Tamahawk: {
    name: 'Tomahavk',
    info: 'Tato vrhací sekera není tak těžká, ale k účinnému použití i tak vyžaduje značnou sílu.',
  },
} satisfies Translation<typeof en, 'cs'>;
