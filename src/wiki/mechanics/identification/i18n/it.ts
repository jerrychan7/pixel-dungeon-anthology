import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: 'Classe',
  knows: "Conosce all'inizio",
  nothing: 'niente',
  potion: 'Pozione',
  thrown: 'Lanciata dove puoi vedere',
  yes: 'identificata',
  no: 'resta ignota',
  onlyGas: 'solo se elimina un gas o sei nella sua portata',
  upgradeLevel: 'Livello',
  weapon: 'Arma',
  armor: 'Armatura',
  ring: 'Anello',
  wand: 'Bacchetta',
} satisfies WikiTranslation<typeof en>;
