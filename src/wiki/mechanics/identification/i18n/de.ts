import type { WikiTranslation } from '../../../core/translations';
import type { en } from './en';

export default {
  class: 'Klasse',
  knows: 'Von Beginn an bekannt',
  nothing: 'Nichts',
  potion: 'Trank',
  thrown: 'In Sicht geworfen',
  yes: 'Identifiziert',
  no: 'Bleibt unbekannt',
  onlyGas: 'Nur wenn er Gas beseitigt oder du in seiner Reichweite bist',
  upgradeLevel: 'Stufe',
  weapon: 'Waffe',
  armor: 'Rüstung',
  ring: 'Ring',
  wand: 'Zauberstab',
} satisfies WikiTranslation<typeof en>;
