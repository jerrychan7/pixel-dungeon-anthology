import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    "« {rules} » indique ce que font les règles du jeu. « {advice} » présente les suggestions de ce wiki, tirées de ces règles ; chacune donne sa raison, avec un lien vers l'endroit où le fait est écrit.",
  rules: 'Règles',
  advice: 'Conseils',
  newcomer: "Vous découvrez l'écran ? Lisez d'abord ces pages : {screen}, {controls}.",
  spoilerBosses: 'Cette page montre comment se comporte chaque boss et comment le combattre.',
  spoilerRegions: 'Cette page montre les dangers, les quêtes et les boss de chaque région.',
  boss: 'Boss',
  immune: 'Immunités',
  resists: 'Résistances',
  effect: {
    Paralysis: 'paralysie',
    Terror: 'terreur',
    Sleep: 'berceuse',
    Poison: 'poison',
    Burning: 'feu',
    ToxicGas: 'gaz toxique',
  },
} satisfies WikiTranslation<typeof en>;
