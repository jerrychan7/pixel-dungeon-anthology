import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: 'Classe',
  knows: 'Conhece no início',
  nothing: 'nada',
  potion: 'Poção',
  thrown: 'Jogada à vista',
  yes: 'identificada',
  no: 'continua desconhecida',
  onlyGas: 'só se dissipar um gás ou se você estiver ao alcance dela',
  upgradeLevel: 'Nível',
  weapon: 'Arma',
  armor: 'Armadura',
  ring: 'Anel',
  wand: 'Varinha',
} satisfies WikiTranslation<typeof en>;
