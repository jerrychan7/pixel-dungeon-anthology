import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: 'Клас',
  knows: 'Знає з початку',
  nothing: 'нічого',
  potion: 'Зілля',
  thrown: 'Кинуте на видноті',
  yes: 'розпізнається',
  no: 'лишається невідомим',
  onlyGas: 'лише якщо прибирає газ або ти в зоні його дії',
  upgradeLevel: 'Рівень',
  weapon: 'Зброя',
  armor: 'Обладунок',
  ring: 'Перстень',
  wand: 'Паличка',
} satisfies WikiTranslation<typeof en>;
