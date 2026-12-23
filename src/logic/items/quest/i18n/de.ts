// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  CorpseDust: {
    name: 'Leichenstaub',
    info: 'Dieser Ball aus Leichenstaub unterscheidet sich äußerlich nicht von einem normalen Staubball. Warum auch immer, weißt du, dass du diesen Ball so schnell wie möglich loswerden solltest.',
  },
  DarkGold: {
    name: 'Dunkelgold-Erz',
    info: 'Dieses Metall wird aufgrund seiner Farbe Dunkelgold genannt (es unterscheidet sich nicht von normalem Gold), doch es schmilzt, wenn es dem Sonnenlicht ausgesetzt wird, was es auf der Oberfläche absolut nutzlos macht.',
  },
  DriedRose: {
    name: 'Vertrocknete Rose',
    info: 'Die Rose ist längst vertrocknet, hat aber irgendwie noch alle Blütenblätter.',
  },
  DwarfToken: {
    name: 'Zwergenmünze',
    info: 'Viele Zwerge und einige ihrer größten Kreationen trugen diese kleinen Metallstücke mit unbekanntem Verwendungszweck mit sich. Vielleicht ist das Schmuck, oder eine Art Ausweis? Zwerge sind und bleiben eigenartig.',
  },
  PhantomFish: {
    name: 'Phantomfisch',
    invisible: 'Du siehst, wie deine Hände unsichtbar werden!',
    info: 'Diesen winzigen durchscheinenden Fisch kann man an der Luft kaum sehen. Im Wasser wird er praktisch unsichtbar.',
  },
  Pickaxe: {
    noVein: 'Es gibt keine Goldader in der Nähe.',
    name: 'Spitzhacke',
    info: 'Ein großes, stabiles Werkzeug zum Zerschlagen von Gestein. Wahrscheinlich lässt es sich auch als Waffe benutzen.',
  },
  RatSkull: {
    name: 'großer Rattenschädel',
    info: 'Es könnte eine schöne Trophäe sein, jedoch stinkt sie zu sehr, um sie an eine Wand zu hängen.',
  },
} satisfies Translation<typeof en, 'de'>;
