import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    '“Regole” elenca che cosa fanno le regole del gioco. “Consigli” sono i suggerimenti di questo wiki, ricavati da quelle regole; ognuno dà il suo motivo con un link al punto in cui il fatto è scritto.',
  newcomer: 'Non conosci ancora la schermata? Leggi prima queste pagine: {screen}, {controls}.',
  spoilerBosses: 'Questa pagina mostra come si comporta ogni boss e come combatterlo.',
  spoilerRegions: 'Questa pagina mostra pericoli, missioni e boss di ogni regione.',
  boss: 'Boss',
  immune: 'Immune a',
  resists: 'Resiste a',
  effect: {
    Paralysis: 'paralisi',
    Terror: 'terrore',
    Sleep: 'ninna nanna',
    Poison: 'veleno',
    Burning: 'fuoco',
    ToxicGas: 'gas tossico',
  },
} satisfies WikiTranslation<typeof en>;
