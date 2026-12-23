// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Sign: {
    deadEnd: 'Burada ne yapıyorsun?!',
    tip1: 'Gücünü abartma, kullanabileceğin silah ve zırhları kullan.',
    tip2: 'Zindandaki her kapı ilk bakışta görünmez. Sıkışıp kaldıysan gizli kapı ara.',
    tip3: 'Unutma, daha iyi ekipmana ulaşmanın tek yolu Gücünü artırmak değildir. Öbür yoldan da gidip Yükseltme Parşömenleriyle ekipmanın güç gereksinimini düşürebilirsin.',
    tip4: 'Altınını zindanın derin katlarındaki dükkânlarda harcayabilirsin. İlki 6. katta.',
    tip5: "Goo'ya dikkat!",
    tip6: 'Pixel-Mart: başarılı bir macera için gereken her şey!',
    tip7: 'İksirlerini ve parşömenlerini olabildiğince çabuk tanımla. Gerçekten ihtiyaç duyduğun âna bırakma.',
    tip8: 'Aç olmak zarar vermez, ama çok aç olmak zarar verir.',
    tip9: 'Sürpriz saldırının isabet şansı daha yüksektir. Örneğin düşmanının yaklaştığını biliyorsan kapalı bir kapının ardında pusu kurabilirsin.',
    tip10: "Tengu'yu dışarı salma!",
    tip11: 'Pixel-Mart. Para harca. Daha uzun yaşa.',
    tip12: 'Aynı anda birkaç canavar saldırırsa bir kapının ardına çekilmeye çalış.',
    tip13: 'Yanıyorsan, havada süzülürken ateşi suda söndüremezsin.',
    tip14: 'Aynı anda birden fazla Ankh taşımanın anlamı yok, çünkü dirilirken onları yitirirsin.',
    tip15: 'TEHLİKE! Ağır makineler yaralanmalara, uzuv kaybına veya ölüme neden olabilir!',
    tip16: 'Pixel-Mart. Zindanda daha güvenli bir hayat.',
    tip17: 'Efsunlu bir silahı yükselttiğinde efsunun bozulma olasılığı vardır.',
    tip18:
      'Silah ve zırhlar asalardan ve yüzüklerden daha çabuk yıpranır, ama onarmanın daha çok yolu vardır.',
    tip19: 'Yok Etme Parşömeni elde etmenin tek yolu onu zindan ruhlarından armağan almaktır.',
    tip20: 'Majestelerinin huzurunda silah yasaktır!',
    tip21: 'Pixel-Mart. İblis avcılarına özel fiyatlar!',
    burn: 'Tabelayı okumaya çalışırken yeşilimsi alevler içinde yanıveriyor.',
  },
  Chasm: {
    title: 'Uçurum',
    yes: 'Evet, ne yaptığımı biliyorum',
    no: 'Hayır, fikrimi değiştirdim',
    jump: 'Uçuruma gerçekten atlamak istiyor musun? Büyük olasılıkla ölebilirsin.',
    onDeath: 'Düşerek öldün...',
  },
  AlchemyPot: { selectSeed: 'Fırlatmak için bir tohum seç' },
} satisfies Translation<typeof en, 'tr'>;
