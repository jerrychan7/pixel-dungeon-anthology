// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Item: {
    packFull: 'Çantan dolu, sığmıyor: {item}',
    throwPrompt: 'Fırlatma yönünü seç',
    broken: 'Sık kullanıldığı için {item} kırıldı.',
    goingToBreak: 'Sık kullanıldığı için {item} yakında kırılacak.',
  },
  Amulet: {
    name: "Yendor'un Muskası",
    info: 'Yendor\'un Muskası, kökeni bilinmeyen, bilinen en güçlü eserdir. Söylenene göre sahibinin iradesi onu "ikna edecek" kadar güçlüyse muska her dileği yerine getirebilir.',
  },
  Ankh: {
    name: 'ankh',
    info: 'Ölümsüzlüğün bu kadim simgesi, ölümden sonra hayata dönme yeteneği verir. Dirilince kuşanılmamış tüm eşyalar kaybolur.',
  },
  ArmorKit: {
    selectArmor: 'Yükseltilecek bir zırh seç',
    upgraded: 'zırh kitini kullanarak bir eşyanı yükselttin: {item}',
    name: 'zırh kiti',
    info: 'Küçük alet ve malzemelerden oluşan bu kitle herkes her zırhı "destansı bir zırha" dönüştürebilir; yeni zırh eskisinin tüm özelliklerini korur, ayrıca giyene sınıfına göre özel bir yetenek verir. Terzilik, dericilik veya demircilik bilgisi gerekmez.',
  },
  Bomb: {
    name: 'bomba',
    killed: 'Kendini bir bombayla öldürdün...',
    info: 'Kara barutla dolu, görece küçük bir bomba. Fitili fırlatılınca kendiliğinden tutuşur.',
  },
  DewVial: {
    autoDrink: 'Yaralarını iyileştirmek için çiy şişesi boşaltıldı.',
    collected: 'Çiy şişene bir çiy damlası topladın.',
    full: 'Çiy şişen dolu!',
    empty: 'Çiy şişen boş!',
    name: 'çiy şişesi',
    info: 'Fazla çiyi sonra içmek için bu minik kapta saklayabilirsin. Şişe doluysa, ölümcül tehlike anında çiy kendiliğinden tüketilir.',
  },
  Dewdrop: { name: 'çiy damlası', info: 'Kristal berraklığında bir çiy damlası.' },
  EquipableItem: { unequipCursed: 'Lanetli eşyayı çıkaramazsın: {item}!' },
  Gold: {
    name: 'altın',
    collect: 'Sonra bir dükkânda harcamak için altın topla.',
    pile: '{amount} altınlık bir yığın. {hint}',
    one: 'Bir altın. {hint}',
  },
  Heap: { mimic: 'Bu bir mimik!' },
  Honeypot: {
    name: 'bal küpü',
    info: 'Bu küçük küpte pek bal yok, ama içinde altın bir arı var ve çıkmak istemiyor.',
  },
  KindOfWeapon: {
    equipCursed: 'Elin istemsizce eşyanın etrafında kasılınca yüzünü buruşturuyorsun: {item}',
  },
  LloydsBeacon: {
    preventing: "Buradaki güçlü büyü aurası Lloyd'un fenerini kullanmanı engelliyor!",
    creatures:
      "Yakındaki yaratıkların psişik aurası şu anda Lloyd'un fenerini kullanmana izin vermiyor.",
    set: "Lloyd'un feneri bulunduğun yere ayarlandı; artık istediğin zaman buraya dönebilirsin.",
    info: "Lloyd'un feneri, daha önce bulunduğun bir yere dönmeni sağlayan karmaşık bir sihirli aygıttır.",
    setAt: "\n\nBu fener Pixel Dungeon'ın {depth}. katında bir yere ayarlanmış.",
    name: "Lloyd'un feneri",
  },
  TomeOfMastery: {
    blinded: 'Kör haldeyken okuyamazsın',
    mastery: 'Hangi yolu izleyeceksin?',
    decideLater: 'Daha sonra karar vereceğim',
    remastery: '{way} yoluna geçmek istiyor musun?',
    ok: 'Evet, yol değiştirmek istiyorum',
    maybeLater: 'Belki sonra',
    remasteryName: 'Yeniden Ustalaşma Kitabı',
    name: 'Ustalık Kitabı',
    info: 'Bu yıpranmış deri kitap pek kalın değil, ama ondan çok şey öğrenebileceğini seziyorsun. Yine de bu kitabı okumanın zaman alabileceğini unutma.',
    chosen: '{way} yolunu seçtin!',
  },
  Torch: {
    name: 'meşale',
    info: "Ortam ışığının yetersizliğiyle ünlü İblis Salonları'nda vazgeçilmez bir eşyadır.",
  },
  Weightstone: {
    selectWeapon: 'Dengelenecek bir silah seç',
    fast: 'dengelendi, artık daha hızlı: {item}',
    accurate: 'dengelendi, artık daha isabetli: {item}',
    choice: '{item} nasıl dengelensin?',
    forSpeed: 'Hız için',
    forAccuracy: 'İsabet için',
    cancel: 'Vazgeç',
    name: 'denge taşı',
    info: 'Denge taşıyla yakın dövüş silahını dengeleyip hızını veya isabetini artırabilirsin.',
  },
  Trade: {
    sale: 'SATILIK: {item} - {price} altın',
    buy: '{price} altına al',
    sell: '{price} altına sat',
    sellOne: '1 tanesini {price} altına sat',
    sellAll: 'Hepsini {price} altına sat',
    cancel: 'Vazgeç',
    sold: '{price} altına sattın: {item}',
    bought: '{price} altına aldın: {item}',
    selectItem: 'Satılacak bir eşya seç',
  },
} satisfies Translation<typeof en, 'tr'>;
