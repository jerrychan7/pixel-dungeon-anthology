import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    '「{rules}」はゲームのルールが実際にすることを並べたもの。「{advice}」はそのルールから導いた当Wiki独自の提案で、それぞれに理由と、根拠が書かれた場所へのリンクがある。',
  rules: 'ルール',
  advice: 'アドバイス',
  newcomer: '画面に慣れていなければ、先に{screen}と{controls}を読もう。',
  spoilerBosses: 'このページには、各ボスの行動と戦い方が書かれています。',
  spoilerRegions: 'このページには、各地域の危険、クエスト、ボスが書かれています。',
  boss: 'ボス',
  immune: '無効',
  resists: '耐性',
  effect: {
    Paralysis: '麻痺',
    Terror: '恐怖',
    Sleep: '催眠',
    Poison: '毒',
    Burning: '燃焼',
    ToxicGas: '毒ガス',
  },
} satisfies WikiTranslation<typeof en>;
