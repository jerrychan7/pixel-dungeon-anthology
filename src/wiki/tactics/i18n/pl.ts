import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    '„{rules}” wymieniają, co robią reguły gry. „{advice}” to własne sugestie tej Wiki, wynikające z tych zasad; każda podaje powód z linkiem do miejsca, gdzie zapisany jest dany fakt.',
  rules: 'Zasady',
  advice: 'Porady',
  newcomer: 'Ten ekran to dla ciebie nowość? Najpierw przeczytaj: {screen} i {controls}.',
  spoilerBosses: 'Ta strona pokazuje, jak zachowuje się każdy boss i jak z nim walczyć.',
  spoilerRegions: 'Ta strona pokazuje zagrożenia, zadania i bossów każdego regionu.',
  boss: 'Boss',
  immune: 'Całkowita odporność',
  resists: 'Częściowa odporność',
  effect: {
    Paralysis: 'paraliż',
    Terror: 'przerażenie',
    Sleep: 'kołysanka',
    Poison: 'trucizna',
    Burning: 'ogień',
    ToxicGas: 'toksyczny gaz',
  },
} satisfies WikiTranslation<typeof en>;
