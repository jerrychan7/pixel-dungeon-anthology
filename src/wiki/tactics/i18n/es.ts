import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    '“Reglas” recoge lo que hacen las reglas del juego. “Consejos” son sugerencias propias de esta wiki, deducidas de esas reglas; cada una da su motivo con un enlace al lugar donde está escrito el dato.',
  newcomer: '¿No conoces la pantalla? Lee antes {screen} y {controls}.',
  spoilerBosses: 'Esta página muestra cómo se comporta cada jefe y cómo combatirlo.',
  spoilerRegions: 'Esta página muestra los peligros, misiones y jefes de cada región.',
  boss: 'Jefe',
  immune: 'Inmune a',
  resists: 'Resiste',
  effect: {
    Paralysis: 'parálisis',
    Terror: 'terror',
    Sleep: 'canción de cuna',
    Poison: 'veneno',
    Burning: 'fuego',
    ToxicGas: 'gas tóxico',
  },
} satisfies WikiTranslation<typeof en>;
