import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: 'Classe',
  knows: 'Connu au départ',
  nothing: 'rien',
  potion: 'Potion',
  thrown: 'Lancée à un endroit visible',
  yes: 'identifiée',
  no: 'reste inconnue',
  onlyGas: 'seulement si elle dissipe un gaz ou si vous êtes à sa portée',
  upgradeLevel: 'Niveau',
  weapon: 'Arme',
  armor: 'Armure',
  ring: 'Anneau',
  wand: 'Baguette',
} satisfies WikiTranslation<typeof en>;
