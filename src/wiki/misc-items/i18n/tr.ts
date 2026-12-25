import type { WikiTranslation } from '../../core/translations';
import type { en } from './en';

export default {
  hunger:
    'Açlık oyunun başında, sonra da {interval} turda bir denetlenir ({rogue}: {rogueInterval}); her denetim açlığa {step} ekler. Açlık {hungry} olunca aç, {starving} olunca çok aç olursun. Çok açken her denetimde {chance} şansla {damage} can kaybedersin.',
  eating: 'Herhangi bir yiyeceği yemek {eat} tur sürer.',
  seeds: {
    title: 'Tohumlar ve bitkileri',
    use: 'Bitkisini yetiştirmek için tohumu fırlat ya da {turns} tur harcayıp ayaklarının dibine ek. Yeni bitki, üzerinde bir yaratık ya da sen dursan bile hemen çalışmaz: sonradan bir şeyin o kareye basması veya düşmesi gerekir. Yerde yürüyen bir yaratık ya da bir eşya dokununca bir kez çalışır ve solar. Havada süzülen ve uçan yaratıklar üzerinden geçip gider.',
    alchemy:
      'İksir elde etmek için {pot} içine en az üç tohum koy. Rastgele iksir çıkma şansı, bir bölü tohum sayısıdır (üç tohumda {random}); aksi halde iksirin türü, her tohumdan kaç tane koyduğunla orantılı olarak seçilir.',
    grass:
      '{ring} olmadan {grass} ezince {chance} şansla rastgele bir tohum düşer. Yükseltilmiş yüzük bu şansı artırır; yıpranmış yüzükle ne tohum ne çiy düşer. “{noHerbalism}” meydan okumasında hiçbir şey düşmez.',
    warden:
      '{warden} bir bitkiye basınca maksimum canının üçte biri (aşağı yuvarlanır) gücünde {barkskin} etkisi alır; solan bitki de tohum ({seed}) veya çiy damlası ({dew}) bırakabilir. {grass} ezmek de aynı güçte {barkskin} etkisi verir.',
    common:
      'Bir tohumun satış fiyatı {price}. Rastgele bir tohum {chance} şansla belli bir türdendir ({rotberry} asla çıkmaz); her normal katta belli bir türü bulma şansın yaklaşık {found}.',
    shop: 'Bitkinin ateşine, soğuğuna ya da gazına yakalanan {shopkeeper} gider ve mallar yok olur.',
  },
  restores: 'Giderdiği açlık',
  points: '{points}',
  warriorMage:
    'Bu sayfadaki yiyeceklerden herhangi birini yiyince {warrior} ayrıca {heal} can yeniler, {mage} ise her asası için bir şarj kazanır.',
  perFloor:
    'Her normal kata bir yiyecek konur; bu yiyeceğin bu türden olma şansı {chance}. Yukarıdaki bulma şansı, üretilen birçok oyundan sayılmıştır; bu yüzden biraz farklı olabilir. “{noFood}” meydan okumasında bu yiyecek altına dönüşür.',
  alchemy: '{pot} içine bu tohumdan üç tane koyarsan {chance} şansla {potion} elde edersin.',
  alchemyRotberry:
    '{pot} içine bu tohumdan bir tane ve iki başka tohum koyarsan {chance} şansla {potion} elde edersin. Bu bir görev eşyasıdır: onunla iksir yaparsan görev tamamlanamaz.',
  startsWith: 'Her kahraman oyuna bir taneyle başlar.',
  unsellable: 'Satılamayanlar: {list}.',
  kept: '{ankh} seni geri getirince sende kalanlar: {list}.',
  poisonByDepth: 'Kata göre zehir hasarı:',
  poisonByHealth: 'Maksimum canına göre zehir hasarı:',
  head: {
    effect: 'Ne olur',
    maxHealth: 'Maksimum can',
    pile: 'Yığındaki altın',
    healed: 'Yenilenen can',
    drops: 'Şişedeki damla',
    healedShare: 'Yenilenen (maksimum can payı)',
    class: 'Sınıf',
    ways: 'Birini seç',
  },
  effect: {
    turns: '{buff} {turns}',
    nothing: 'Başka etki yok',
    upTo: '{buff} etkisi, en fazla {turns}',
    heal: 'Maksimum canının {percent} kadarını yeniler',
    cure: 'Giderilen etkiler: {list}',
    barkskin: '{buff} etkisi (gücü maksimum canının {percent} kadarı, her tur azalır)',
  },
  rules: 'Genel kurallar',
  found: {
    normal: 'normal katlar',
    depth: '{list}. kat',
    depths: '{list}. katlar',
    others: 'diğer katlar',
    about: '{where}: yaklaşık {chance}',
    sure: '{where}: her zaman',
  },
  bagSlot: 'Çantanın kendisi sırt çantanda bir yer kaplar.',
  slots: 'Yer sayısı',
  holds: 'İçine girenler: {list}.',
  byHealthPoison: 'maksimum can arttıkça uzar',
  byHealthBarkskin: 'gücü maksimum cana bağlı',
  byDepth: 'derin katlarda daha uzun',
  bombSurvivor: 'patlamadan sağ çıkarsa',
  tomeFury: 'ağır yaralıyken çılgın savaşçıyı seçmek',
  untilMoved: 'yerinde dururken',
  wardenAnyPlant: 'gardiyan herhangi bir bitkiye basınca',
  ChargrilledMeat: {
    '1': 'Yanan {meat} buna dönüşür: ateşin içinde yerde duran et her zaman pişer. {burning} etkisi altındayken her tur sırt çantandan (içindeki çantalardan değil) rastgele bir eşya seçilir; et yalnızca kendisi seçilirse pişer.',
  },
  OverpricedRation: {
    '1': '“{noFood}” meydan okumasında dükkânda bunun yerine altın sunulur.',
  },
  FrozenCarpaccio: {
    '1': 'Donan {meat} buna dönüşür: dondurucu soğukta yerde duran et her zaman donar. {frost} etkisi altına girdiğinde sırt çantandan (içindeki çantalardan değil) rastgele bir eşya seçilir; et yalnızca kendisi seçilirse donar.',
  },
  MysteryMeat: {
    '1': 'Çiğ yemek sana zarar verebilir. Yanınca {grilled}, donunca {carpaccio} olur; bu ikisi zararsızdır.',
  },
  Firebloom: {
    Seed: {
      '1': 'Bulunduğu kareyi tutuşturur; oradaki yaratık en fazla {burnTurns} tur süren {burning} etkisi altında kalır. Ateş yanabilen şeylere yayılır.',
    },
  },
  Icecap: {
    Seed: {
      '1': 'Kendi karesini ve çevresindeki görüşü engellemeyen kareleri (en fazla {cells} kare) dondurur: oradaki yaratıklar {frostTurns} tur boyunca ya da hasar alana kadar {frost} etkisi altında kalır. Ayrıca ateşi söndürür; yerde duran {meat} ise {carpaccio} olur.',
    },
  },
  Sorrowmoss: {
    Seed: {
      '1': 'Üzerine basan yaratık {poisoned} etkisi alır. Eşya değerse bitki yalnızca solar.',
    },
  },
  Dreamweed: {
    Seed: {
      '1': 'Bir yaratık üzerine basınca yayılan bir bulut salar; içindeki herkes {vertigoTurns} tur süren {vertigo} etkisi alır. Eşya bulutu tetiklemez.',
    },
  },
  Sungrass: {
    Seed: {
      '1': 'Üzerine basan yaratık {herbal} etkisi alır: yerinden kıpırdayana ya da canı tamamen dolana kadar {every} turda bir maksimum canının {healPercent} kadarını yeniler.',
    },
  },
  Earthroot: {
    Seed: {
      '1': 'Üzerine basan yaratık, yerinden kıpırdamadıkça süren {herbalArmor} etkisi alır. Kahramanda saldırı hasarını emer, toplamda en fazla maksimum canın {blockPercent} kadarını; zehri ve ateşi durdurmaz, canavarlarda ise hiçbir işe yaramaz.',
    },
  },
  Fadeleaf: {
    Seed: {
      '1': 'Üzerine basan yaratığı aynı katta rastgele bir yere ışınlar. Canavarlarda da işler.',
      '2': 'Şu katlarda hiçbir şey ışınlanmaz: {floor5}, {floor10}, {floor15}, {floor20}, {floor21}, {floor25} ve son kat.',
    },
  },
  Rotberry: {
    Seed: {
      '1': '{wandmaker} için bir görev eşyası: tohumu geri götür, karşılığında bir asa al. Tohumu yerden alınca kattaki her canavar sana doğru gelir.',
      '2': 'Büyüyen bitki zehirli gaz salar ve tohumunu yeniden bırakır; ona dokunan yaratık {rootsTurns} tur süren {roots} etkisi alır.',
    },
  },
  IronKey: {
    '1': 'Bulunduğu kattaki kilitli bir kapıyı açar. Şu odalardan birinin kapısıyla aynı katta durur: {vault}, {library}, {laboratory}, {crypt}, {treasury}, {statue}, {armory}. {pit} içindeki anahtar ise iskelet kalıntılarındadır ve dışarı çıkmanı sağlar.',
    '2': 'Baş düşman arenasının kapısı da kilitlidir ({floor10}); anahtarı arenadan önceki odada bir sandıktadır.',
  },
  GoldenKey: {
    '1': 'Aynı kattaki kilitli bir sandığı ya da kristal sandığı açar. Yalnızca {vault} içinde kilitli sandık veya kristal sandıklar varsa bulunur; bazı kasa odaları ödülü doğrudan bir kaidenin üstüne bırakır. İki kristal sandık olsa da anahtar tektir, yani ikisinden yalnızca birini alırsın.',
  },
  SkeletonKey: {
    '1': 'Bir baş düşman düşürür; baş düşman katındaki kilitli kat çıkışını açar.',
  },
  Keyring: {
    '1': 'Anahtarlar kendiliğinden içine girer.',
    '2': '{ankh} seni geri getirince anahtarlık ve içindeki tüm anahtarlar kaybolur.',
  },
  ScrollHolder: {
    '1': 'Alev aldığında içindeki parşömenler yanmaz.',
    '2': '“{noScrolls}” meydan okumasında dükkânda bunun yerine altın sunulur.',
  },
  SeedPouch: {
    '1': 'Satın alınca taşıdığın tohumlar içine geçer; yeni tohumlar da kendiliğinden oraya girer.',
    '2': '“{noHerbalism}” meydan okumasında dükkânda bunun yerine altın sunulur.',
  },
  WandHolster: {
    '1': 'İçindeki asalar şarj olmayı sürdürür.',
  },
  CorpseDust: {
    '1': '{wandmaker} bunu ister ve karşılığında iki asadan birini verir. Kattaki iskelet kalıntılarının içinde durur.',
    '2': 'Lanetlidir: onu barındıran iskelet kalıntılarını açınca bir {wraith} çıkar. Ona yer yoksa mevcut canının {curseDamage} kadarını kaybedersin.',
  },
  PhantomFish: {
    '1': '{wandmaker} bunu ister ve karşılığında iki asadan birini verir. Kattaki suyun içinde saklıdır.',
    '2': 'Teslim etmek yerine yiyebilirsin: {invisibilityTurns} tur süren {invisibility} etkisi verir, ama balık elinden çıkmış olur.',
  },
  DriedRose: {
    '1': '{ghost} bunu ister ve karşılığında bir silah ya da zırh verir. Görevi aldıktan sonra o katta öldürdüğün {rat}, {gnoll} veya {crab} canavarlarından biri gülü düşürür; gül en geç {maxKills}. öldürmede çıkar.',
  },
  RatSkull: {
    '1': '{ghost} bunu ister ve karşılığında bir silah ya da zırh verir. Görevi aldıktan sonra o katta bir {rat}, {gnoll} veya {crab} öldürünce {fetidRat} ortaya çıkar; kafatasını bu canavar düşürür.',
  },
  Pickaxe: {
    '1': '{blacksmith} görevi için ödünç verir ve geri alır. Mağara duvarlarındaki damarlardan kara altın çıkarır; kazmak {mineTurns} tur sürer (altını yerden almak dahil) ve açlığı {mineHunger} artırır.',
    '2': 'Silah olarak kuşanılınca {damage} hasar verir ve {strength} güç gerektirir. Görevin diğer biçiminde onunla bir {bat} öldürüp kazmayı kana bulaman istenir.',
  },
  DarkGold: {
    '1': '{blacksmith} kara altın istediğinde {wanted} parça kara altın ile {pickaxe} götür. Fazlası dahil hepsi alınır. Karşılığında {blacksmith} bir kez yeniden döver: aynı türden iki eşya seçersin, seviyesi yüksek olan yükseltilir, diğeri yok olur. İkisi de tanımlanmış olmalı, lanetli ya da yıpranmış olmamalı.',
  },
  DwarfToken: {
    '1': 'Görevi {imp} verir; kabul ettikten sonra, görevde istenen {golem} ya da {monk} canavarları bunlardan düşürür. {golem} görevi için {golems} tane, {monk} görevi için {monks} tane getir.',
    '2': 'Ödül, lanetli bir +{rewardLow} veya +{rewardHigh} yüzüktür. Yalnızca bir nişan alınır; kalanı sende kalır.',
  },
  Amulet: {
    '1': 'Durduğu yer: {lastFloor}. Onu aldıktan sonra oyunu eşyanın kendisinden bitirebilir ya da yukarı tırmanıp ilk kattaki merdivenden çıkabilirsin.',
  },
  Ankh: {
    '1': 'Ölmek üzereyken dolu bir {vial} varsa önce o içilir; yoksa {ankh} kullanıp kullanmayacağın sorulur. Canın tam dolu ve açlığın sıfırlanmış olarak dönersin; kuşandıkların, görev eşyaları ve diğer özel eşyalar sende kalır ({rotberry} hariç). Geri kalan her şey kaybolur: tüm altının, sonraki seviyeye ilerlemen ve içindekilerle birlikte çantaların; yani {keyring} içindeki anahtarlar da gider. Kuşandığın eşyaların lanetleri kalkar.',
    '2': 'Normal katlarda kat girişinde geri dönersin ve katın canavarları sıfırlanır. {keyring} ile kaybolan anahtarlar bir daha çıkmaz; bu yüzden bu katta onlarla açılan kapılar ve sandıklar kapalı kalır. Baş düşman katında bütün kat yeniden oluşturulur ve girişinden başlarsın.',
  },
  ArmorKit: {
    '1': '{king} düşürür. Uygulamak {useTurns} tur sürer. Yeni sınıf zırhı eski zırhın güç gereksinimini, zırh değerini ve rününü korur; onunla zırh yeteneğini kullanabilirsin.',
    '2': 'Zırh değeri o anki haliyle kopyalanır: kırık bir zırhta kullanırsan sınıf zırhının değeri kalıcı olarak düşük olur. Önce zırhı onar.',
  },
  Bomb: {
    '1': 'Düştüğü yerde patlar; o karedeki ve çevresindeki karelerdekilere (sen dahil) zarar verir, yanabilen şeyleri yok eder. Zarar görüp ölmeyenler {paralysisTurns} tur süren {paralysis} etkisi alır. Zırh hasarı azaltır; hasarın tamamını emerse {paralysis} etkisi de olmaz. Patlamaya yakalanan {shopkeeper} gider ve mallar yok olur.',
    '2': '{quantity} tanelik gruplar halinde bulunur.',
    '3': '{armory} içinde bulunur; normal katlardaki rastgele eşyalar arasında da (yerde veya sandıkta) çıkar. Aşağıdaki hasar, zırhsız bir yaratık içindir.',
  },
  Dewdrop: {
    '1': 'Üzerinden geçince alınır ve hemen kullanılır: seni iyileştirir. Canın tam doluysa ve yanında yeri olan bir {vial} varsa damla onun yerine şişeye girer.',
  },
  DewVial: {
    '1': 'Her oyunda tam bir tane çıkar; {firstFloor} ile {vialFloor} arasındaki (ikisi de dahil) katlardan birinde yerde durur. {size} damla alır; içmek {useTurns} tur sürer ve şişeyi boşaltır; damla sayısı arttıkça iyileştirme orantısız biçimde artar. Doluysa, ölmek üzereyken kendiliğinden içilir.',
    '2': 'Yenilenen can yukarı yuvarlanır.',
  },
  Gold: {
    '1': 'Yerden alınca kesene eklenir. Dükkânlarda harcanır.',
  },
  Honeypot: {
    '1': 'Fırlat ya da parçala: içinden senin için canavarlarla dövüşen bir {bee} çıkar. Her hamlesinde bir can kaybeder, yani uzun yaşamaz.',
    '2': '{garden} içinde {inGarden} şansla bir tane bulunur. Normal katlardaki rastgele eşyalar arasında da (yerde veya sandıkta) çıkar.',
  },
  LloydsBeacon: {
    '1': 'Önce durduğun yeri işaretlemek için feneri ayarla; bu {useTurns} tur sürer. Sonra, başka bir kattan bile o noktaya dönebilirsin. Dönünce işaret silinir ve fener yeniden ayarlanabilir.',
    '2': 'Baş düşman katlarında ya da yanında bir yaratık varken çalışmaz.',
  },
  TomeOfMastery: {
    '1': 'Okuyunca kahramanın bir alt sınıf kazanır; bu {turns} tur sürer. Kör haldeyken okuyamazsın. İkinci bir kitap diğer alt sınıfa geçmeni sağlar.',
    '2': 'Sınıfın ustalık rozetini daha önce kazanmış kahramanlar oyuna bir kitapla başlar. {tengu} de bir tane düşürür; yalnızca rozetin olup henüz alt sınıf seçmediysen düşürmez.',
    '3': 'Canın, maksimum canının {furyBelow} kadarı veya daha azıyken {berserker} seçersen hemen öfkelenirsin.',
  },
  Torch: {
    '1': "Yakmak {useTurns} tur sürer ve {lightTurns} tur süren {light} etkisi verir: en az {viewDistance} kare görürsün. Derine indikçe daha az gördüğün İblis Salonları'nda işe yarar. Oradaki dükkân katı ve baş düşman katı dışında her katta bir tane durur.",
  },
  Weightstone: {
    '1': 'Bir yakın dövüş silahına ya da bumeranga uygula ({useTurns} tur sürer) ve birini seç: isabeti {accuracy} artırmak ya da saldırı süresini {delay} kısaltmak. Silahın dayanıklılığını da yeniler; yeni seçim eskisinin yerini alır.',
  },
  grassDew:
    '{ring} olmadan {grass} ezince {chance} şansla bir çiy damlası düşer. Yükseltilmiş yüzük bu şansı artırır; yıpranmış yüzükle damla düşmez. “{noHerbalism}” meydan okumasında da hiçbir şey düşmez.',
} satisfies WikiTranslation<typeof en>;
