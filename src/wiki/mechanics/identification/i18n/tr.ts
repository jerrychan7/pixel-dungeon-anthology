import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: 'Sınıf',
  knows: 'Baştan bildiği',
  nothing: 'hiçbir şey',
  potion: 'İksir',
  thrown: 'Gördüğün bir yere fırlatılınca',
  yes: 'tanımlanır',
  no: 'bilinmez kalır',
  onlyGas: 'yalnızca gazı temizlerse ya da sen etki alanındaysan',
  upgradeLevel: 'Seviye',
  weapon: 'Silah',
  armor: 'Zırh',
  ring: 'Yüzük',
  wand: 'Asa',
} satisfies WikiTranslation<typeof en>;
