// 波兰语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 pl.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: 'Kryształowa skrzynia',
    inside:
      'W środku widać przedmiot ({item}), ale do otwarcia skrzyni potrzebny jest złoty klucz.',
    unknown: 'Nie wiesz, co tam jest.',
    nothing: 'Tu nic nie ma.',
    sale: 'NA SPRZEDAŻ: {item} - {price} złota',
    chest: 'Skrzynia',
    lockedChest: 'Zamknięta skrzynia',
    tomb: 'Grób',
    skeleton: 'Szczątki szkieletu',
    wontKnow: 'Zawartość poznasz dopiero po otwarciu!',
    owner:
      'Ten antyczny grób może zawierać coś użytecznego, ale jego właściciel z pewnością jest przeciwny sprawdzaniu go.',
    remains:
      'To jest wszystko, co pozostało po jednym z twoich poprzedników. Może warto go sprawdzić, by znaleźć coś wartościowego.',
    needKey: 'Zawartość poznasz dopiero po otwarciu! Do tego potrzebny jest złoty klucz.',
    mobStatus: '{status}.',
  },
  heroSheet: {
    title: '{className}, poziom {level}',
  },
} satisfies Translation<typeof en, 'pl'>;
