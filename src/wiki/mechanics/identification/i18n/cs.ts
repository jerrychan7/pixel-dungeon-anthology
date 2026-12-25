import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: 'Povolání',
  knows: 'Zná od začátku',
  nothing: 'nic',
  potion: 'Lektvar',
  thrown: 'Hozený tam, kam vidíš',
  yes: 'identifikuje se',
  no: 'zůstane neznámý',
  onlyGas: 'jen když rozežene plyn nebo jsi v jeho dosahu',
  upgradeLevel: 'Úroveň',
  weapon: 'Zbraň',
  armor: 'Zbroj',
  ring: 'Prsten',
  wand: 'Hůlka',
} satisfies WikiTranslation<typeof en>;
