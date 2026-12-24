// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: 'Bu ince {wood} asa dokununca sıcak. Kullanılınca ne yapacağını kim bilir?',
    damage:
      'Bu asa yakın dövüş silahı olarak kullanılınca vuruş başına ortalama {damage} puan hasar verir.',
    weapon: 'Bu asayı yakın dövüş silahı olarak kullanabilirsin.',
    fizzles: 'asan cızırdayıp sönüyor; şu an şarjı bitmiş olmalı',
    selfTarget: 'Kendini hedef alamazsın',
    identify: 'Artık yeterince tanıdığın eşya: {item}.',
    merged: 'iki asanı birleştirip tek bir asa yaptın: {item}',
    selectToMerge: 'Birleştirilecek bir asa seç',
    prompt: 'Ateşlenecek yönü seç',
    broken: 'kırık {item}',
    unknownName: '{wood} asa',
    woods: {
      holly: 'çobanpüskülü',
      yew: 'porsukağacı',
      ebony: 'abanoz',
      cherry: 'kiraz',
      teak: 'tikağacı',
      rowan: 'üvez',
      willow: 'söğüt',
      mahogany: 'maun',
      bamboo: 'bambu',
      purpleheart: 'mor ağaç',
      oak: 'meşe',
      birch: 'huş',
    },
  },
  WandOfAmok: {
    name: 'Cinnet Asası',
    nothing: 'hiçbir şey olmadı',
    info: 'Bu asanın mor ışığı, hedefi çılgına çevirip yakınındaki rastgele yaratıklara saldırtır.',
  },
  WandOfAvalanche: {
    name: 'Çığ Asası',
    killed: 'Kendi Çığ Asan yüzünden öldün...',
    info: 'Bu asanın atışı bir duvara (veya başka bir katı engele) çarptığında taş çığı başlatır ve etkilenen alandaki tüm yaratıklara hasar verip onları felç eder.',
  },
  WandOfBlink: {
    name: 'Sıçrama Asası',
    info: 'Bu asa seçtiğin yöne ışınlanmanı sağlar. Yaratıklar ve cansız engeller ışınlanmayı durdurur.',
  },
  WandOfDisintegration: {
    name: 'Parçalama Asası',
    info: 'Bu asa yoluna çıkan tüm yaratıkları delip geçen yıkıcı bir enerji ışını yayar. Ne kadar çok hedefe değerse her birine o kadar çok hasar verir.',
  },
  WandOfFirebolt: {
    name: 'Ateş Topu Asası',
    killed: 'Kendi Ateş Topu Asan yüzünden öldün...',
    info: 'Bu asa sihirli ateş püskürtür. Yanıcı zemini tutuşturur, vurduğu yaratığa hasar verip onu yakar.',
  },
  WandOfFlock: {
    baa1: 'Mee!',
    baa2: 'Mee?',
    baa3: 'Mee.',
    baa4: 'Mee...',
    name: 'Sürü Asası',
    info: 'Bu asayı bir sallayınca sihirli bir koyun sürüsü belirir ve geçici, aşılmaz bir engel oluşturur.',
    sheep: 'koyun',
    sheepInfo:
      'Bu sihirli bir koyun. Sihirli olan ne mi? Onu öldüremezsin. Sihirle kaybolana kadar orada durup boş boş bakarak geviş getirir.',
  },
  WandOfLightning: {
    name: 'Yıldırım Asası',
    killed: 'Kendi Yıldırım Asan yüzünden öldün...',
    info: 'Bu asa ölümcül elektrik yayları çağırır; birbirine yakın duran birkaç yaratığa hasar verir.',
  },
  WandOfMagicMissile: {
    selectWand: 'Yükseltilecek bir asa seç',
    disenchanted: "Sihirli Mermi Asası'nın büyüsünü bozdun ve özüyle bir eşyanı yükselttin: {item}",
    name: 'Sihirli Mermi Asası',
    killed: 'Kendi Sihirli Mermi Asan yüzünden öldün...',
    info: 'Bu asa saf büyü enerjisinden mermiler fırlatır ve hedef yaratığa orta düzeyde hasar verir.',
  },
  WandOfPoison: {
    name: 'Zehir Asası',
    nothing: 'hiçbir şey olmadı',
    info: 'Bu eğri büğrü tahta parçasının iğrenç patlaması hedefine ölümcül bir zehir aşılar. Zehirlenen yaratık etki bitene kadar aralıklarla hasar alır. Etkinin süresi asanın seviyesiyle uzar.',
  },
  WandOfReach: {
    transported: 'Sihirle sırt çantana getirdiğin eşya: {item}',
    name: 'Uzanma Asası',
    info: 'Bu pratik asa uzaktaki nesneleri kapmak ve düşmanlarla yer değiştirmek için kullanılabilir. Yaydığı büyü dalgaları yol üzerindeki tüm kareleri etkiler: tuzakları tetikler, uzun bitkileri ezer, kapalı kapıları açar, açık olanları kapatır.',
  },
  WandOfRegrowth: {
    name: 'Yeniden Büyüme Asası',
    nothing: 'hiçbir şey olmadı',
    info: '"Yaşam sona erdiğinde hep yeni bir yaşam filizlenir... Sonsuz döngü her zaman sürer!"',
  },
  WandOfSlowness: {
    name: 'Yavaşlık Asası',
    nothing: 'hiçbir şey olmadı',
    info: 'Bu asa, etki bitene kadar bir yaratığın normal hızının yarısıyla hareket edip saldırmasına neden olur.',
  },
  WandOfTeleportation: {
    name: 'Işınlama Asası',
    teleported: '{target} bir yere ışınlandı (ışınlayan: {name})',
    nothing: 'hiçbir şey olmadı',
    info: 'Bu asanın patlaması bir yaratığı istemese de bu kattaki rastgele bir yere ışınlar.',
  },
} satisfies Translation<typeof en, 'tr'>;
