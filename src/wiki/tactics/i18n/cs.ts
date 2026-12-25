import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    '„{rules}“ uvádějí, co dělají herní pravidla. „{advice}“ jsou vlastní doporučení této wiki odvozená z těchto pravidel; každé uvádí svůj důvod s odkazem na místo, kde je ta skutečnost zapsaná.',
  rules: 'Pravidla',
  advice: 'Rady',
  newcomer: 'Neznáš ještě obrazovku? Nejdřív si přečti {screen} a {controls}.',
  spoilerBosses: 'Tato stránka ukazuje, jak se chová každý boss a jak s ním bojovat.',
  spoilerRegions: 'Tato stránka ukazuje nebezpečí, úkoly a bosse každé oblasti.',
  boss: 'Boss',
  immune: 'Imunita',
  resists: 'Odolnost',
  effect: {
    Paralysis: 'paralýza',
    Terror: 'hrůza',
    Sleep: 'ukolébání',
    Poison: 'otrava',
    Burning: 'oheň',
    ToxicGas: 'toxický plyn',
  },
} satisfies WikiTranslation<typeof en>;
