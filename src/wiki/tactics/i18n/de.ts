import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    '„{rules}“ führt auf, was die Spielregeln tun. „{advice}“ sind eigene Vorschläge dieses Wikis, aus diesen Regeln abgeleitet; jeder nennt seinen Grund mit einem Link dorthin, wo die Tatsache steht.',
  rules: 'Regeln',
  advice: 'Tipps',
  newcomer: 'Kennst du den Bildschirm noch nicht? Lies zuerst {screen} und {controls}.',
  spoilerBosses: 'Diese Seite zeigt, wie sich jeder Boss verhält und wie du ihn bekämpfst.',
  spoilerRegions: 'Diese Seite zeigt die Gefahren, Quests und Bosse jeder Region.',
  boss: 'Boss',
  immune: 'Immun',
  resists: 'Widersteht',
  effect: {
    Paralysis: 'Lähmung',
    Terror: 'Terror',
    Sleep: 'Wiegenlied',
    Poison: 'Gift',
    Burning: 'Feuer',
    ToxicGas: 'Giftgas',
  },
} satisfies WikiTranslation<typeof en>;
