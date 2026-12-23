// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: 'ŝlosilringo',
    info: 'Ĉi tiu kupra ŝlosilringo permesas teni ĉiujn viajn ŝlosilojn aparte de la ceteraj posedaĵoj.',
  },
  ScrollHolder: {
    name: 'skribrulaĵujo',
    info: 'En ĉi tiun tubforman ujon vi povas meti ajnan nombron da skribrulaĵoj. Ĝi ŝparas lokon en la dorsosako kaj protektas la skribrulaĵojn kontraŭ fajro.',
  },
  SeedPouch: {
    name: 'semosaketo',
    info: 'En ĉi tiu malgranda velura saketo vi povas konservi ajnan nombron da semoj. Tre oportune.',
  },
  WandHolster: {
    name: 'vergujo',
    info: 'Ĉi tiu svelta ujo estas farita el la ledo de iu ekzotika besto. Ĝi permesas kompakte porti ĝis {size} vergojn.',
  },
} satisfies Translation<typeof en, 'eo'>;
