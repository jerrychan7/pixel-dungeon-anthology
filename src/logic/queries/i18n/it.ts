// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: 'Forziere di cristallo',
    inside: "Dentro si vede un oggetto ({item}), ma per aprire il forziere serve una chiave d'oro.",
    unknown: 'Non sai cosa ci sia qui.',
    nothing: "Non c'è niente qui.",
    sale: 'IN VENDITA: {item} - {price}g',
    chest: 'Forziere',
    lockedChest: 'Forziere chiuso a chiave',
    tomb: 'Lapide',
    skeleton: 'Resti scheletrici',
    wontKnow: 'Non saprai cosa contiene finché non lo apri!',
    owner:
      'Questa tomba antica può contenere qualcosa di utile, ma il suo occupante di certo avrà qualcosa da ridire.',
    remains:
      'Questo è tutto ciò che rimane di uno dei tuoi predecessori. Forse vale la pena di controllare se vi è qualcosa di valore.',
    needKey:
      "Non saprai cosa contiene finché non lo apri! Ma per aprirlo ti serve una chiave d'oro.",
    mobStatus: '{status}.',
  },
  heroSheet: {
    title: '{className} di livello {level}',
  },
} satisfies Translation<typeof en, 'it'>;
