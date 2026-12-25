import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: 'Klasse',
  knows: 'Kent bij het begin',
  nothing: 'niets',
  potion: 'Toverdrank',
  thrown: 'Gegooid in zicht',
  yes: 'geïdentificeerd',
  no: 'blijft onbekend',
  onlyGas: 'alleen als hij gas wegneemt of jij in zijn bereik staat',
  upgradeLevel: 'Niveau',
  weapon: 'Wapen',
  armor: 'Harnas',
  ring: 'Ring',
  wand: 'Toverstaf',
} satisfies WikiTranslation<typeof en>;
