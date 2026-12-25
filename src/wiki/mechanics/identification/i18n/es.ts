import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: 'Clase',
  knows: 'Conoce al empezar',
  nothing: 'nada',
  potion: 'Poción',
  thrown: 'Lanzada donde la veas',
  yes: 'se identifica',
  no: 'sigue sin identificar',
  onlyGas: 'solo si disipa gas o estás a su alcance',
  upgradeLevel: 'Nivel',
  weapon: 'Arma',
  armor: 'Armadura',
  ring: 'Anillo',
  wand: 'Varita',
} satisfies WikiTranslation<typeof en>;
