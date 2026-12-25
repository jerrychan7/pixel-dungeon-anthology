import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    '“{rules}” lista o que as regras do jogo fazem. “{advice}” são sugestões da própria Wiki, tiradas dessas regras; cada uma dá o motivo com um link para onde o fato está escrito.',
  rules: 'Regras',
  advice: 'Dicas',
  newcomer: 'Ainda não conhece a tela? Leia antes {screen} e {controls}.',
  spoilerBosses: 'Esta página mostra como cada chefe age e como enfrentá-lo.',
  spoilerRegions: 'Esta página mostra os perigos, as missões e os chefes de cada região.',
  boss: 'Chefe',
  immune: 'Imune a',
  resists: 'Resiste a',
  effect: {
    Paralysis: 'paralisia',
    Terror: 'terror',
    Sleep: 'acalento',
    Poison: 'envenenamento',
    Burning: 'fogo',
    ToxicGas: 'gás tóxico',
  },
} satisfies WikiTranslation<typeof en>;
