import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: 'Kelas',
  knows: 'Dikenal sejak awal',
  nothing: 'tidak ada',
  potion: 'Ramuan',
  thrown: 'Dilempar ke tempat yang terlihat',
  yes: 'teridentifikasi',
  no: 'tetap tidak dikenal',
  onlyGas: 'hanya jika membersihkan gas atau kamu ada dalam jangkauannya',
  upgradeLevel: 'Level',
  weapon: 'Senjata',
  armor: 'Zirah',
  ring: 'Cincin',
  wand: 'Tongkat',
} satisfies WikiTranslation<typeof en>;
