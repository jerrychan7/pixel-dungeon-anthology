// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: 'rostita viando',
    info: 'Ĝi aspektas kiel bongusta viandotranĉaĵo.',
  },
  Food: {
    eaten: 'Tiu ĉi manĝaĵo estis bongusta!',
    name: 'porcio de manĝaĵo',
    info: 'Nenio nekutima tie ĉi: sekigita viando, kelkaj biskvitoj – kaj simile.',
  },
  FrozenCarpaccio: {
    name: 'glaciigita karpaĉo',
    invisible: 'Vi rimarkis, ke viaj manoj iĝis nevideblaj!',
    harden: 'Vi sentas, ke via haŭto malmoliĝas!',
    refresh: 'Refreŝiĝo!',
    better: 'Vi sentas vin pli bone!',
    info: 'Ĝi estas peco da glaciigita kruda viando. Ĝin manĝi eblas nur tranĉante maldikajn tranĉaĵojn. Kaj tiel ĝi estas surprize bona.',
  },
  MysteryMeat: {
    name: 'mistera viando',
    eaten: 'Tiu ĉi manĝaĵo gustis… kurioze.',
    hot: 'Ho ve, ĝi varmegas!',
    legs: 'Vi ne sentas viajn gambojn!',
    notWell: 'Vi ne sentiĝas bone.',
    stuffed: 'Vi estas satega.',
    info: 'Manĝu ĝin nur sub via risko!',
  },
  OverpricedRation: {
    name: 'trokosta manĝoporcio',
    eaten: 'Tiu ĉi manĝaĵo estis akceptebla.',
    info: 'Ĝi aspektas ekzakte same kiel norma porcio de manĝaĵo, sed estas malpli granda.',
  },
  Pasty: {
    name: 'pasteĉo',
    info: 'Ĉi tio estas aŭtenta kornvala pasteĉo kun tradicia farĉo el bovaĵo kaj terpomo.',
  },
} satisfies Translation<typeof en, 'eo'>;
