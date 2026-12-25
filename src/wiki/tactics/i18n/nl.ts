import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    '“{rules}” geeft wat de spelregels doen. “{advice}” is het eigen voorstel van deze wiki, afgeleid uit die regels; bij elk advies staat de reden, met een link naar de plek waar het feit beschreven is.',
  rules: 'Regels',
  advice: 'Advies',
  newcomer: 'Is het scherm nieuw voor je? Lees eerst {screen} en {controls}.',
  spoilerBosses: 'Deze pagina laat zien hoe elke eindbaas zich gedraagt en hoe je ertegen vecht.',
  spoilerRegions: 'Deze pagina laat de gevaren, opdrachten en eindbazen van elke regio zien.',
  boss: 'Eindbaas',
  immune: 'Immuun',
  resists: 'Weerstand',
  effect: {
    Paralysis: 'verlamming',
    Terror: 'doodsangst',
    Sleep: 'slaaplied',
    Poison: 'gif',
    Burning: 'vuur',
    ToxicGas: 'giftig gas',
  },
} satisfies WikiTranslation<typeof en>;
