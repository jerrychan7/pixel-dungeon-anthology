// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: 'Kristala kofro',
    inside: 'Ene vi vidas aĵon: {item}. Sed por malfermi la kofron vi bezonas oran ŝlosilon.',
    unknown: 'Vi ne scias kio estas tie ĉi.',
    nothing: 'Estas nenio ĉi tie.',
    sale: 'VENDATA: {item} - {price} or.',
    chest: 'Kofro',
    lockedChest: 'Ŝlosita kofro',
    tomb: 'Tombo',
    skeleton: 'Skeletaj restaĵoj',
    wontKnow: 'Vi ne scios pri ĝia enhavo antaŭ ol vi ĝin malfermos!',
    owner:
      'Tiu ĉi antikva tombo povas enhavi ion indan, sed ĝia posedanto certe ne kontentos pri tio.',
    remains: 'Nur tio ĉi restas post iu el viaj antaŭuloj. Eble estas inde serĉi tie valoraĵojn.',
    needKey:
      'Vi ne scios pri ĝia enhavo antaŭ ol vi ĝin malfermos! Tamen por malfermi ĝin, vi bezonas oran ŝlosilon.',
    mobStatus: '{status}.',
  },
  heroSheet: {
    title: '{className}, nivelo {level}',
  },
} satisfies Translation<typeof en, 'eo'>;
