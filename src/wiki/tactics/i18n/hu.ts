import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    'A „{rules}” azt sorolja fel, mit csinálnak a játék szabályai. Az „{advice}” a wiki saját javaslatai, ezekből a szabályokból levezetve; mindegyik megadja az indokát, és hivatkozik arra a helyre, ahol a tény le van írva.',
  rules: 'Szabályok',
  advice: 'Tanácsok',
  newcomer:
    'Most látod először a képernyőt? Előbb olvasd el ezeket az oldalakat: {screen}, {controls}.',
  spoilerBosses:
    'Ez az oldal megmutatja, hogyan viselkednek a főellenségek, és hogyan harcolj ellenük.',
  spoilerRegions:
    'Ez az oldal megmutatja az egyes régiók veszélyeit, küldetéseit és főellenségeit.',
  boss: 'Főellenség',
  immune: 'Immunis',
  resists: 'Ellenáll',
  effect: {
    Paralysis: 'bénulás',
    Terror: 'rettegés',
    Sleep: 'altatódal',
    Poison: 'méreg',
    Burning: 'tűz',
    ToxicGas: 'mérgező gáz',
  },
} satisfies WikiTranslation<typeof en>;
