// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Affection: {
    name: '{item} pesona',
  },
  AntiEntropy: {
    name: '{item} anti-entropi',
  },
  AutoRepair: {
    name: '{item} pembaikan automatik',
  },
  Bounce: {
    name: '{item} lantunan',
  },
  Displacement: {
    name: '{item} sesaran',
  },
  Entanglement: {
    name: '{item} belitan',
  },
  Metabolism: {
    name: '{item} metabolisme',
  },
  Multiplicity: {
    name: '{item} penggandaan',
  },
  Potential: {
    name: '{item} potensi',
  },
  Stench: {
    name: '{item} berbau busuk',
  },
  Viscosity: {
    name: '{item} kelikatan',
    status: 'ditangguh {damage}',
    deferred: 'Kecederaan tertangguh ({damage})',
    killed: 'Sihir kelikatan telah membunuh anda...',
  },
} satisfies Translation<typeof en, 'ms'>;
