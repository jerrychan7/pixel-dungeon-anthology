import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: 'Kaszt',
  knows: 'Kezdettől ismert',
  nothing: 'semmi',
  potion: 'Bájital',
  thrown: 'Látható helyre dobva',
  yes: 'azonosul',
  no: 'ismeretlen marad',
  onlyGas: 'csak ha gázt tisztít el, vagy te is a hatókörében vagy',
  upgradeLevel: 'Szint',
  weapon: 'Fegyver',
  armor: 'Páncél',
  ring: 'Gyűrű',
  wand: 'Pálca',
} satisfies WikiTranslation<typeof en>;
