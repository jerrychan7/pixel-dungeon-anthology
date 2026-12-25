import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    '「{rules}」列出遊戲規則的實際做法。「{advice}」是本 Wiki 根據這些規則得出的打法；每條都附理由，並連到記載該事實的地方。',
  rules: '規則',
  advice: '建議',
  newcomer: '還不熟悉畫面的話，先看{screen}和{controls}。',
  spoilerBosses: '本頁寫明了每個首領的行動方式和打法。',
  spoilerRegions: '本頁寫明了各區域的危險、任務和首領。',
  boss: '首領',
  immune: '免疫',
  resists: '抗性',
  effect: {
    Paralysis: '麻痺',
    Terror: '恐懼',
    Sleep: '催眠',
    Poison: '中毒',
    Burning: '燃燒',
    ToxicGas: '毒氣',
  },
} satisfies WikiTranslation<typeof en>;
