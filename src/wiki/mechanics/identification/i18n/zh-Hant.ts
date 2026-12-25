import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: '職業',
  knows: '開局已鑑定',
  nothing: '無',
  potion: '藥劑',
  thrown: '扔在看得見的地方',
  yes: '會鑑定',
  no: '仍未鑑定',
  onlyGas: '只有清除了氣體，或你在它的範圍內才會鑑定',
  upgradeLevel: '等級',
  weapon: '武器',
  armor: '護甲',
  ring: '戒指',
  wand: '法杖',
} satisfies WikiTranslation<typeof en>;
