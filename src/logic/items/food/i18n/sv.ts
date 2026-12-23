// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: 'charkgrillat kött',
    info: 'Det ser ut som en hyfsad biff.',
  },
  Food: {
    eaten: 'Den där maten smakade jättegott!',
    name: 'matranson',
    info: 'Inget märkvärdigt här: torkat kött, några kex - såna saker.',
  },
  FrozenCarpaccio: {
    name: 'Fryst carpaccio',
    invisible: 'Du ser dina händer bli osynliga!',
    harden: 'Du känner hur din hud hårdnar!',
    refresh: 'Uppfriskande!',
    better: 'Du känner dig bättre!',
    info: 'Det är en bit fryst rått kött. Det enda sättet att äta det är att skära tunna skivor av det. Och så är det förvånansvärt gott.',
  },
  MysteryMeat: {
    name: 'mysteriekött',
    eaten: 'Den där maten smakade... konstigt.',
    hot: 'Oj, vad det är varmt!',
    legs: 'Du kan inte känna dina ben!',
    notWell: 'Du mår inte bra.',
    stuffed: 'Du är proppmätt.',
    info: 'Ät på egen risk!',
  },
  OverpricedRation: {
    name: 'överprisad matranson',
    eaten: 'Den där maten smakade ok.',
    info: 'Det ser ut precis som en vanlig matranson men är mindre.',
  },
  Pasty: {
    name: 'paj',
    info: 'Det här är en äkta cornisk paj med traditionell fyllning av nötkött och potatis.',
  },
} satisfies Translation<typeof en, 'sv'>;
