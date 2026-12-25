import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: '職業',
  knows: '最初から識別',
  nothing: 'なし',
  potion: 'ポーション',
  thrown: '見える場所に投げた場合',
  yes: '識別される',
  no: '未識別のまま',
  onlyGas: 'ガスを消すか、効果範囲にいる場合のみ識別',
  upgradeLevel: '強化値',
  weapon: '武器',
  armor: '鎧',
  ring: '指輪',
  wand: '杖',
} satisfies WikiTranslation<typeof en>;
