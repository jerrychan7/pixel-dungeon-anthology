import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: 'Κλάση',
  knows: 'Γνωστά από την αρχή',
  nothing: 'τίποτα',
  potion: 'Φίλτρο',
  thrown: 'Ρίψη σε ορατό σημείο',
  yes: 'αναγνωρίζεται',
  no: 'μένει άγνωστο',
  onlyGas: 'μόνο αν καθαρίζει αέριο ή είσαι στην εμβέλειά του',
  upgradeLevel: 'Επίπεδο',
  weapon: 'Όπλο',
  armor: 'Πανοπλία',
  ring: 'Δαχτυλίδι',
  wand: 'Ραβδί',
} satisfies WikiTranslation<typeof en>;
