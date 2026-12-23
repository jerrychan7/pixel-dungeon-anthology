// pl 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: 'grillowane mięso',
    info: 'Wygląda jak dobrze przyrządzony stek.',
  },
  Food: {
    eaten: 'To jedzenie smakowało wyśmienicie!',
    name: 'racja żywnościowa',
    info: 'Nic szczególnego: suszone mięso, trochę sucharów - takie tam.',
  },
  FrozenCarpaccio: {
    name: 'mrożone carpaccio',
    invisible: 'Twoje ręce stały się niewidzialne!',
    harden: 'Czujesz, że twoja skóra twardnieje!',
    refresh: 'Odświeżające!',
    better: 'Czujesz się znacznie lepiej!',
    info: 'To kawałek zamrożonego surowego mięsa. Da się go jeść tylko pokrojonego w cienkie plasterki. W tej postaci jest zaskakująco dobry.',
  },
  MysteryMeat: {
    name: 'tajemnicze mięso',
    eaten: 'To jedzenie smakowało... dziwnie.',
    hot: 'Aj, to jest gorące!',
    legs: 'Nie czujesz swoich nóg!',
    notWell: 'Nie czujesz się dobrze.',
    stuffed: 'Masz pełny brzuch.',
    info: 'Jesz na własną odpowiedzialność!',
  },
  OverpricedRation: {
    name: 'zdzierska racja żywnościowa',
    eaten: 'To jedzenie smakowało normalnie.',
    info: 'Wygląda dokładnie tak samo, jak standardowa racja żywnościowa, tyle że jest mniejsza.',
  },
  Pasty: {
    name: 'pasztecik',
    info: 'To prawdziwy kornwalijski pasztecik z tradycyjnym nadzieniem z wołowiny i ziemniaków.',
  },
} satisfies Translation<typeof en, 'pl'>;
