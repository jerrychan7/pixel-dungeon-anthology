// pl 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: 'Ten przedmiot ({name}) to broń biała klasy {tier}. ',
      upgraded: 'Ten przedmiot ({name}) to ulepszona broń biała klasy {tier}. ',
      degraded: 'Ten przedmiot ({name}) to zdegradowana broń biała klasy {tier}. ',
      broken: 'Ten przedmiot ({name}) to zepsuta broń biała klasy {tier}. ',
    },
    damage: 'Zadaje średnio {damage} punktów obrażeń na cios. ',
    typicalDamage:
      'Zwykle zadaje średnio {damage} punktów obrażeń na cios i wymaga {str} punktów siły. ',
    tooHeavy: 'Ta broń prawdopodobnie jest dla ciebie za ciężka. ',
    balance: {
      fast: 'To dość szybka broń. ',
      slow: 'To dość powolna broń. ',
      accurate: 'To raczej celna broń. ',
      inaccurate: 'To dość niecelna broń. ',
      fastAccurate: 'To dość szybka i celna broń. ',
      fastInaccurate: 'To dość szybka, ale niecelna broń. ',
      slowAccurate: 'To dość powolna, ale celna broń. ',
      slowInaccurate: 'To dość powolna i niecelna broń. ',
    },
    balancedSpeed: 'Wyważono ją, by była szybsza. ',
    balancedAccuracy: 'Wyważono ją, by była celniejsza. ',
    enchanted: 'Spoczywa na niej zaklęcie.',
    encumbered:
      '\n\nMasz za mało siły, więc celność i szybkość ataku tą bronią ({name}) są mniejsze.',
    strong: '\n\nDzięki nadmiarowi siły atak tą bronią ({name}) zadaje większe obrażenia.',
    held: '\n\nTrzymasz w pogotowiu: {name}.',
    heldCursed:
      '\n\nTrzymasz w pogotowiu: {name}. Ciąży na tym klątwa, więc nie da się tego wypuścić z rąk.',
    lurking: '\n\nWyczuwasz złowrogą magię czającą się w tym przedmiocie ({name}).',
  },
  BattleAxe: {
    name: 'topór bojowy',
    info: 'Ogromna stalowa głowica tego topora nadaje każdemu ciosowi wielki impet.',
  },
  Dagger: {
    name: 'sztylet',
    info: 'Zwykły żelazny sztylet z wytartą drewnianą rękojeścią.',
  },
  Glaive: {
    name: 'glewia',
    info: 'Broń drzewcowa z ostrzem miecza osadzonym na końcu drąga.',
  },
  Knuckles: {
    name: 'kastet',
    info: 'Kawałek żelaza ukształtowany tak, by pasował na knykcie.',
  },
  Longsword: {
    name: 'miecz półtoraręczny',
    info: 'To ogromne ostrze zadaje ciężkie rany, wkładając cały swój ciężar w każde cięcie.',
  },
  Mace: {
    name: 'buława',
    info: 'Żelazna głowica tej broni zadaje znaczne obrażenia.',
  },
  Quarterstaff: {
    name: 'pałka',
    info: 'Pałka wykonana z twardego drewna, jej końce pokryte są żelazem.',
  },
  ShortSword: {
    selectWeapon: 'Wybierz broń do ulepszenia',
    reforged: 'Przekuwasz krótki miecz, by ulepszyć przedmiot: {item}',
    notBoomerang: 'Bumerangu nie da się tak ulepszyć',
    name: 'krótki miecz',
    info: 'Rzeczywiście dość krótki, ledwie kilka cali dłuższy od sztyletu.',
  },
  Spear: {
    name: 'włócznia',
    info: 'Smukłe drewniane drzewce zakończone zaostrzonym żelazem.',
  },
  Sword: {
    name: 'miecz',
    info: 'Ostra jak brzytwa stalowa klinga lśni pokrzepiająco.',
  },
  WarHammer: {
    name: 'młot bitewny',
    info: 'Niewiele stworzeń wytrzyma miażdżący cios tej ogromnej bryły ołowiu i stali, ale skutecznie włada nią tylko najsilniejszy śmiałek.',
  },
} satisfies Translation<typeof en, 'pl'>;
