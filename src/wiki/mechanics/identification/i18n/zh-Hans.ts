import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: '职业',
  knows: '开局认识',
  nothing: '什么都不认识',
  potion: '药剂',
  thrown: '扔在看得见的地方',
  yes: '认出',
  no: '认不出',
  onlyGas: '清掉了气体，或者你在它的范围里才认出',
  upgradeLevel: '等级',
  weapon: '武器',
  armor: '护甲',
  ring: '戒指',
  wand: '法杖',
} satisfies WikiTranslation<typeof en>;
