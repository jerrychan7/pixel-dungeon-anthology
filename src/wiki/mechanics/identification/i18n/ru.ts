import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: 'Класс',
  knows: 'Известно в начале',
  nothing: 'ничего',
  potion: 'Зелье',
  thrown: 'Брошено на виду',
  yes: 'распознаётся',
  no: 'остаётся неизвестным',
  onlyGas: 'только если убирает газ или ты в зоне его действия',
  upgradeLevel: 'Уровень',
  weapon: 'Оружие',
  armor: 'Броня',
  ring: 'Кольцо',
  wand: 'Палочка',
} satisfies WikiTranslation<typeof en>;
