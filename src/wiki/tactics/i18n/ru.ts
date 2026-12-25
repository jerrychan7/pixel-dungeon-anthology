import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    '«{rules}»: то, что происходит по правилам игры. «{advice}»: предложения самой вики, выведенные из этих правил; у каждого совета названа причина со ссылкой на место, где записан этот факт.',
  rules: 'Правила',
  advice: 'Советы',
  newcomer: 'Впервые видишь этот экран? Сначала прочитай: {screen}, {controls}.',
  spoilerBosses: 'Эта страница раскрывает, как ведёт себя каждый босс и как с ним сражаться.',
  spoilerRegions: 'Эта страница раскрывает опасности, задания и боссов каждого региона.',
  boss: 'Босс',
  immune: 'Иммунитет',
  resists: 'Сопротивление',
  effect: {
    Paralysis: 'паралич',
    Terror: 'ужас',
    Sleep: 'колыбельная',
    Poison: 'яд',
    Burning: 'огонь',
    ToxicGas: 'токсичный газ',
  },
} satisfies WikiTranslation<typeof en>;
