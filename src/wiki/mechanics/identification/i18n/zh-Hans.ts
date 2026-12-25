import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: '职业',
  knows: '开局已鉴定',
  nothing: '什么都没鉴定',
  potion: '药剂',
  thrown: '扔在看得见的地方',
  yes: '能鉴定',
  no: '不能鉴定',
  onlyGas: '清掉了气体，或者你在它的范围里才能鉴定',
  upgradeLevel: '等级',
  weapon: '武器',
  armor: '护甲',
  ring: '戒指',
  wand: '法杖',
} satisfies WikiTranslation<typeof en>;
