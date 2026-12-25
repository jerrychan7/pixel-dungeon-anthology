import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    '“{rules}” berisi apa yang dilakukan aturan game. “{advice}” adalah usulan wiki ini sendiri yang disimpulkan dari aturan itu. Tiap saran memberi alasan dengan tautan ke tempat faktanya ditulis.',
  rules: 'Aturan',
  advice: 'Saran',
  newcomer: 'Belum mengenal tampilannya? Baca {screen} dan {controls} dulu.',
  spoilerBosses: 'Halaman ini menunjukkan perilaku tiap bos dan cara melawannya.',
  spoilerRegions: 'Halaman ini menunjukkan bahaya, misi, dan bos di tiap wilayah.',
  boss: 'Bos',
  immune: 'Kebal',
  resists: 'Tahan',
  effect: {
    Paralysis: 'kelumpuhan',
    Terror: 'teror',
    Sleep: 'nina bobo',
    Poison: 'racun',
    Burning: 'api',
    ToxicGas: 'gas beracun',
  },
} satisfies WikiTranslation<typeof en>;
