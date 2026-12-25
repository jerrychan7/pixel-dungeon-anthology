import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: 'Klasa',
  knows: 'Zna na początku',
  nothing: 'nic',
  potion: 'Mikstura',
  thrown: 'Rzucona tam, gdzie widzisz',
  yes: 'zidentyfikowana',
  no: 'pozostaje nieznana',
  onlyGas: 'tylko gdy usuwa gaz albo jesteś w jej zasięgu',
  upgradeLevel: 'Poziom',
  weapon: 'Broń',
  armor: 'Zbroja',
  ring: 'Pierścień',
  wand: 'Różdżka',
} satisfies WikiTranslation<typeof en>;
