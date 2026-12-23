// pl 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify: 'Znasz już ten przedmiot ({item}) na tyle, by go zidentyfikować. To {result}.',
    unequipTitle: 'Zdejmij jeden pierścień',
    unequipMessage: 'Można nosić tylko dwa pierścienie naraz. Zdejmij jeden z założonych.',
    known: 'To {item}',
    tightens: '{item}: boleśnie zaciska się na twoim palcu',
    broken: '{item} (do naprawy)',
    unknownName: '{gem} pierścień',
    unknownInfo:
      'Ten {gem} pierścień zdobi duży klejnot lśniący w ciemności. Kto wie, jak zadziała po założeniu?',
    onFinger: '{desc}\n\nNosisz na palcu: {name}.',
    onFingerCursed:
      '{desc}\n\nNosisz na palcu: {name}. Ciąży na tym klątwa, więc nie da się tego zdjąć.',
    lurking: '{desc}\n\nWyczuwasz złowrogą magię czającą się w tym przedmiocie ({name}).',
    gems: {
      diamond: 'diamentowy',
      opal: 'opalowy',
      garnet: 'granatowy',
      ruby: 'rubinowy',
      amethyst: 'ametystowy',
      topaz: 'topazowy',
      onyx: 'onyksowy',
      tourmaline: 'turmalinowy',
      emerald: 'szmaragdowy',
      sapphire: 'szafirowy',
      quartz: 'kwarcowy',
      agate: 'agatowy',
    },
  },
  RingOfAccuracy: {
    name: 'pierścień celności',
    info: 'Ten pierścień zwiększa szansę trafienia wroga.',
  },
  RingOfDetection: {
    name: 'pierścień wykrywania',
    info: 'Ten pierścień pozwala zauważać ukryte sekrety - pułapki i tajne drzwi - bez tracenia czasu na szukanie. Zdegradowane pierścienie wykrywania przytępiają zmysły i utrudniają dostrzeganie sekretów nawet podczas aktywnego szukania.',
  },
  RingOfElements: {
    name: 'pierścień żywiołów',
    info: 'Ten pierścień daje odporność na różne żywioły, takie jak ogień, elektryczność, gazy itp. Skraca też czas działania negatywnych efektów.',
  },
  RingOfEvasion: {
    name: 'pierścień uników',
    info: 'Ten pierścień zwiększa szansę uniku przed atakiem wroga.',
  },
  RingOfHaggler: {
    name: 'pierścień targowania',
    info: 'Właściwie ten pierścień nie daje żadnego magicznego efektu, ale pokazuje sklepikarzom i handlarzom, że jego właściciel należy do Gildii Złodziei. Zwykle chętnie dają zniżkę w zamian za gwarancję chwilowej nietykalności. Ulepszenie go nie daje żadnych dodatkowych korzyści.',
  },
  RingOfHaste: {
    name: 'pierścień szybkości',
    info: 'Ten pierścień przyspiesza upływ czasu noszącego, dzięki czemu wszystkie czynności można wykonywać nieco szybciej.',
  },
  RingOfHerbalism: {
    name: 'pierścień zielarstwa',
    info: 'Ten pierścień zwiększa szansę zebrania rosy i nasion z podeptanej trawy.',
  },
  RingOfMending: {
    name: 'pierścień regeneracji',
    info: 'Ten pierścień wzmacnia zdolności regeneracyjne ciała, przyspieszając odzyskiwanie utraconego zdrowia. Zdegradowane pierścienie osłabiają, a nawet wstrzymują naturalną regenerację.',
  },
  RingOfPower: {
    name: 'pierścień mocy',
    info: 'Twoje różdżki stają się potężniejsze w polu energii emanującym z tego pierścienia. Zdegradowane pierścienie mocy przeciwnie, osłabiają różdżki.',
  },
  RingOfSatiety: {
    name: 'pierścień sytości',
    info: 'Noszenie tego pierścienia sprawi, że możesz wytrzymać dłużej bez jedzenia. Zdegradowane pierścienie dadzą efekt odwrotny.',
  },
  RingOfShadows: {
    name: 'pierścień cieni',
    info: 'Gdy nosisz ten pierścień, wrogom trudniej cię zauważyć. Zdegradowane pierścienie cieni alarmują wrogów, którzy inaczej mogliby cię nie dostrzec.',
  },
  RingOfThorns: {
    name: 'pierścień cierni',
    info: 'Ten pierścień nie daje prawdziwych cierni, ale wróg, który cię atakuje, sam zostaje zraniony częścią zadanych przez siebie obrażeń. Ulepszenie go nie daje żadnych dodatkowych korzyści.',
  },
} satisfies Translation<typeof en, 'pl'>;
