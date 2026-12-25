import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  about: {
    Amok: 'Canavar, görebildiği başka canavarlara saldırır; görünürde hiçbiri yoksa yine senin üstüne gelir.',
    Barkskin: 'Zamanla azalan ek zırh.',
    Bleeding: 'Her turda, gittikçe azalan miktarda can kaybedersin.',
    Blindness: 'Yalnızca yanındaki kareleri görürsün ve parşömen okuyamazsın.',
    Burning: 'Ateş hasarı alırsın.',
    Charm:
      'Seni büyüleyene yakın dövüşle vuramazsın; menzilli silahlar ve asalar her zamanki gibi çalışır.',
    Combo: 'Gladyatörün art arda isabet eden vuruşları ek hasar verir.',
    Cripple: 'Hareket yavaşlar.',
    Disguise: 'Başka bir sınıf gibi görünürsün. Yalnızca görünüş değişir.',
    Frost: 'Buz kesmişsin: hiçbir eylem yapamazsın.',
    Hunger: 'Bir şeyler yemen gerekiyor.',
    Invisibility: 'Canavarlar seni göremez.',
    Levitation: 'Tuzakların, uçurumların ve suyun üzerinde süzülürsün.',
    Light: 'Karanlık yerlerde daha uzağı görürsün.',
    MindVision: 'Kattaki her canavarı sezersin.',
    Ooze: 'Aşındırıcı sıvı, yıkayıp atana kadar seni yer bitirir.',
    Paralysis: 'Hiçbir eylem yapamazsın.',
    Poison: 'Her turda can kaybedersin; kalan süre ne kadar uzunsa o kadar çok acıtır.',
    Rage: 'Canavar sese doğru koşar ve tuzaklar gibi normalde kaçındığı karelerden de geçer.',
    Roots: 'Hareket edemezsin ama saldırabilirsin.',
    Shadows: 'Canavarlar seni göremez, sen de yalnızca hemen yanındaki kareleri görürsün.',
    Terror: 'Canavar, kendisini korkutandan kaçar.',
    Vertigo: 'Her adım rastgele bir yöne gider; o yön kapalıysa yerinde kalırsın.',
    Slow: 'Yaptığın her şey daha uzun sürer.',
    Health: 'Kıpırdamadan durdukça şifalı otlar seni yavaşça iyileştirir.',
    HerbalArmor: 'Kıpırdamadan durdukça çevrendeki kökler hasarı emer.',
    Marked: 'Kurban ateşi için işaretli.',
    DeferedDamage: 'Bir rünün ertelediği hasar; azar azar uygulanır.',
  },
  does: {
    barkskin:
      'Şiddeti her turda bir azalır. Örneğin şiddeti {level} ise emilen hasara en fazla {armor} ekler ve {turns} tur sürer.',
    barkskinFrom:
      'Uzun çimene veya bir bitkinin üstüne basan gardiyan, şiddeti maksimum canının üçte biri (aşağı yuvarlanır) olan bu etkiyi alır; {carpaccio} yemek bazen şiddeti dörtte biri (aşağı yuvarlanır) olan bu etkiyi verir. Etkiyi yeniden almak, şiddeti yalnızca yeni değer daha yüksekse ona çıkarır; değerler toplanmaz.',
    bleeding:
      'Her turda şiddet, mevcut değerin yarısı ile biraz altı arasında rastgele bir değere düşer ve o kadar can kaybedersin.',
    burning:
      'Sırt çantandaki bir parşömeni yok edebilir veya gizemli eti pişirebilir; yanıcı zemini de tutuşturur. Ne kadar çok can kaybettiysen erken sönme olasılığı o kadar artar; canın tamken asla erken sönmez.',
    charm:
      'Büyülenmiş bir canavar genellikle kendisini büyüleyene saldıramaz, ama bazıları yine de saldırır. Bunların listesi: {glyph}.',
    combo: 'Sonraki vuruş çok geç gelirse zincir kopar. Tablo şu sayfada: {page}',
    cripple: 'Saldırı etkilenmez.',
    disguise:
      '{well} suyunu yeniden içmek {again} tur ekler ve kılığını değiştirir; yeni kılık asla kendi sınıfın olmaz.',
    fury: 'Yalnızca çılgın savaşçıda, canı {health} veya altındayken ortaya çıkar.',
    gases:
      'Zehirli gaz hasar vermez ve şu etkilerin hiçbirini almazsın: {list}. Zaten üzerinde olanlar kalır.',
    hunger:
      'Açlık oyunun başında, sonrasında da aşağıdaki aralıkla denetlenir. Çok açken can yenilenmesi durur ve her denetimde {chance} şansla {damage} hasar alırsın. {shadows} etkisi sürerken aralık uzar.',
    paralysis:
      'Felçliyken veya donmuşken sıyrılman normalin {evasion} kadarıdır; felçli bir canavar ise hiç sıyrılamaz. Hasar almak felci bitirebilir: hasar canına göre ne kadar büyükse bu o kadar olasıdır.',
    shadows:
      'Görüş alanında düşman yokken {garden} ışığında durunca gelir ve oradan ayrıldıktan {turns} tur sonra kaybolur. Gizliyken açlık {slower} kat yavaş ilerler.',
    slowness: 'Kalan tur ne kadar çoksa o kadar yavaşsın; süre tükendikçe hızın normale döner.',
    sniper: 'İşaretli düşmana bir sonraki silah fırlatışın, normal sürenin {time} kadarını alır.',
    terror: 'Hasar almak bunu bitirir; {turns} tur veya daha fazlası kaldıysa bitirmez.',
    weakness: 'Başladığında tüm asaların şarjı boşalır.',
    marked:
      'Katta kurban ateşi varsa işaretliyken ölmek kurban sayılır. Canavar yalnızca sana hâlâ deneyim verecekse sayılır. İşaretli kahraman, yakın dövüş saldırısıyla veya menzilli silahla vurduğuna işareti geçirir; asa ateşlemek geçirmez.',
    herbalArmor:
      'Bitkiden gelen bu etki, maksimum canının {share} kadarı hasar emebilir. Canavarlara bir yararı olmaz.',
    deferred:
      'Ertelenen hasarın tamamı uygulanana kadar sürer. Yeni ertelenen hasar üstüne eklenir.',
    amok: '{rage} etkisindeki bir canavar gibi, normalde kaçındığı karelerin (örneğin tuzakların) üzerinden yürür.',
    blindness: 'Kör olan canavar da yalnızca yanındaki kareleri görür.',
    frost: 'Sırt çantandaki gizemli et donmuş carpaccio haline gelebilir.',
    levitation:
      'Bitince yere inersin ve altındaki şey devreye girer: tuzak tetiklenir, uçurumun üzerindeysen düşersin.',
  },
  value: {
    upTo: 'en fazla {turns}',
    ofNormal: 'normalin {speed} kadarı',
    atLeast: 'en az {distance} kare',
    ofMaximum: 'maksimum canın {share} kadarı',
  },
  ends: {
    reload: 'Kayıtlı oyun yüklenince kaybolur.',
    burningWater: 'Suya girmek (havada süzülmüyorsan).',
    burningFrost: 'Donmak.',
    anyDamage: 'Herhangi bir hasar almak.',
    fury: 'Canın eşiğin üzerine çıkması.',
    invisibility:
      'Görüş alanında düşman varken: yakın dövüş saldırısı, asa kullanmak, parşömen okumak veya savaşçı zırhının atılışı. Silah fırlatmak bitirmez.',
    ooze: 'Suya girmek.',
    roots: 'Havada süzülmek. Zaten havada süzülen biri köklenemez.',
    shadows: 'Görüş alanına bir düşman girmesi.',
    sniper: 'Herhangi bir düşmana silah fırlatmak bunu tüketir.',
    herbalHealing: 'Hareket etmek veya canın tamamen dolması.',
    herbalArmor: 'Hareket etmek veya emebileceği hasarın tükenmesi.',
  },
  ring: 'Bazı olumsuz etkileri kısaltır (◆ işaretli kaynaklar) ve ateşin, zehrin, zehirli gazın, yıldırımın ve bazı canavar büyülerinin hasarını rastgele daha düşük bir miktara indirebilir.',
  ringCursed: 'Negatif seviyeli yüzük hiçbir etkiyi kısaltmaz.',
  stack: {
    adds: 'süreler toplanır',
    replaces: 'eski değerin yerini alır',
    larger: 'büyük olan değer kalır',
  },
  from: {
    always: 'Kahramanda her zaman vardır',
    berserker: 'Çılgın savaşçının canının %{percent} veya altına düşmesi',
    gladiator: 'Gladyatörün yakın dövüş vuruşları',
    sniper: 'Keskin nişancı veya savaş büyücüsü olarak menzilli silahla vurmak',
    markedHero: 'İşaretli bir kahramandan vuruş almak',
    warlock: 'Sihirbazın deneyim kazanması',
  },
  condition: {
    heroOnly: 'yalnızca kahraman',
    sniperTime: 'silahın normal saldırı süresinin {factor} katı kadar sürer',
  },
  strength: 'şiddet',
  damageOf: '{health} can varken {damage} hasar',
  hero: {
    rogue: 'Haydut',
    others: 'Diğer sınıflar',
  },
  head: {
    ringDuration: 'Etki süresi',
    ringResist: 'Hasara direnme şansı',
    ends: 'Erken bitiren durumlar',
    immune: 'Bağışık olanlar',
    level: 'Başlangıç şiddeti',
    total: 'Toplam hasar',
    average: 'Ortalama',
    healthLeft: 'Kalan can',
    goesOut: 'Her turda sönme şansı',
    hero: 'Kahraman',
    hungry: 'Acıkana kadar geçen süre',
    starving: 'Çok acıkana kadar geçen süre',
    damageTaken: 'Alınan hasar',
    breaks: 'Bitme şansı',
    left: 'Kalan tur',
    now: 'Bu turdaki hasar',
    actionTime: 'Eylem başına süre',
    every: 'Denetim aralığı',
    food: 'Yiyecek',
    restores: 'Açlığı erteleme süresi',
  },
  rules: {
    title: 'Yinelenen etkiler ve {ring}',
    repeat: 'Kaynakta aksi belirtilmedikçe, sende zaten olan bir etkiyi yeniden almak şöyle işler:',
  },
  food: {
    all: 'tamamı',
  },
  hunger: {
    more: 'Daha fazlası şu sayfada: {page}',
  },
  fact: {
    damagePerTurn: 'Tur başına hasar',
    damageDealt: 'Verilen hasar',
    speed: 'Hareket hızı',
    view: 'Görüş mesafesi',
    strength: 'Güç',
    restores: 'Her seferinde yenilenen can',
    restoresEvery: 'Yenileme aralığı',
  },
} satisfies WikiTranslation<typeof en>;
