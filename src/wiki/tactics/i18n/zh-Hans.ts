import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    '“{rules}”是游戏本身的做法；“{advice}”是本 wiki 按这些规则推出的打法，每条都写着理由，理由链到记着这条事实的地方。',
  rules: '规则',
  advice: '建议',
  newcomer: '不熟悉界面，先看{screen}和{controls}。',
  spoilerBosses: '这一页写明了各个首领的行动和打法。',
  spoilerRegions: '这一页写明了各个区域的危险、任务和首领。',
  boss: '首领',
  immune: '免疫',
  resists: '抵抗',
  effect: {
    Paralysis: '麻痹',
    Terror: '恐惧',
    Sleep: '催眠',
    Poison: '中毒',
    Burning: '燃烧',
    ToxicGas: '毒气',
  },
} satisfies WikiTranslation<typeof en>;
