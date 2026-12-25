import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: 'Kelas',
  knows: 'Dikenal pasti sejak awal',
  nothing: 'tiada',
  potion: 'Posyen',
  thrown: 'Dilontar di tempat yang kelihatan',
  yes: 'dikenal pasti',
  no: 'kekal belum dikenal pasti',
  onlyGas: 'hanya jika ia menghapuskan gas atau anda berada dalam jangkauannya',
  upgradeLevel: 'Tahap',
  weapon: 'Senjata',
  armor: 'Zirah',
  ring: 'Cincin',
  wand: 'Tongkat sakti',
} satisfies WikiTranslation<typeof en>;
