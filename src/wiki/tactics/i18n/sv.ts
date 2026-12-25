import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    '”{rules}” listar vad spelets regler gör. ”{advice}” är den här wikins egna förslag, utifrån de reglerna. Varje råd har ett skäl med en länk till den plats där faktan står.',
  rules: 'Regler',
  advice: 'Råd',
  newcomer: 'Är skärmen ny för dig? Läs {screen} och {controls} först.',
  spoilerBosses: 'Den här sidan visar hur varje boss beter sig och hur du slåss mot den.',
  spoilerRegions: 'Den här sidan visar farorna, uppdragen och bossarna i varje region.',
  boss: 'Boss',
  immune: 'Immun mot',
  resists: 'Motstånd mot',
  effect: {
    Paralysis: 'förlamning',
    Terror: 'skräck',
    Sleep: 'vaggvisa',
    Poison: 'förgiftning',
    Burning: 'eld',
    ToxicGas: 'giftig gas',
  },
} satisfies WikiTranslation<typeof en>;
