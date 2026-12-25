import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  intro:
    "“Kurallar” oyun kurallarının yaptıklarını sıralar. “Tavsiye” ise bu Wiki'nin o kurallardan çıkardığı kendi önerisidir; her tavsiye, dayandığı bilginin yazılı olduğu yere bağlantı vererek gerekçesini belirtir.",
  newcomer: 'Ekranı henüz tanımıyor musun? Önce şunları oku: {screen}, {controls}.',
  spoilerBosses:
    'Bu sayfa her baş düşmanın nasıl davrandığını ve onunla nasıl dövüşüleceğini gösterir.',
  spoilerRegions: 'Bu sayfa her bölgenin tehlikelerini, görevlerini ve baş düşmanlarını gösterir.',
  boss: 'Baş düşman',
  immune: 'Bağışık',
  resists: 'Direnç',
  effect: {
    Paralysis: 'felç',
    Terror: 'dehşet',
    Sleep: 'ninni',
    Poison: 'zehir',
    Burning: 'ateş',
    ToxicGas: 'zehirli gaz',
  },
} satisfies WikiTranslation<typeof en>;
