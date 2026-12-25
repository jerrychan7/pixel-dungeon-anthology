import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  spoiler: 'Bu sayfa her baş düşmanın nasıl dövüştüğünü, sayılarını ve ne düşürdüğünü gösterir.',
  generalRules: 'Genel kurallar',
  resistNote:
    'Direnç: o kaynağın hasarı sıfır ile tam değer arasında rastgeledir. Bağışıklık: hiçbir etkisi olmaz.',
  bossHitNote:
    'Bu sayfadaki vurma şansları, seviyesi kat numarasına eşit olan ve hiçbir şey kuşanmamış bir savaşçıya göredir.',
  wipeNote: 'Yok Etme Parşömeni beş baş düşmanı ve iki yumruğu öldürmez.',
  resists: 'Direnç',
  immune: 'Bağışıklık',
  toxicGas: 'zehirli gaz',
  sleep: 'büyülü uyku',
  special: 'Davranış',
  quest: 'Görev',
  reward: 'Ödül',
  oneOf: 'Şunlardan biri',
  army: 'Ölümsüz cüce sayısı',
  fistsAlive: 'Yaşayan yumruklar',
  damageTaken: 'Aldığı hasar',
  lifeDamage: 'Küpün parçalandığı kat',
  onHit: 'saldırısı isabet edince',
  rockCondition: 'her hareket edişinde, yanındaysan',
  tomeCondition:
    'Bu sınıfın ustalık rozeti zaten varsa ve henüz alt sınıf seçmediysen düşmez: o durumda oyuna bu kitapla başlarsın.',
  thornsCondition: 'hep +{level}',
  ghostWeaponCondition: 'silahı seçersen',
  ghostArmorCondition: 'zırhı seçersen',
  wandCondition: 'sunulan iki asadan biri; yalnızca birini alırsın',
  pickaxeCondition: 'görev için ödünç verilir ve geri alınır',
  gooArena:
    'Hareket etmeye başlayınca yukarı çıkan merdiveni su basar ve Goo ölene kadar öyle kalır.',
  gooWater: 'Suda dururken her tur {healing} can yeniler.',
  gooOoze: 'Vuruşları {chance} şansla sana {effect} etkisi verir.',
  gooPump: 'Saldırabileceği anda {chance} şansla saldırmaz, {turns} tur boyunca kendini şişirir.',
  gooBlow:
    'Şiştikten sonraki saldırı {damage} hasar verir. Yanındaysan vurma şansı {adjacent}; bir kare daha uzaktaysan üzerine atlar, vurma şansı {leap}.',
  gooCancel: 'Erişiminden çıkarsan şişme boşa gider.',
  tenguArena: 'Odasına girince ortaya çıkar; Tengu ölene kadar kapı kilitli kalır.',
  tenguRange: 'Arada engel yoksa her mesafeden atış yapar.',
  tenguJump:
    'Hedefini görüyor ama saldıramıyorsa yürümek yerine ışınlanır. {n}. saldırısından itibaren, yanındaysan saldırmak yerine uzağa ışınlanır ve saymaya yeniden başlar.',
  tenguTraps:
    'Her ışınlanma, tetiklenmiş birkaç tuzağı görünür zehirli dart tuzağına dönüştürebilir. Duvar dibindeki halka hiç değişmez.',
  dmArena:
    'Başlangıç odasından çıkınca ortaya çıkar; bu baş düşman ölene kadar dönüş yolu kapalı kalır.',
  dmGas: 'Durduğu yere zehirli gaz salar ve bu gaza bağışıktır.',
  dmRocks:
    'Her adımında çevresindeki karelerden birine kaya döker. Belirli bir karenin vurulma şansı {chance}; orada kim varsa {turns} tur felç olur.',
  dmStay: 'Sen yanındayken yürümez.',
  dmRepair:
    'Tetiklenmiş bir tuzağa basınca kendini onarır: yenilediği can rastgeledir ve eksik canından azdır.',
  kingArena: 'Başlangıç odasından çıkınca ortaya çıkar; Cüce Kralı ölene kadar kapı kilitli kalır.',
  kingSummon:
    'İzin verilenden az ölümsüz cücesi varken saldırmak yerine bir kaideye yürür ve yenilerini çağırır. İki kaideyi sırayla kullanır.',
  kingBlock:
    'İstediği kaidede başkası duruyorsa çağıramaz. Ama kaidede duran bir rakibe saldırırsa diğer kaideye geçer ve orası boşsa orada çağırabilir.',
  kingArmy: 'Canı ne kadar azsa o kadar çok ölümsüz cüce bulundurur:',
  kingAfter: 'Öldükten sonra da hizmetkârları kalır.',
  undeadStun: 'Vuruşları {chance} şansla seni {turns} tur felç eder.',
  yogArena:
    'Merdivenden ayrılınca iki yumruğuyla birlikte ortaya çıkar; Yog-Dzewa ölene kadar yukarı çıkan merdiven kaybolur.',
  yogStill:
    'Hareket etmez ve saldırmaz. Hasar alınca yumrukları yanına gelir. Yog-Dzewa ölünce yumrukları da ölür.',
  yogShare: 'Yumruklar onu korur:',
  yogReload:
    'Orijinalinden korunan bir hata: oyun yüklenirken yumruk sayısı sıfırlanmaz. Dövüşün ortasında ana menüye çıkıp oyunu kapatıp açmadan yeniden yüklersen Yog-Dzewa hasarın {reloaded} kadarını alır; iki yumruk öldükten sonra da, oyun yeniden başlatılana kadar {after} kadarını alır.',
  yogAssassin:
    '{assassin} alt sınıfının sürpriz saldırıdaki ek hasarı ona da işler. Ayrıntılar: {page}.',
  yogLarva:
    'Ona isabet eden her yakın dövüş ya da menzilli silah vuruşu, yer varsa yanında bir {larva} doğurur.',
  fistWater: 'Suda dururken her tur {healing} can yeniler, maksimum canını aşsa bile.',
  fistFire: 'Çevresindeki kareleri sürekli yanar halde tutar.',
  fistRanged:
    'Arada engel yoksa uzaktan da saldırır, vurma şansı {chance}. Bu saldırı iki kat uzun sürer.',
  larvaBorn: '{yog} yakın dövüşle ya da menzilli silahla vurulunca doğar.',
  noArmorReduce: 'Zırh uzaktan vuruşun hasarını azaltmaz.',
  floorsOnce: 'Bir oyunda en fazla bir kez, şu katlardan birinde (her biri {chance}): ',
  ghostKinds:
    'Üç istekten biri, her biri {chance} şansla. Yalnızca üzgün hayaletin katında öldürdüklerin sayılır.',
  ghostRose:
    '{item}: biri onu düşürene kadar sıçan, gnoll ya da yengeç öldür. İlk öldürmede şans {chance}; en fazla {max} öldürme gerekir.',
  ghostRat:
    '{item}: kabul ettikten sonra bu canavarlardan birini daha öldürünce onu taşıyan bir {rat} ortaya çıkar.',
  ghostCurse:
    'Ya da üzgün hayalet kurtulmayı ister: kabul edersen {curse} haline gelir. Onu yen, sonra üzgün hayaletle konuş.',
  ghostReward:
    'Bir silah ya da bir zırh seç. İkisi de üzgün hayalet ortaya çıktığında belirlenir ve tanımlanmış olarak verilir.',
  ghostEnchant: 'Silah yaklaşık {weapon} şansla efsunlu, zırh {armor} şansla rünlüdür.',
  ghostNoArmor: '“{challenge}” meydan okumasında sunulan zırh yıpranmış bir kumaş zırhtır.',
  ghostLevels: 'Yükseltme seviyesi, silah ve zırh için aynı şanslarla:',
  ghostOdds:
    'Hangi parçanın çıkacağı, oyunun o ana kadar kaç {potion} ürettiğine bağlıdır: ne kadar çoksa daha fazla güç isteyen ekipman o kadar olasıdır. Üretilen {runs} oyundaki paylar:',
  wmKinds: 'Üç istekten biri. Önce her biri {chance} şansla çekilir:',
  wmBerry: '{item}: bitkisi o katta bir yerde büyür.',
  wmDust: '{item}: o kattaki iskelet kalıntılarından birinde.',
  wmFish:
    '{item}: suda saklıdır. Katta {limit} kareden fazla su varsa bu istek diğer ikisinden biriyle değiştirilir.',
  wmShares: 'Baştan sona üretilen oyunlarda isteklerin dağılımı:',
  wmReward:
    'İsteneni getir ve iki asadan birini seç: savaş asası ya da savaş dışı asa. Seçene kadar hangi asa olduğunu görmezsin. Asa tanımlanmış olarak verilir.',
  wandLevels: 'Asanın yükseltme seviyesi:',
  wmBattle: 'Savaş asası, şunlardan biri',
  wmOther: 'Savaş dışı asa, şunlardan biri',
  bsKinds:
    'İki işten biri, her biri {chance} şansla. Sana bir {pickaxe} ödünç verir ve sonra geri alır.',
  bsGold:
    'Mağara katlarındaki damarlardan kazmayla çıkardığın {n} {item} getir. Üzerindeki cevherin hepsini alır.',
  bsMine:
    'Bir damarı kazmak {turns} tur sürer (toplamak dahil) ve zaten çok aç değilsen açlığa {hunger} ekler. Ayrıntılar: {page}.',
  bsBlood: 'Ya da kazmayı kana bula: onu kuşan ve son darbeyi vurarak bir {bat} öldür.',
  bsReward:
    'İşten sonra, bir kez: aynı türden iki eşyayı yeniden döv, bu {turns} tur sürer. Yükseltme seviyesi yüksek olan (eşitse ilki) bir seviye kazanır, diğeri yok olur. İkisi de tanımlanmış, lanetsiz, yıpranmamış ve yükseltilebilir olmalı.',
  impKinds:
    'İki işten biri, her biri {chance} şansla. Nişanlar yalnızca sen kabul ettikten sonra düşer.',
  impGolems: 'Golemlere karşı: {n} {item} getir. Her golem bir tane düşürür.',
  impMonks: 'Keşişlere karşı: {n} {item} getir. Her keşiş bir tane düşürür.',
  impTake: 'Yalnızca {n} nişan alır. Kalanlar çantanda kalır ve tanesi {price} altına satılır.',
  impReward: 'Tanımlanmış, lanetli bir yüzük. Şunlardan biri, her biri {chance} şansla:',
  ringLevels: 'Yüzüğün yükseltme seviyesi:',
  impShop: 'Malları şu sayfada yazar: {shop}.',
  shopLink: 'kat sayfası',
  shopFloors: 'Neyin kaça satıldığı her katın sayfasında yazar. Dükkân olan katlar: ',
  shopBuy:
    'Bazı fiyatlar o iksiri ya da parşömeni önceden tanıyıp tanımadığına bağlıdır. {ring} takılıyken dükkân fiyatları yarıya iner.',
  shopChallenge:
    'Bazı meydan okumalar açıkken şu mallar rafta bir altın yığınına dönüşür. Yığının fiyatı {price}, yani onu doğrudan alabilirsin:',
  shopSell:
    'Her dükkâncıya satış yapabilirsin. Ödenen fiyat kata göre değişmez. Değeri olmayan eşyalar satılamaz.',
  shopFlee:
    'Ona saldırmak ya da herhangi bir etki vermek onu kaçırır ve satıştaki her şey yok olur.',
  shopWipe: '{scroll} onu ortadan kaldırır ve mallar bedavaya kalır.',
  ratWhere:
    '{floor}. katta, çıkış odasının yanındaki gizli bir odada uyur. Üretilen {runs} oyunun {chance} kadarında oradadır.',
  ratTalk: 'Onunla konuşmak onu uyandırır. Ona zarar verilemez.',
  ratChests:
    'Odada sandıklar vardır: her birinde {gold} şansla altın ({min}–{max}), {weapon} şansla silah, {armor} şansla zırh bulunur. Sandıklar arasında bir {mimic} vardır.',
  beeFrom: 'Parçalanan bir {pot} içinden çıkar.',
  beeAct:
    'Kendi görebildiği canavarlara saldırır (sen ne görürsen gör, o {view} kare görür) ve vurduğu canavarlar ona yönelir. Her eyleminde {n} can kaybeder.',
  swap: 'Üzerine yürürsen onunla yer değiştirirsin.',
  beeStats:
    'Gücünü küpün parçalandığı kat belirler: her kat derinde canı {step} artar, hasarı da canıyla birlikte büyür.',
  mirrorFrom: '{scroll} (yer varsa en fazla {n} tane) ya da {glyph} ile oluşur.',
  mirrorCopy:
    'İsabeti ve hasarı, belirdiği anda senden kopyalanır; her saldırısı aynı hasarı verir.',
  mirrorFrail:
    '{health} canı vardır, ona yapılan her saldırı isabet eder ve bir kez isabet ettirince kaybolur.',
  bsRoom:
    'Yeterince büyük bir normal odaya ihtiyacı var; böyle bir odası olmayan katta çıkmaz, ama listedeki sonraki bir katta yine de çıkabilir.',
  beeImmune: '{poison} etkisine bağışıktır.',
  mirrorImmune: 'Zehirli gaza ve {burning} etkisine bağışıktır.',
  charactersWipe: 'Bulunduğun kattaki bu karakterlerin hepsini {scroll} ortadan kaldırır.',
} satisfies WikiTranslation<typeof en>;
