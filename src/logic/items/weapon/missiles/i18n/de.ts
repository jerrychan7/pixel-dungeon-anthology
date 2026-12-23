// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: 'Bumerang',
    info: 'Wenn diese flach-gekrümmte Waffe auf den Feind geworfen wird, kehrt sie wieder in die Hand des Werfers zurück.',
  },
  CurareDart: {
    name: 'Lähmender Pfeil',
  },
  Dart: {
    name: 'Wurfpfeil',
  },
  IncendiaryDart: {
    name: 'Brand-Wurfpfeil',
    info: 'Jede dieser Pfeilspitzen ist dafür gemacht, solange in einem Gegner zu verweilen, bis dieser in hellen Flammen aufgeht.',
  },
  Javelin: {
    name: 'Wurfspeer',
  },
  MissileWeapon: {
    title: 'Fernkampfwaffe',
    yes: 'Ja, ich weiß was ich tue.',
    no: 'Nein, ich habe meine Meinung geändert.',
    sure: 'Willst du es wirklich als Nahkampfwaffe ausrüsten?',
    average: '\n\nDer durchschnittliche Schaden dieser Waffe ist {damage} punkte pro Treffer. ',
    encumbered:
      'Aufgrund deiner unzulänglichen Stärke sind die Angriffsgenauigkeit und -geschwindigkeit des {name} verringert.',
    strong:
      'Aufgrund deiner übermäßigen Stärke sind die Angriffsgenauigkeit und -geschwindigkeit des {name} erhöht.',
    held: '\n\nDu hast dein {name} ausgerüstet.',
  },
  Shuriken: {
    name: 'Wurfstern',
  },
  Tamahawk: {
    name: 'Tomahawk',
  },
} satisfies Translation<typeof en, 'de'>;
