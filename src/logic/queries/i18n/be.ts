// Беларуская。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 be.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: 'Крыштальны куфар',
    inside: 'Унутры відаць рэч: {item}. Але, каб адкрыць куфар, патрэбны залаты ключ.',
    unknown: 'Вы не ведаеце, што там знаходзіцца.',
    nothing: 'Тут нічога няма.',
    sale: 'ПРАДАЕЦЦА: {item} — {price} з.',
    chest: 'Куфар',
    lockedChest: 'Зачынены куфар',
    tomb: 'Магіла',
    skeleton: 'Куча костак',
    wontKnow: 'Вы не даведаецеся, што там, пакуль не адкрыеце!',
    owner:
      'У гэтай старажытнай магіле можа ляжаць нешта карыснае, але яе ўладальнік наўрад ці чакае гасцей.',
    remains:
      'Гэта ўсё, што засталося ад аднаго з вашых папярэднікаў. Мабыць, варта праверыць: раптам там ёсць нешта каштоўнае.',
    needKey:
      'Вы не даведаецеся, што там, пакуль не адкрыеце! Але для гэтага вам спатрэбіцца залаты ключ.',
    mobStatus: '{status}.',
  },
  heroSheet: {
    title: '{className}, узровень {level}',
  },
} satisfies Translation<typeof en, 'be'>;
