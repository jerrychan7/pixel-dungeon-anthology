import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    '«{rules}» — те, що роблять правила гри. «{advice}» — власні пропозиції цієї вікі, виведені з тих правил; кожна наводить причину з посиланням на місце, де записано факт.',
  rules: 'Правила',
  advice: 'Поради',
  newcomer: 'Екран тобі ще незнайомий? Спершу прочитай: {screen}, {controls}.',
  spoilerBosses: 'На цій сторінці показано, як поводиться кожен бос і як із ним битися.',
  spoilerRegions: 'На цій сторінці показано небезпеки, завдання та босів кожного регіону.',
  boss: 'Бос',
  immune: 'Імунітет',
  resists: 'Опір',
  effect: {
    Paralysis: 'параліч',
    Terror: 'жах',
    Sleep: 'колискова',
    Poison: 'отрута',
    Burning: 'вогонь',
    ToxicGas: 'токсичний газ',
  },
} satisfies WikiTranslation<typeof en>;
