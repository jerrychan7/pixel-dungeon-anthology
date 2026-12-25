import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: 'Klass',
  knows: 'Känt från början',
  nothing: 'inget',
  potion: 'Dryck',
  thrown: 'Kastad inom synhåll',
  yes: 'identifierad',
  no: 'förblir okänd',
  onlyGas: 'bara om den skingrar gas eller du är inom dess räckhåll',
  upgradeLevel: 'Nivå',
  weapon: 'Vapen',
  armor: 'Rustning',
  ring: 'Ring',
  wand: 'Trollstav',
} satisfies WikiTranslation<typeof en>;
