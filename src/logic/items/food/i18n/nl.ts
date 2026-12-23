// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: 'gegrild vlees !chargrilled vertaald als geflambeerd',
    info: 'Het ziet er uit als een fatsoenlijke steak.',
  },
  Food: {
    eaten: 'Dat voedsel smaakte heerlijk!',
    name: 'voedselrantsoen',
    info: 'Niets bijzonders: gedroogd vlees, wat koekjes - dat soort dingen.',
  },
  FrozenCarpaccio: {
    name: 'bevroren carpaccio',
    invisible: 'Je ziet je handen voor je ogen verdwijnen!',
    harden: 'Je voelt je huid harder worden!',
    refresh: 'Verfrissend!',
    better: 'Je voelt je beter!',
    info: 'Het is een stuk bevroren rauw vlees. De enige manier om het te eten is er dunne plakjes van te snijden. En zo is het verrassend lekker.',
  },
  MysteryMeat: {
    name: 'mysterieus vlees',
    eaten: 'Dat eten smaakte... vreemd.',
    hot: 'Ah, het is heet!!',
    legs: 'Je kunt je benen niet meer voelen!',
    notWell: 'Je voelt je niet zo goed.',
    stuffed: 'Je zit vol.',
    info: 'Eet op eigen risico!',
  },
  OverpricedRation: {
    name: 'te duur voedselrantsoen',
    eaten: 'Dat eten smaakte oké.',
    info: 'Het ziet eruit als een standaard voedselrantsoen maar dan kleiner.',
  },
  Pasty: {
    name: 'pastei',
    info: 'Dit is een echte Cornische pastei met de traditionele vulling van rundvlees en aardappel.',
  },
} satisfies Translation<typeof en, 'nl'>;
