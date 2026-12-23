// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: 'Krystalová truhla',
    inside: 'Uvnitř vidíš: {item}. K otevření truhly ale potřebuješ zlatý klíč.',
    unknown: 'Nevíš, co tam je.',
    nothing: 'Nic tu není.',
    sale: 'NA PRODEJ: {item} - {price} zl.',
    chest: 'Truhla',
    lockedChest: 'Zamčená truhla',
    tomb: 'Hrobka',
    skeleton: 'Kosterní pozůstatky',
    wontKnow: 'Nedozvíš se, co je uvnitř, dokud ji neotevřeš!',
    owner:
      'Tato starobylá hrobka může obsahovat něco užitečného, ale její majitel rozhodně nebude souhlasit s prozkoumáním.',
    remains:
      'Tohle je vše, co zbylo z jednoho z tvých předchůdců. Možná by stálo za to podívat se tu po cennostech.',
    needKey:
      'Nebudeš vědět, co je uvnitř, dokud ji neotevřeš! Ale na otevření budeš potřebovat zlatý klíč.',
    mobStatus: '{status}.',
  },
  heroSheet: {
    title: '{className} - Úroveň {level}',
  },
} satisfies Translation<typeof en, 'cs'>;
