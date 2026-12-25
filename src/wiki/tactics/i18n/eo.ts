import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    '“{rules}” listigas, kion faras la reguloj de la ludo. “{advice}” estas la proponoj de ĉi tiu Vikio mem, deduktitaj el tiuj reguloj; ĉiu donas sian kialon kun ligilo al la loko, kie la fakto estas skribita.',
  rules: 'Reguloj',
  advice: 'Konsiloj',
  newcomer: 'Ĉu la ekrano estas nova por vi? Unue legu: {screen} kaj {controls}.',
  spoilerBosses: 'Ĉi tiu paĝo montras, kiel ĉiu ĉefmonstro kondutas kaj kiel batali kontraŭ ĝi.',
  spoilerRegions: 'Ĉi tiu paĝo montras la danĝerojn, taskojn kaj ĉefmonstrojn de ĉiu regiono.',
  boss: 'Ĉefmonstro',
  immune: 'Imuneco',
  resists: 'Rezisto',
  effect: {
    Paralysis: 'paralizo',
    Terror: 'teruro',
    Sleep: 'dormkanto',
    Poison: 'veneno',
    Burning: 'fajro',
    ToxicGas: 'toksa gaso',
  },
} satisfies WikiTranslation<typeof en>;
