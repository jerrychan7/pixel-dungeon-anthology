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
    info: 'Diese fiesen kleinen Pfeile machen nicht viel Schaden, können das Ziel aber lähmen, sodass es eine Weile hilflos und reglos bleibt.',
  },
  Dart: {
    name: 'Wurfpfeil',
    info: 'Diese einfachen Metallspitzen sind so gewichtet, dass sie gerade fliegen und ihre Beute mit einem Schlenker des Handgelenks stechen.',
  },
  IncendiaryDart: {
    name: 'Brand-Wurfpfeil',
    info: 'Jede dieser Pfeilspitzen ist dafür gemacht, solange in einem Gegner zu verweilen, bis dieser in hellen Flammen aufgeht.',
  },
  Javelin: {
    name: 'Wurfspeer',
    info: 'Dieses Stück Metall ist so gewichtet, dass die Spitze beim Flug durch die Luft stets vorn bleibt.',
  },
  MissileWeapon: {
    title: 'Fernkampfwaffe',
    yes: 'Ja, ich weiß was ich tue.',
    no: 'Nein, ich habe meine Meinung geändert.',
    sure: 'Willst du es wirklich als Nahkampfwaffe ausrüsten?',
    average: '\n\nDer durchschnittliche Schaden dieser Waffe beträgt {damage} Punkte pro Treffer. ',
    encumbered:
      'Deine Stärke reicht nicht aus, daher sind Genauigkeit und Tempo deiner Angriffe mit dieser Waffe verringert: {name}.',
    strong:
      'Dank deiner überschüssigen Stärke ist der Schaden deiner Angriffe mit dieser Waffe erhöht: {name}.',
    held: '\n\nIn deiner Hand: {name}.',
  },
  Shuriken: {
    name: 'Wurfstern',
    info: 'Sternförmige Metallstücke mit rasiermesserscharfen Klingen richten beim Treffen erheblichen Schaden an. Man kann sie in sehr schneller Folge werfen.',
  },
  Tamahawk: {
    name: 'Tomahawk',
    info: 'Diese Wurfaxt ist nicht allzu schwer, braucht aber dennoch viel Stärke, um wirksam eingesetzt zu werden.',
  },
} satisfies Translation<typeof en, 'de'>;
