import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: '직업',
  knows: '처음부터 아는 것',
  nothing: '없음',
  potion: '물약',
  thrown: '보이는 곳에 던졌을 때',
  yes: '감정됨',
  no: '감정 안 됨',
  onlyGas: '가스를 없앴거나 당신이 범위 안에 있을 때만',
  upgradeLevel: '강화 수치',
  weapon: '무기',
  armor: '갑옷',
  ring: '반지',
  wand: '마법 막대',
} satisfies WikiTranslation<typeof en>;
