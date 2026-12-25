import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    '“{rules}” menyenaraikan perkara yang dilakukan oleh peraturan permainan. “{advice}” ialah cadangan Wiki ini sendiri, yang dirumuskan daripada peraturan tersebut; setiap satu memberikan sebabnya dengan pautan ke tempat fakta itu ditulis.',
  rules: 'Peraturan',
  advice: 'Nasihat',
  newcomer: 'Belum biasa dengan skrin permainan? Baca {screen} dan {controls} dahulu.',
  spoilerBosses: 'Halaman ini menunjukkan tingkah laku setiap bos dan cara melawannya.',
  spoilerRegions: 'Halaman ini menunjukkan bahaya, misi dan bos di setiap wilayah.',
  boss: 'Bos',
  immune: 'Kebal terhadap',
  resists: 'Tahan terhadap',
  effect: {
    Paralysis: 'kelumpuhan',
    Terror: 'ketakutan',
    Sleep: 'dodoi',
    Poison: 'keracunan',
    Burning: 'api',
    ToxicGas: 'gas toksik',
  },
} satisfies WikiTranslation<typeof en>;
