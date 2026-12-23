// 德语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 de.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: 'Kristalltruhe',
    inside:
      'Du siehst darin: {item}. Zum Öffnen der Truhe brauchst du aber einen goldenen Schlüssel.',
    unknown: 'Du weißt nicht, was sich hier befindet.',
    nothing: 'Hier ist nichts.',
    sale: 'ZU VERKAUFEN: {item} - {price}g',
    chest: 'Truhe',
    lockedChest: 'Verschlossene Truhe',
    tomb: 'Grabmal',
    skeleton: 'Gebeine',
    wontKnow: 'Du kennst den Inhalt nicht, bis du es geöffnet hast!',
    owner:
      'Dieses uralte Grabmal könnte etwas nützliches beinhalten, doch sein Besitzer hätte sicherlich etwas dagegen, wenn du sein Grab plünderst.',
    remains:
      'Das hier ist alles, was noch von deinem Vorgänger übrig ist. Vielleicht lässt sich hier etwas Wertvolles finden.',
    needKey:
      'Du erfährst erst, was darin ist, wenn du sie öffnest! Dafür brauchst du aber einen goldenen Schlüssel.',
    mobStatus: '{status}.',
  },
  heroSheet: {
    title: 'Stufe {level} {className}',
  },
} satisfies Translation<typeof en, 'de'>;
